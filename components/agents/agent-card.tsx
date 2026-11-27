'use client'

import Link from 'next/link'
import { Bot, MessageSquare, MoreVertical, Trash2, Settings, Play, Pause, Link2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatRelativeTime } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'
import { toast } from 'sonner'
import { MODEL_INFO } from '@/types'
import type { Agent, AIModel } from '@/types'

interface AgentCardProps {
  agent: Agent
  onDelete: (id: string) => void
  onToggle: (id: string, active: boolean) => void
}

export function AgentCard({ agent, onDelete, onToggle }: AgentCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const model = MODEL_INFO[agent.model as AIModel]

  const gradients = [
    'from-violet-500 to-purple-700',
    'from-blue-500 to-cyan-700',
    'from-pink-500 to-rose-700',
    'from-emerald-500 to-teal-700',
    'from-amber-500 to-orange-700',
  ]
  const gradient = gradients[agent.name.charCodeAt(0) % gradients.length]

  return (
    <div className="glass-hover rounded-xl p-5 group relative">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{agent.name}</h3>
            <p className="text-xs text-muted-foreground">{model?.label || agent.model}</p>
          </div>
        </div>

        <div ref={menuRef} className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="h-7 w-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 glass-strong rounded-xl border border-white/10 shadow-2xl z-10 w-44 overflow-hidden">
              <Link
                href={`/agents/${agent.id}/settings`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 w-full text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              >
                <Settings className="h-4 w-4" />
                Paramètres
              </Link>
              <button
                onClick={() => {
                  const url = `${window.location.origin}/agents/${agent.id}`
                  navigator.clipboard.writeText(url).catch(() => {})
                  toast.success('Lien copié !')
                  setMenuOpen(false)
                }}
                className="flex items-center gap-2 px-4 py-2.5 w-full text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              >
                <Link2 className="h-4 w-4" />
                Copier le lien
              </button>
              <button
                onClick={() => { onToggle(agent.id, !agent.is_active); setMenuOpen(false) }}
                className="flex items-center gap-2 px-4 py-2.5 w-full text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
              >
                {agent.is_active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {agent.is_active ? 'Désactiver' : 'Activer'}
              </button>
              <button
                onClick={() => {
                  if (confirm(`Supprimer l'agent "${agent.name}" ?`)) {
                    onDelete(agent.id)
                  }
                  setMenuOpen(false)
                }}
                className="flex items-center gap-2 px-4 py-2.5 w-full text-sm text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Supprimer
              </button>
            </div>
          )}
        </div>
      </div>

      {agent.description && (
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{agent.description}</p>
      )}

      <div className="flex items-center gap-2 flex-wrap mb-4">
        <Badge variant={agent.is_active ? 'success' : 'secondary'}>
          {agent.is_active ? 'Actif' : 'Inactif'}
        </Badge>
        <Badge variant="secondary">{model?.label || agent.model}</Badge>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>{agent.total_messages} messages</span>
          <span className="ml-2">{formatRelativeTime(agent.created_at)}</span>
        </div>
        <Button size="sm" variant="secondary" asChild>
          <Link href={`/agents/${agent.id}`}>
            <MessageSquare className="h-3.5 w-3.5" />
            Chat
          </Link>
        </Button>
      </div>
    </div>
  )
}
