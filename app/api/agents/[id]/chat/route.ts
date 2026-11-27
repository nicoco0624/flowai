import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { decrypt } from '@/lib/encrypt'
import OpenAI from 'openai'
import Anthropic from '@anthropic-ai/sdk'
import { GoogleGenerativeAI } from '@google/generative-ai'
import type { AIProvider } from '@/types'

export const runtime = 'nodejs'
export const maxDuration = 60

async function getApiKey(userId: string, provider: AIProvider): Promise<string | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('api_keys')
    .select('encrypted_key')
    .eq('user_id', userId)
    .eq('provider', provider)
    .single()

  if (!data) return null
  try {
    return decrypt(data.encrypted_key)
  } catch {
    return null
  }
}

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })

  const { data: agent } = await supabase
    .from('agents')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!agent) return NextResponse.json({ error: 'Agent introuvable' }, { status: 404 })
  if (!agent.is_active) return NextResponse.json({ error: 'Cet agent est désactivé' }, { status: 403 })

  const provider = agent.provider as AIProvider
  const apiKey = await getApiKey(user.id, provider)

  if (!apiKey) {
    return NextResponse.json(
      { error: `Aucune clé API ${provider} configurée. Va dans Paramètres pour en ajouter une.` },
      { status: 400 }
    )
  }

  const { messages, conversationId } = await request.json()

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: 'Messages requis' }, { status: 400 })
  }

  const lastUserMessage = messages[messages.length - 1]

  if (conversationId) {
    await supabase.from('messages').insert({
      conversation_id: conversationId,
      role: 'user',
      content: lastUserMessage.content,
    })
  }

  try {
    if (provider === 'openai') {
      const openai = new OpenAI({ apiKey })
      const stream = await openai.chat.completions.create({
        model: agent.model,
        stream: true,
        messages: [
          { role: 'system', content: agent.system_prompt },
          ...messages,
        ],
      })

      const encoder = new TextEncoder()
      let fullContent = ''

      const readable = new ReadableStream({
        async start(controller) {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content || ''
            if (text) {
              fullContent += text
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`))
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()

          if (conversationId && fullContent) {
            await supabase.from('messages').insert({
              conversation_id: conversationId,
              role: 'assistant',
              content: fullContent,
            })
            await supabase.from('agents').update({
              total_messages: agent.total_messages + 1,
            }).eq('id', params.id)
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      })
    }

    if (provider === 'anthropic') {
      const anthropic = new Anthropic({ apiKey })
      const stream = await anthropic.messages.create({
        model: agent.model,
        max_tokens: 2048,
        stream: true,
        system: agent.system_prompt,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      })

      const encoder = new TextEncoder()
      let fullContent = ''

      const readable = new ReadableStream({
        async start(controller) {
          for await (const event of stream) {
            if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
              const text = event.delta.text
              fullContent += text
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta: { text } })}\n\n`))
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()

          if (conversationId && fullContent) {
            await supabase.from('messages').insert({
              conversation_id: conversationId,
              role: 'assistant',
              content: fullContent,
            })
            await supabase.from('agents').update({
              total_messages: agent.total_messages + 1,
            }).eq('id', params.id)
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
        },
      })
    }

    if (provider === 'google') {
      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({
        model: agent.model,
        systemInstruction: agent.system_prompt,
      })

      const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }))

      const chat = model.startChat({ history })
      const result = await chat.sendMessageStream(lastUserMessage.content)

      const encoder = new TextEncoder()
      let fullContent = ''

      const readable = new ReadableStream({
        async start(controller) {
          for await (const chunk of result.stream) {
            const text = chunk.text()
            if (text) {
              fullContent += text
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta: { text } })}\n\n`))
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'))
          controller.close()

          if (conversationId && fullContent) {
            await supabase.from('messages').insert({
              conversation_id: conversationId,
              role: 'assistant',
              content: fullContent,
            })
            await supabase.from('agents').update({
              total_messages: agent.total_messages + 1,
            }).eq('id', params.id)
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
        },
      })
    }

    return NextResponse.json({ error: 'Provider non supporté' }, { status: 400 })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur IA'
    if (message.includes('API key') || message.includes('Invalid') || message.includes('authentication')) {
      return NextResponse.json({ error: 'Clé API invalide. Vérifie tes paramètres.' }, { status: 401 })
    }
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
