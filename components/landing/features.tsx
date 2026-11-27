import { Bot, Brain, CreditCard, Globe, Shield, Zap } from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'Agents IA configurables',
    description: 'Crée des agents avec tes propres prompts et instructions. Chaque agent est un expert dans son domaine.',
    gradient: 'from-violet-500 to-purple-700',
  },
  {
    icon: Brain,
    title: 'Multi-modèles IA',
    description: 'Choisis entre OpenAI GPT-4o, Anthropic Claude ou Google Gemini selon tes besoins et ton budget.',
    gradient: 'from-blue-500 to-cyan-700',
  },
  {
    icon: CreditCard,
    title: 'Revenus automatiques',
    description: "L'IA répond à tes clients 24h/24. Chaque interaction génère de la valeur pendant que tu dors.",
    gradient: 'from-emerald-500 to-teal-700',
  },
  {
    icon: Zap,
    title: 'Déploiement instantané',
    description: 'Configure ton agent en 2 minutes. Pas de code, pas de serveur, tout est géré pour toi.',
    gradient: 'from-amber-500 to-orange-700',
  },
  {
    icon: Globe,
    title: 'BYOK (Bring Your Own Key)',
    description: 'Tu connectes tes propres clés API. Aucun intermédiaire, coûts réduits au minimum.',
    gradient: 'from-pink-500 to-rose-700',
  },
  {
    icon: Shield,
    title: 'Sécurité enterprise',
    description: 'Tes clés API sont chiffrées AES-256. Tes données ne quittent jamais ta base Supabase.',
    gradient: 'from-slate-500 to-slate-700',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-6">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            <span>Tout ce dont tu as besoin</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            L'IA au service de{' '}
            <span className="gradient-text">tes revenus</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            FlowAI combine la puissance des meilleurs modèles d'IA avec une
            interface ultra-simple pour te permettre de générer des revenus immédiatement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-hover rounded-2xl p-6 group"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
