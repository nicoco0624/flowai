import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { ChatInterface } from '@/components/agents/chat-interface'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Settings2 } from 'lucide-react'
import Link from 'next/link'
import type { Agent, Message } from '@/types'
import { MODEL_INFO } from '@/types'
import type { AIModel } from '@/types'

export default async function AgentChatPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: agent } = await supabase
    .from('agents')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (!agent) notFound()

  let conversation = null
  const { data: existingConv } = await supabase
    .from('conversations')
    .select('*')
    .eq('agent_id', params.id)
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(1)
    .single()

  if (existingConv) {
    conversation = existingConv
  } else {
    const { data: newConv } = await supabase
      .from('conversations')
      .insert({ agent_id: params.id, user_id: user.id, title: `Conversation avec ${agent.name}` })
      .select()
      .single()
    conversation = newConv
  }

  const { data: messages } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversation?.id)
    .order('created_at', { ascending: true })
    .limit(100)

  const model = MODEL_INFO[agent.model as AIModel]

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/agents"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-foreground">{agent.name}</h1>
            <Badge variant={agent.is_active ? 'success' : 'secondary'}>
              {agent.is_active ? 'Actif' : 'Inactif'}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{model?.label || agent.model}</p>
        </div>
        <Button variant="secondary" size="sm" asChild>
          <Link href={`/agents/${agent.id}/settings`}>
            <Settings2 className="h-4 w-4" />
            Modifier
          </Link>
        </Button>
      </div>

      <ChatInterface
        agent={agent as Agent}
        conversationId={conversation?.id || ''}
        initialMessages={messages || []}
      />
    </div>
  )
}
