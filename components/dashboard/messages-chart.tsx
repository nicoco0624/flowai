'use client'

import { Bot } from 'lucide-react'
import type { Agent } from '@/types'

interface MessagesChartProps {
  agents: Agent[]
}

export function MessagesChart({ agents }: MessagesChartProps) {
  const agentsWithMessages = agents.filter((a) => a.total_messages > 0)
  if (agentsWithMessages.length === 0) return null

  const max = Math.max(...agentsWithMessages.map((a) => a.total_messages))

  const colors = [
    'from-violet-500 to-purple-500',
    'from-blue-500 to-cyan-500',
    'from-pink-500 to-rose-500',
    'from-emerald-500 to-teal-500',
    'from-amber-500 to-orange-500',
  ]

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-5">
        <Bot className="h-4 w-4 text-violet-400" />
        <h2 className="text-sm font-semibold text-foreground">Messages par agent</h2>
      </div>
      <div className="space-y-3">
        {agentsWithMessages.map((agent, i) => {
          const pct = Math.round((agent.total_messages / max) * 100)
          return (
            <div key={agent.id}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-muted-foreground truncate max-w-[180px]">{agent.name}</span>
                <span className="text-foreground font-medium ml-2 flex-shrink-0">{agent.total_messages.toLocaleString('fr-FR')}</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${colors[i % colors.length]} rounded-full transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
