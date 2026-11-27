'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Key, User, CreditCard, Eye, EyeOff, Trash2, Check, Zap } from 'lucide-react'
import type { AIProvider } from '@/types'

const PROVIDERS: { key: AIProvider; label: string; placeholder: string; docs: string }[] = [
  { key: 'openai', label: 'OpenAI', placeholder: 'sk-...', docs: 'https://platform.openai.com/api-keys' },
  { key: 'anthropic', label: 'Anthropic (Claude)', placeholder: 'sk-ant-...', docs: 'https://console.anthropic.com/settings/keys' },
  { key: 'google', label: 'Google (Gemini)', placeholder: 'AIza...', docs: 'https://aistudio.google.com/app/apikey' },
]

export default function SettingsPage() {
  const [profile, setProfile] = useState<any>(null)
  const [fullName, setFullName] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)
  const [keys, setKeys] = useState<Record<AIProvider, string>>({ openai: '', anthropic: '', google: '' })
  const [savedKeys, setSavedKeys] = useState<Record<AIProvider, boolean>>({ openai: false, anthropic: false, google: false })
  const [showKeys, setShowKeys] = useState<Record<AIProvider, boolean>>({ openai: false, anthropic: false, google: false })
  const [savingKey, setSavingKey] = useState<AIProvider | null>(null)
  const [plan, setPlan] = useState<any>(null)
  const [loadingCheckout, setLoadingCheckout] = useState<string | null>(null)
  const [loadingPortal, setLoadingPortal] = useState(false)

  useEffect(() => {
    fetchProfile()
    fetchKeys()
  }, [])

  async function fetchProfile() {
    const res = await fetch('/api/profile')
    if (res.ok) {
      const data = await res.json()
      setProfile(data)
      setFullName(data.full_name || '')
      setPlan(data.plan)
    }
  }

  async function fetchKeys() {
    const res = await fetch('/api/keys')
    if (res.ok) {
      const data = await res.json()
      const saved: Record<AIProvider, boolean> = { openai: false, anthropic: false, google: false }
      data.forEach((k: any) => { saved[k.provider as AIProvider] = true })
      setSavedKeys(saved)
    }
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavingProfile(true)
    const res = await fetch('/api/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ full_name: fullName }),
    })
    if (res.ok) toast.success('Profil mis à jour !')
    else toast.error('Erreur lors de la mise à jour')
    setSavingProfile(false)
  }

  async function saveKey(provider: AIProvider) {
    if (!keys[provider].trim()) return toast.error('Clé API vide')
    setSavingKey(provider)
    const res = await fetch('/api/keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider, key: keys[provider] }),
    })
    if (res.ok) {
      setSavedKeys((prev) => ({ ...prev, [provider]: true }))
      setKeys((prev) => ({ ...prev, [provider]: '' }))
      toast.success(`Clé ${provider} sauvegardée !`)
    } else {
      const err = await res.json()
      toast.error(err.error || 'Erreur')
    }
    setSavingKey(null)
  }

  async function deleteKey(provider: AIProvider) {
    const res = await fetch(`/api/keys?provider=${provider}`, { method: 'DELETE' })
    if (res.ok) {
      setSavedKeys((prev) => ({ ...prev, [provider]: false }))
      toast.success(`Clé ${provider} supprimée`)
    }
  }

  async function handlePortal() {
    setLoadingPortal(true)
    const res = await fetch('/api/stripe/portal', { method: 'POST' })
    if (res.ok) {
      const { url } = await res.json()
      window.location.href = url
    } else {
      toast.error('Erreur lors de l\'ouverture du portail Stripe')
    }
    setLoadingPortal(false)
  }

  async function handleCheckout(planKey: string) {
    setLoadingCheckout(planKey)
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: planKey }),
    })
    if (res.ok) {
      const { url } = await res.json()
      window.location.href = url
    } else {
      toast.error('Erreur lors de la création du paiement')
    }
    setLoadingCheckout(null)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Gère ton profil, tes clés API et ton abonnement</p>
      </div>

      {/* Profile */}
      <section className="glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <User className="h-4 w-4 text-violet-400" />
          <h2 className="font-semibold text-foreground">Profil</h2>
        </div>
        <form onSubmit={saveProfile} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input value={profile?.email || ''} disabled className="opacity-60" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="fullname">Prénom / Nom</Label>
            <Input
              id="fullname"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ton nom"
            />
          </div>
          <Button type="submit" size="sm" loading={savingProfile}>Sauvegarder</Button>
        </form>
      </section>

      {/* API Keys */}
      <section className="glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-2">
          <Key className="h-4 w-4 text-amber-400" />
          <h2 className="font-semibold text-foreground">Clés API (BYOK)</h2>
        </div>
        <p className="text-xs text-muted-foreground mb-5">
          Tes clés sont chiffrées AES-256 et ne sont jamais partagées. Elles sont utilisées uniquement pour faire tourner tes agents.
        </p>

        <div className="space-y-5">
          {PROVIDERS.map((p) => (
            <div key={p.key}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Label>{p.label}</Label>
                  {savedKeys[p.key] && (
                    <Badge variant="success" className="text-xs">
                      <Check className="h-3 w-3 mr-1" /> Configurée
                    </Badge>
                  )}
                </div>
                <a href={p.docs} target="_blank" rel="noopener noreferrer" className="text-xs text-violet-400 hover:underline">
                  Obtenir une clé ↗
                </a>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    type={showKeys[p.key] ? 'text' : 'password'}
                    placeholder={savedKeys[p.key] ? '••••••••••••••••' : p.placeholder}
                    value={keys[p.key]}
                    onChange={(e) => setKeys((prev) => ({ ...prev, [p.key]: e.target.value }))}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeys((prev) => ({ ...prev, [p.key]: !prev[p.key] }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showKeys[p.key] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <Button
                  size="sm"
                  onClick={() => saveKey(p.key)}
                  loading={savingKey === p.key}
                  disabled={!keys[p.key].trim()}
                >
                  Sauver
                </Button>
                {savedKeys[p.key] && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => deleteKey(p.key)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Billing */}
      <section id="billing" className="glass rounded-xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <CreditCard className="h-4 w-4 text-emerald-400" />
          <h2 className="font-semibold text-foreground">Abonnement</h2>
        </div>

        <div className="glass rounded-lg p-4 mb-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Plan actuel</p>
              <p className="font-semibold text-foreground">
                {plan === 'pro' ? '✨ Pro' : plan === 'starter' ? '🚀 Starter' : 'Aucun plan'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {plan !== 'none' && (
                <Badge variant={plan === 'pro' ? 'gradient' : 'default'}>
                  {plan === 'pro' ? 'Pro' : 'Starter'}
                </Badge>
              )}
              {(plan === 'starter' || plan === 'pro') && (
                <Button size="sm" variant="ghost" loading={loadingPortal} onClick={handlePortal} className="text-xs">
                  Gérer →
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              key: 'starter',
              name: 'Starter',
              price: '19€/mois',
              features: ['3 agents IA', '1 000 messages/mois', 'Support email'],
            },
            {
              key: 'pro',
              name: 'Pro',
              price: '49€/mois',
              features: ['Agents illimités', 'Messages illimités', 'Support prioritaire'],
              popular: true,
            },
          ].map((p) => (
            <div
              key={p.key}
              className={`glass rounded-xl p-4 border ${
                p.popular ? 'border-violet-500/40' : 'border-white/5'
              } ${plan === p.key ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-foreground">{p.name}</span>
                <span className="text-sm font-bold gradient-text">{p.price}</span>
              </div>
              <ul className="space-y-1 mb-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="h-3 w-3 text-emerald-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                size="sm"
                className="w-full"
                variant={p.popular ? 'default' : 'secondary'}
                disabled={plan === p.key}
                loading={loadingCheckout === p.key}
                onClick={() => handleCheckout(p.key)}
              >
                {plan === p.key ? (
                  <><Check className="h-3.5 w-3.5" /> Plan actuel</>
                ) : (
                  <><Zap className="h-3.5 w-3.5" /> Choisir {p.name}</>
                )}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
