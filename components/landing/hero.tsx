import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-pink-600/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-8 border border-white/10 animate-fade-in">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>L'IA qui travaille à ta place, 24h/24</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight animate-fade-in-delay-1">
          Génère des revenus{' '}
          <span className="gradient-text">automatiques</span>
          <br />
          avec l'IA
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-delay-2">
          Crée des agents IA en quelques clics. Connecte OpenAI, Claude ou Gemini.
          Laisse l'IA générer des revenus pendant que tu dors.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-delay-3">
          <Button size="xl" asChild className="w-full sm:w-auto">
            <Link href="/signup">
              Lancer mon agent IA
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button size="xl" variant="secondary" asChild className="w-full sm:w-auto">
            <Link href="#pricing">
              Voir les tarifs
            </Link>
          </Button>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground animate-fade-in-delay-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-400" />
            <span>+500 agents créés cette semaine</span>
          </div>
          <span className="hidden sm:block h-1 w-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-violet-400" />
            <span>Prêt en moins de 2 minutes</span>
          </div>
          <span className="hidden sm:block h-1 w-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-pink-400" />
            <span>OpenAI, Claude & Gemini</span>
          </div>
        </div>
      </div>

      {/* Dashboard preview mockup */}
      <div className="relative z-10 mt-16 max-w-5xl mx-auto w-full px-4">
        <div className="glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-violet-500/10">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
            <div className="h-3 w-3 rounded-full bg-red-500/70" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
            <div className="flex-1 mx-4 h-6 glass rounded-md" />
          </div>
          <div className="p-6 grid grid-cols-3 gap-4">
            {[
              { label: 'Revenus générés', value: '€2,840', delta: '+18%', color: 'emerald' },
              { label: 'Messages traités', value: '12,450', delta: '+34%', color: 'violet' },
              { label: 'Agents actifs', value: '7', delta: '+2', color: 'blue' },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4">
                <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className={`text-xs mt-1 text-${stat.color}-400`}>{stat.delta} ce mois</p>
              </div>
            ))}
          </div>
          <div className="px-6 pb-6">
            <div className="glass rounded-xl p-4 flex items-start gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex-shrink-0 flex items-center justify-center">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">Agent Copywriter Pro</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-emerald-400">Actif</span>
                </div>
                <div className="h-2 w-3/4 bg-white/5 rounded mb-1" />
                <div className="h-2 w-1/2 bg-white/5 rounded" />
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Aujourd'hui</p>
                <p className="text-sm font-semibold text-violet-400">+€240</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
