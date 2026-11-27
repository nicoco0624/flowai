'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: "Qu'est-ce que le BYOK (Bring Your Own Key) ?",
    answer: "BYOK signifie que tu utilises tes propres clés API OpenAI, Anthropic ou Google. Tu ne passes pas par un intermédiaire, tu paies directement tes fournisseurs d'IA aux tarifs officiels. FlowAI ne prend aucune commission sur tes appels IA — tu n'as que l'abonnement FlowAI à payer.",
  },
  {
    question: "Mes clés API sont-elles en sécurité ?",
    answer: "Oui. Tes clés API sont chiffrées en AES-256-CBC avant d'être stockées dans ta base Supabase. Elles ne transitent jamais en clair et ne sont déchiffrées qu'au moment de l'appel IA, directement côté serveur. FlowAI n'a accès à tes clés que pour faire tourner tes agents.",
  },
  {
    question: "Puis-je changer de plan à tout moment ?",
    answer: "Oui, tu peux upgrader ou downgrader à n'importe quel moment depuis tes Paramètres > Abonnement. Les changements sont pris en compte immédiatement via Stripe. Aucun engagement, tu peux résilier en 1 clic.",
  },
  {
    question: "Quelle est la différence entre les modèles IA ?",
    answer: "GPT-4o (OpenAI) est le plus puissant pour les tâches complexes. Claude Sonnet (Anthropic) excelle pour l'écriture longue et l'analyse. Gemini 2.0 Flash (Google) est ultra-rapide et économique. Tu choisis le modèle par agent selon ton usage et ton budget.",
  },
  {
    question: "Que se passe-t-il si j'atteins ma limite de messages ?",
    answer: "Sur le plan Starter (1 000 messages/mois), tes agents se mettent en pause jusqu'au renouvellement mensuel ou jusqu'à ce que tu passes au plan Pro (messages illimités). Tu reçois une notification avant d'atteindre la limite.",
  },
  {
    question: "Puis-je partager mon agent avec mes clients ?",
    answer: "Oui, chaque agent a un lien de chat unique que tu peux partager. Dans une prochaine mise à jour, tu pourras aussi intégrer l'agent comme widget sur ton site web avec quelques lignes de code.",
  },
]

function FaqItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="glass rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/3 transition-colors"
      >
        <span className="font-medium text-foreground text-sm">{faq.question}</span>
        <ChevronDown className={cn('h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform duration-200', isOpen && 'rotate-180')} />
      </button>
      {isOpen && (
        <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-4">
          {faq.answer}
        </div>
      )}
    </div>
  )
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-muted-foreground mb-6 border border-white/10">
            <HelpCircle className="h-3.5 w-3.5 text-pink-400" />
            <span>Questions fréquentes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tout ce que tu{' '}
            <span className="gradient-text">veux savoir</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FaqItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
