'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Github, Check } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createClient()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 8) {
      toast.error('Le mot de passe doit faire au moins 8 caractères')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Compte créé ! Vérifie ton email pour confirmer.')
      router.push('/dashboard')
    }
    setLoading(false)
  }

  async function handleGoogleSignup() {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/api/auth/callback` },
    })
  }

  async function handleGithubSignup() {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/api/auth/callback` },
    })
  }

  const perks = ['Agents IA illimités en Pro', 'Connexion OpenAI/Claude/Gemini', 'Revenus automatiques 24/7']

  return (
    <div className="glass rounded-2xl p-8 border border-white/10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Crée ton compte ⚡</h1>
        <p className="text-sm text-muted-foreground mt-1">Lance ton premier agent IA en 2 minutes</p>
        <div className="mt-3 flex flex-col gap-1.5">
          {perks.map((p) => (
            <div key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0" />
              {p}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <Button variant="secondary" onClick={handleGoogleSignup} type="button" className="w-full">
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continuer avec Google
        </Button>
        <Button variant="secondary" onClick={handleGithubSignup} type="button" className="w-full">
          <Github className="h-4 w-4" />
          Continuer avec GitHub
        </Button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <Separator />
        <span className="text-xs text-muted-foreground whitespace-nowrap">ou par email</span>
        <Separator />
      </div>

      <form onSubmit={handleSignup} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name">Prénom / Nom</Label>
          <Input
            id="name"
            type="text"
            placeholder="Jean Dupont"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            autoComplete="name"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="toi@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Mot de passe</Label>
          <Input
            id="password"
            type="password"
            placeholder="8 caractères minimum"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            autoComplete="new-password"
          />
        </div>
        <Button type="submit" className="w-full" loading={loading}>
          Créer mon compte gratuitement
        </Button>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-4">
        En créant un compte, tu acceptes nos{' '}
        <span className="text-violet-400 cursor-pointer hover:underline">CGU</span>
        {' '}et notre{' '}
        <span className="text-violet-400 cursor-pointer hover:underline">politique de confidentialité</span>.
      </p>

      <p className="text-center text-sm text-muted-foreground mt-4">
        Déjà un compte ?{' '}
        <Link href="/login" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
          Se connecter
        </Link>
      </p>
    </div>
  )
}
