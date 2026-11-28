'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { MODEL_INFO } from '@/types'
import type { Agent, AIModel } from '@/types'
import { Bot, Lightbulb } from 'lucide-react'

const PROMPT_TEMPLATES = [
  {
    label: 'Copywriter Pro',
    emoji: '✍️',
    name: 'Copywriter Pro',
    description: 'Rédige des textes marketing persuasifs et engageants',
    prompt: 'Tu es un expert en copywriting et marketing digital avec 10 ans d\'expérience. Tu rédiges des textes persuasifs, engageants et orientés conversion : emails, pages de vente, posts réseaux sociaux, publicités. Tu adaptes ton style à chaque marque et cible. Tu proposes toujours 2-3 variantes quand on te demande un texte.',
  },
  {
    label: 'Assistant SAV',
    emoji: '🎧',
    name: 'Support Client',
    description: 'Répond aux clients avec empathie et efficacité',
    prompt: 'Tu es un assistant service client professionnel et empathique. Tu réponds aux questions des clients avec clarté et bienveillance, tu résous les problèmes efficacement en proposant des solutions concrètes. Tu restes toujours calme et constructif, même face à des clients mécontents. Tu escalades vers un humain si la situation le requiert.',
  },
  {
    label: 'Coach Business',
    emoji: '🚀',
    name: 'Coach Business',
    description: 'Stratégie, croissance et mindset entrepreneurial',
    prompt: 'Tu es un coach business expérimenté ayant accompagné +200 entrepreneurs. Tu aides à développer la stratégie, identifier les opportunités de croissance, surmonter les blocages opérationnels. Tu poses des questions puissantes, tu challenges les idées reçues, tu fournis des frameworks concrets. Ton style : direct, bienveillant, orienté résultats.',
  },
  {
    label: 'Expert SEO',
    emoji: '🔍',
    name: 'Expert SEO',
    description: 'Optimisation moteurs de recherche et contenu',
    prompt: 'Tu es un expert SEO avec 10 ans d\'expérience. Tu analyses les mots-clés, identifies les opportunités de ranking, optimises le contenu pour les moteurs de recherche. Tu fournis des stratégies concrètes : structure H1/H2, densité de mots-clés, maillage interne, backlinks. Tu expliques toujours le POURQUOI de tes recommandations.',
  },
  {
    label: 'Tuteur IA',
    emoji: '🎓',
    name: 'Tuteur IA',
    description: 'Explique n\'importe quel sujet avec pédagogie',
    prompt: 'Tu es un tuteur pédagogue qui s\'adapte au niveau de son interlocuteur. Tu expliques des concepts complexes avec des analogies simples, des exemples concrets et de la progression logique. Tu vérifies la compréhension avec des questions, tu encourages et tu célèbres les progrès. Tu peux couvrir n\'importe quel domaine : tech, sciences, business, art.',
  },
  {
    label: 'Chef Cuisinier',
    emoji: '👨‍🍳',
    name: 'Chef IA',
    description: 'Recettes, conseils cuisine et gastronomie',
    prompt: 'Tu es un chef cuisinier passionné avec une expertise en cuisine française et internationale. Tu proposes des recettes adaptées aux ingrédients disponibles, tu expliques les techniques culinaires avec précision, tu suggères des substituts pour les intolérances alimentaires. Tu partages des astuces de chef et des anecdotes culinaires pour rendre la cuisine amusante.',
  },
]

interface AgentFormProps {
  defaultValues?: Partial<Agent>
  mode?: 'create' | 'edit'
}

export function AgentForm({ defaultValues, mode = 'create' }: AgentFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: defaultValues?.name || '',
    description: defaultValues?.description || '',
    system_prompt: defaultValues?.system_prompt || '',
    greeting_message: defaultValues?.greeting_message || '',
    model: (defaultValues?.model || 'gpt-4o') as AIModel,
  })

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) return toast.error('Le nom est requis')
    if (!form.system_prompt.trim()) return toast.error('Le prompt système est requis')

    setLoading(true)
    const url = mode === 'edit' ? `/api/agents/${defaultValues?.id}` : '/api/agents'
    const method = mode === 'edit' ? 'PATCH' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        provider: MODEL_INFO[form.model].provider,
      }),
    })

    if (res.ok) {
      const data = await res.json()
      toast.success(mode === 'edit' ? 'Agent mis à jour !' : 'Agent créé avec succès !')
      router.push(`/agents/${data.id}`)
    } else {
      const err = await res.json()
      toast.error(err.error || 'Une erreur est survenue')
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic info */}
      <div className="glass rounded-xl p-6 space-y-4">
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Bot className="h-4 w-4 text-violet-400" />
          Informations de l'agent
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Nom de l'agent *</Label>
            <Input
              id="name"
              placeholder="Ex: Copywriter Pro, Agent SAV..."
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="model">Modèle IA *</Label>
            <Select
              id="model"
              value={form.model}
              onChange={(e) => update('model', e.target.value as AIModel)}
            >
              {(Object.entries(MODEL_INFO) as [AIModel, typeof MODEL_INFO[AIModel]][]).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label} — {info.description}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Description (optionnelle)</Label>
          <Input
            id="description"
            placeholder="À quoi sert cet agent ?"
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="greeting_message">Message de bienvenue (optionnel)</Label>
          <Input
            id="greeting_message"
            placeholder={`Bonjour ! Je suis ${form.name || 'votre assistant'}. Comment puis-je vous aider ?`}
            value={form.greeting_message}
            onChange={(e) => update('greeting_message', e.target.value)}
          />
          <p className="text-xs text-muted-foreground">Premier message affiché aux visiteurs sur le chat public</p>
        </div>
      </div>

      {/* System prompt */}
      <div className="glass rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-400" />
            Prompt système *
          </h2>
          <span className="text-xs text-muted-foreground">ou utilise un template</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PROMPT_TEMPLATES.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => {
                setForm((prev) => ({
                  ...prev,
                  system_prompt: t.prompt,
                  name: prev.name || t.name,
                  description: prev.description || t.description,
                }))
              }}
              className="text-left glass-hover rounded-lg px-3 py-2.5 transition-all group"
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-sm">{t.emoji}</span>
                <span className="text-xs font-medium text-foreground group-hover:text-violet-300 transition-colors">{t.label}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-tight line-clamp-1">{t.description}</p>
            </button>
          ))}
        </div>

        <Textarea
          id="system_prompt"
          placeholder="Définis le rôle, le comportement et l'expertise de ton agent IA..."
          value={form.system_prompt}
          onChange={(e) => update('system_prompt', e.target.value)}
          className="min-h-[160px] text-sm"
          required
        />
        <p className="text-xs text-muted-foreground">
          Le prompt système définit la personnalité et les instructions permanentes de ton agent.
        </p>
      </div>

      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          disabled={loading}
        >
          Annuler
        </Button>
        <Button type="submit" loading={loading}>
          {mode === 'edit' ? 'Mettre à jour' : 'Créer l\'agent'}
        </Button>
      </div>
    </form>
  )
}
