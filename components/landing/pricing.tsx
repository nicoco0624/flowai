import Link from 'next/link'
import { Check, Sparkles, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: 'Starter',
    price: 19,
    description: 'Pour tester et lancer ton premier agent IA.',
    features: [
      '3 agents IA configurables',
      '1 000 messages/mois',
      'OpenAI, Claude & Gemini',
      'Dashboard de suivi',
      'Support par email',
      'BYOK (tes propres clés API)',
    ],
    cta: 'Commencer pour 19€/mois',
    popular: false,
    gradient: 'from-white/5 to-white/0',
  },
  {
    name: 'Pro',
    price: 49,
    description: 'Pour scaler et maximiser tes revenus automatiques.',
    features: [
      'Agents IA illimités',
      'Messages illimités',
      'OpenAI, Claude & Gemini',
      'Dashboard avancé + analytics',
      'Support prioritaire 24/7',
      'BYOK (tes propres clés API)',
      'Accès API FlowAI',
      'Webhooks & intégrations',
    ],
    cta: 'Passer Pro pour 49€/mois',
    popular: true,
    gradient: 'from-violet-600/20 to-blue-600/20',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-radial from-violet-600/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-6">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            <span>Tarifs simples et transparents</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choisissez votre{' '}
            <span className="gradient-text">plan</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Sans engagement. Sans surprise. Résiliez à tout moment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 glass border ${
                plan.popular
                  ? 'border-violet-500/50 shadow-2xl shadow-violet-500/20'
                  : 'border-white/10'
              } bg-gradient-to-b ${plan.gradient}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    <Zap className="h-3 w-3" strokeWidth={2.5} />
                    Le plus populaire
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-foreground">{plan.price}€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.popular ? 'bg-violet-500/20' : 'bg-white/5'
                    }`}>
                      <Check className={`h-3 w-3 ${plan.popular ? 'text-violet-400' : 'text-muted-foreground'}`} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                variant={plan.popular ? 'default' : 'secondary'}
                className="w-full"
                asChild
              >
                <Link href="/signup">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Paiement sécurisé par Stripe · Sans engagement · Résiliation en 1 clic
        </p>
      </div>
    </section>
  )
}
