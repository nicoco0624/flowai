import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Zap, ArrowRight } from 'lucide-react'

export default function PaymentSuccessPage() {
  return (
    <div className="max-w-lg mx-auto text-center py-16 animate-fade-in">
      <div className="relative inline-flex mb-6">
        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        </div>
        <div className="absolute inset-0 rounded-full bg-emerald-400/10 animate-ping" />
      </div>

      <h1 className="text-3xl font-bold text-foreground mb-3">Paiement réussi !</h1>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        Ton abonnement est maintenant actif. Tu peux créer tes agents IA et commencer à générer des revenus automatiquement.
      </p>

      <div className="glass rounded-xl p-5 mb-8 text-left space-y-3">
        <h2 className="font-semibold text-foreground flex items-center gap-2 mb-4">
          <Zap className="h-4 w-4 text-violet-400" />
          Prochaines étapes
        </h2>
        <div className="flex items-start gap-3">
          <div className="h-6 w-6 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-xs font-bold text-violet-400">1</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Ajoute ta clé API</p>
            <p className="text-xs text-muted-foreground">Configure OpenAI, Claude ou Gemini dans Paramètres</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-xs font-bold text-blue-400">2</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Crée ton premier agent</p>
            <p className="text-xs text-muted-foreground">Donne-lui un nom, un rôle et un prompt système</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="h-6 w-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-xs font-bold text-emerald-400">3</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Partage le lien de ton agent</p>
            <p className="text-xs text-muted-foreground">Tes clients accèdent à ton agent 24h/24</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild>
          <Link href="/agents/new">
            <Zap className="h-4 w-4" />
            Créer mon premier agent
          </Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/dashboard">
            <ArrowRight className="h-4 w-4" />
            Aller au tableau de bord
          </Link>
        </Button>
      </div>
    </div>
  )
}
