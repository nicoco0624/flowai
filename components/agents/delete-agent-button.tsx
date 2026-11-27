'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

export function DeleteAgentButton({ agentId, agentName }: { agentId: string; agentName: string }) {
  const [loading, setLoading] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const router = useRouter()

  async function handleDelete() {
    if (!confirming) {
      setConfirming(true)
      setTimeout(() => setConfirming(false), 3000)
      return
    }
    setLoading(true)
    const res = await fetch(`/api/agents/${agentId}`, { method: 'DELETE' })
    if (res.ok) {
      toast.success(`Agent "${agentName}" supprimé`)
      router.push('/agents')
    } else {
      toast.error('Erreur lors de la suppression')
      setLoading(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleDelete}
      loading={loading}
      className={confirming ? 'text-red-400 border border-red-500/40' : 'text-muted-foreground hover:text-red-400'}
    >
      <Trash2 className="h-4 w-4" />
      {confirming ? 'Confirmer ?' : 'Supprimer'}
    </Button>
  )
}
