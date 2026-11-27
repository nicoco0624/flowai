import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { PublicChatInterface } from '@/components/agents/public-chat-interface'
import { Bot } from 'lucide-react'
import Link from 'next/link'
import type { Agent } from '@/types'
import { MODEL_INFO } from '@/types'
import type { AIModel } from '@/types'
import type { Metadata } from 'next'

interface Props {
  params: { id: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createClient()
  const { data: agent } = await supabase
    .from('agents')
    .select('name, description')
    .eq('id', params.id)
    .eq('is_active', true)
    .single()

  if (!agent) return { title: 'Agent introuvable' }

  return {
    title: `${agent.name} — Agent IA`,
    description: agent.description || `Discute avec ${agent.name}, un agent IA créé sur FlowAI.`,
  }
}

export default async function PublicAgentPage({ params }: Props) {
  const supabase = createClient()

  const { data: agent } = await supabase
    .from('agents')
    .select('id, name, description, model, provider, is_active, greeting_message, total_messages, user_id')
    .eq('id', params.id)
    .eq('is_active', true)
    .single()

  if (!agent) notFound()

  const model = MODEL_INFO[agent.model as AIModel]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">{agent.name}</p>
            <p className="text-xs text-muted-foreground">{model?.label || agent.model}</p>
          </div>
        </div>
        <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          <span className="gradient-text font-semibold">FlowAI</span>
        </Link>
      </header>

      {/* Chat */}
      <div className="flex-1 flex flex-col max-w-3xl w-full mx-auto px-4 py-4">
        <PublicChatInterface agent={agent as unknown as Agent} />
      </div>

      {/* Footer */}
      <div className="text-center py-2 text-xs text-muted-foreground">
        Propulsé par{' '}
        <Link href="/" className="gradient-text font-medium hover:opacity-80 transition-opacity">
          FlowAI
        </Link>{' '}
        — Crée ton propre agent IA
      </div>
    </div>
  )
}
