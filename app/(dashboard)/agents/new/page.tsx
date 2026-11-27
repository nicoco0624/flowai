import { AgentForm } from '@/components/agents/agent-form'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NewAgentPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/agents"><ArrowLeft className="h-4 w-4" /></Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Créer un agent IA</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure ton agent en 2 minutes</p>
        </div>
      </div>
      <AgentForm mode="create" />
    </div>
  )
}
