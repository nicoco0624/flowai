import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marie L.',
    role: 'Freelance copywriter',
    avatar: 'ML',
    color: 'from-violet-500 to-purple-700',
    text: 'J\'ai créé un agent copywriter en 10 minutes. Mes clients paient un abonnement pour accéder à l\'agent 24h/24 — je gagne en dormant. FlowAI a transformé mon activité.',
    stars: 5,
  },
  {
    name: 'Thomas R.',
    role: 'E-commerçant',
    avatar: 'TR',
    color: 'from-blue-500 to-cyan-700',
    text: 'Mon agent SAV répond à 80% des questions clients automatiquement. J\'économise 15h/semaine et mes clients sont plus satisfaits qu\'avant. ROI immédiat dès le 1er mois.',
    stars: 5,
  },
  {
    name: 'Sarah M.',
    role: 'Coach business',
    avatar: 'SM',
    color: 'from-pink-500 to-rose-700',
    text: 'Le BYOK est une vraie révolution — je paye mes propres coûts IA directement, sans intermédiaire. FlowAI ne prend aucune commission sur mes agents. Super transparent.',
    stars: 5,
  },
  {
    name: 'Antoine D.',
    role: 'Développeur indépendant',
    avatar: 'AD',
    color: 'from-emerald-500 to-teal-700',
    text: 'Interface impeccable, stack technique solide (Next.js + Supabase), et les modèles GPT-4o et Claude tournent sans latence. J\'ai testé tout, FlowAI est le meilleur rapport qualité/prix.',
    stars: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-6 border border-white/10">
            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
            <span>Ils ont déjà lancé leur agent IA</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ce qu'ils disent de{' '}
            <span className="gradient-text">FlowAI</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-hover rounded-2xl p-6 relative overflow-hidden group">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-white/5 group-hover:text-white/8 transition-colors" />
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed mb-5">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
