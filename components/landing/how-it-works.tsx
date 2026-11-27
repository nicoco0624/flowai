import { Key, MessageSquare, Rocket, Settings2 } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Rocket,
    title: 'Crée ton compte',
    description: 'Inscris-toi en 30 secondes. Choisis ton plan Starter ou Pro selon tes besoins.',
    color: 'violet',
  },
  {
    step: '02',
    icon: Key,
    title: 'Connecte tes clés API',
    description: 'Ajoute tes clés OpenAI, Claude ou Gemini. Chiffrées AES-256, elles restent les tiennes.',
    color: 'blue',
  },
  {
    step: '03',
    icon: Settings2,
    title: 'Configure ton agent',
    description: 'Donne un nom, un rôle et des instructions. Choisis le modèle IA adapté à ton activité.',
    color: 'pink',
  },
  {
    step: '04',
    icon: MessageSquare,
    title: 'Génère des revenus',
    description: "Ton agent répond à tes clients 24h/24. Chaque conversation génère de la valeur automatiquement.",
    color: 'emerald',
  },
]

const colorMap: Record<string, string> = {
  violet: 'from-violet-500 to-purple-700 shadow-violet-500/30',
  blue: 'from-blue-500 to-cyan-700 shadow-blue-500/30',
  pink: 'from-pink-500 to-rose-700 shadow-pink-500/30',
  emerald: 'from-emerald-500 to-teal-700 shadow-emerald-500/30',
}

const textColorMap: Record<string, string> = {
  violet: 'text-violet-400',
  blue: 'text-blue-400',
  pink: 'text-pink-400',
  emerald: 'text-emerald-400',
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-6 border border-white/10">
            <Rocket className="h-3.5 w-3.5 text-blue-400" />
            <span>Simple comme bonjour</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Lancé en{' '}
            <span className="gradient-text">4 étapes</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pas de code, pas de configuration complexe. FlowAI rend l&apos;IA accessible à tous.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {steps.map((step, i) => (
            <div key={step.step} className="relative flex flex-col items-center text-center group">
              {/* Step number */}
              <div className="relative mb-6">
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${colorMap[step.color]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="h-6 w-6 text-white" strokeWidth={1.5} />
                </div>
                <div className={`absolute -top-2 -right-2 h-5 w-5 rounded-full glass border border-white/20 flex items-center justify-center`}>
                  <span className={`text-[9px] font-bold ${textColorMap[step.color]}`}>{i + 1}</span>
                </div>
              </div>

              <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
