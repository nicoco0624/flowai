'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plus, Bot, Search, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AgentCard } from '@/components/agents/agent-card'
import { toast } from 'sonner'
import type { Agent } from '@/types'
import { PLAN_LIMITS } from '@/types'
import type { Plan } from '@/types'

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [plan, setPlan] = useState<Plan>('none')

  useEffect(() => {
    fetchAgents()
    fetch('/api/profile').then(r => r.json()).then(d => setPlan(d.plan || 'none'))
  }, [])

  async function fetchAgents() {
    const res = await fetch('/api/agents')
    if (res.ok) {
      const data = await res.json()
      setAgents(data)
    }
    setLoading(false)
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/agents/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setAgents((prev) => prev.filter((a) => a.id !== id))
      toast.success('Agent supprimé')
    } else {
      toast.error('Erreur lors de la suppression')
    }
  }

  async function handleToggle(id: string, active: boolean) {
    const res = await fetch(`/api/agents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: active }),
    })
    if (res.ok) {
      setAgents((prev) => prev.map((a) => a.id === id ? { ...a, is_active: active } : a))
      toast.success(active ? 'Agent activé' : 'Agent désactivé')
    }
  }

  const filtered = agents.filter((a) => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.description?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || (filter === 'active' ? a.is_active : !a.is_active)
    return matchSearch && matchFilter
  })

  const limits = PLAN_LIMITS[plan]
  const canCreate = limits.agents === Infinity || agents.length < limits.agents

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mes Agents IA</h1>
          <p className="text-muted-foreground mt-1">{agents.length} agent{agents.length > 1 ? 's' : ''} configuré{agents.length > 1 ? 's' : ''}</p>
        </div>
        {canCreate ? (
          <Button asChild>
            <Link href="/agents/new">
              <Plus className="h-4 w-4" /> Créer un agent
            </Link>
          </Button>
        ) : (
          <Button asChild variant="secondary">
            <Link href="/settings#billing">
              <Lock className="h-4 w-4" /> Upgrader pour créer plus
            </Link>
          </Button>
        )}
      </div>

      {agents.length > 0 && (
        <div className="flex gap-3 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un agent..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-1 glass rounded-lg p-1">
            {(['all', 'active', 'inactive'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === f
                    ? 'bg-white/10 text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {f === 'all' ? 'Tous' : f === 'active' ? 'Actifs' : 'Inactifs'}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-xl p-5 h-44 animate-pulse">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-white/5" />
                <div className="space-y-1.5">
                  <div className="h-4 w-24 bg-white/5 rounded" />
                  <div className="h-3 w-16 bg-white/5 rounded" />
                </div>
              </div>
              <div className="h-3 w-full bg-white/5 rounded mb-2" />
              <div className="h-3 w-3/4 bg-white/5 rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-xl border border-dashed border-white/10 p-16 text-center">
          <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">
            {search ? 'Aucun résultat' : 'Aucun agent créé'}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            {search ? 'Essaie un autre terme de recherche' : 'Crée ton premier agent IA pour commencer à générer des revenus'}
          </p>
          {!search && (
            <Button asChild>
              <Link href="/agents/new">
                <Plus className="h-4 w-4" /> Créer mon premier agent
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  )
}
