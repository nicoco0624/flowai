import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { AgentForm } from '@/components/agents/agent-form'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Link from 'next/link'
import type { Agent } from '@/types'
import { DeleteAgentButton } from '@/components/agents/delete-agent-button'

export default async function AgentSettingsPage({ params }: { params: { id: string } }) {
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

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/agents/${params.id}`}><ArrowLeft className="h-4 w-4" /></Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Modifier l'agent</h1>
            <p className="text-muted-foreground text-sm mt-1">{agent.name}</p>
          </div>
        </div>
        <DeleteAgentButton agentId={params.id} agentName={agent.name} />
      </div>
      <AgentForm mode="edit" defaultValues={agent as Agent} />
    </div>
  )
}
