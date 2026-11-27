import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Bot, MessageSquare, TrendingUp, Zap, ArrowRight, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatRelativeTime } from '@/lib/utils'
import { PLAN_LIMITS } from '@/types'
import { MessagesChart } from '@/components/dashboard/messages-chart'
import type { Profile, Agent, Plan } from '@/types'

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [{ data: profile }, { data: agents }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('agents').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
  ])

  const p = profile as Profile | null
  const agentList = (agents || []) as Agent[]
  const plan = (p?.plan || 'none') as Plan
  const limits = PLAN_LIMITS[plan]
  const totalMessages = agentList.reduce((s, a) => s + a.total_messages, 0)
  const msgPct = limits.messages === Infinity ? 0 : Math.min(100, Math.round((totalMessages / limits.messages) * 100))
  const agentPct = limits.agents === Infinity ? 0 : Math.min(100, Math.round((agentList.length / limits.agents) * 100))

  const stats = [
    {
      label: 'Agents créés',
      value: agentList.length,
      icon: Bot,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
    },
    {
      label: 'Messages traités',
      value: agentList.reduce((s, a) => s + a.total_messages, 0),
      icon: MessageSquare,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
    },
    {
      label: 'Plan actif',
      value: p?.plan === 'pro' ? 'Pro' : p?.plan === 'starter' ? 'Starter' : 'Aucun',
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
    },
  ]

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Bonjour {p?.full_name?.split(' ')[0] || 'toi'} 👋
        </h1>
        <p className="text-muted-foreground mt-1">Voici un aperçu de tes agents IA</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <div className={`h-8 w-8 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Plan usage bars (Starter only) */}
      {plan === 'starter' && (
        <div className="glass rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Utilisation du plan Starter</h2>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span>Agents</span>
                <span>{agentList.length} / {limits.agents}</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-violet-500 to-blue-500 rounded-full transition-all" style={{ width: `${agentPct}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span>Messages</span>
                <span>{totalMessages.toLocaleString('fr-FR')} / {limits.messages.toLocaleString('fr-FR')}</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${msgPct > 80 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-violet-500 to-blue-500'}`} style={{ width: `${msgPct}%` }} />
              </div>
            </div>
          </div>
          {msgPct > 80 && (
            <p className="text-xs text-orange-400">Tu approches de ta limite mensuelle. <Link href="/settings#billing" className="underline hover:text-orange-300">Passe au Pro →</Link></p>
          )}
        </div>
      )}

      {/* Plan banner */}
      {p?.plan === 'none' && (
        <div className="relative overflow-hidden glass rounded-xl border border-violet-500/30 p-5">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-blue-600/10 pointer-events-none" />
          <div className="relative flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="h-4 w-4 text-violet-400" />
                <span className="font-semibold text-foreground">Passe au plan Starter</span>
              </div>
              <p className="text-sm text-muted-foreground">Crée jusqu'à 3 agents IA et commence à générer des revenus dès aujourd'hui.</p>
            </div>
            <Button size="sm" className="flex-shrink-0" asChild>
              <Link href="/settings#billing">
                Commencer — 19€/mois
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Messages chart */}
      {agentList.some((a) => a.total_messages > 0) && (
        <MessagesChart agents={agentList} />
      )}

      {/* Recent Agents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground">Agents récents</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/agents" className="flex items-center gap-1">
              Voir tout <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {agentList.length === 0 ? (
          <div className="glass rounded-xl border border-dashed border-white/10 p-12 text-center">
            <Bot className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium text-foreground mb-1">Aucun agent créé</p>
            <p className="text-sm text-muted-foreground mb-4">Crée ton premier agent IA en moins de 2 minutes</p>
            <Button size="sm" asChild>
              <Link href="/agents/new">
                <Plus className="h-4 w-4" /> Créer un agent
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {agentList.map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="glass-hover rounded-xl p-4 flex items-center gap-4 group"
              >
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground truncate">{agent.name}</p>
                    <Badge variant={agent.is_active ? 'success' : 'secondary'} className="text-xs">
                      {agent.is_active ? 'Actif' : 'Inactif'}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {agent.model} · {agent.total_messages} messages · {formatRelativeTime(agent.created_at)}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
