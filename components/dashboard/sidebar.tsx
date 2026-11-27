'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bot, LayoutDashboard, Settings, Zap, LogOut, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import type { Profile } from '@/types'
import { getInitials } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/agents', icon: Bot, label: 'Mes Agents' },
  { href: '/settings', icon: Settings, label: 'Paramètres' },
]

interface SidebarProps {
  profile: Profile | null
}

export function Sidebar({ profile }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    toast.success('Déconnecté')
    router.push('/')
    router.refresh()
  }

  return (
    <aside className="hidden md:flex flex-col w-64 glass border-r border-white/5 h-screen sticky top-0 p-4">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 mb-8 group px-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-violet-500/40 transition-all">
          <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
        <span className="font-bold text-lg gradient-text">FlowAI</span>
      </Link>

      {/* Create Agent CTA */}
      <Link
        href={profile?.plan === 'none' ? '/settings#billing' : '/agents/new'}
        className="flex items-center gap-2 mb-6 px-3 py-2.5 rounded-lg bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-violet-500/30 text-sm font-medium text-violet-300 hover:from-violet-600/30 hover:to-blue-600/30 transition-all"
      >
        <Plus className="h-4 w-4" />
        {profile?.plan === 'none' ? 'Choisir un plan' : 'Créer un agent'}
      </Link>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                isActive
                  ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              )}
            >
              <item.icon className={cn('h-4 w-4', isActive ? 'text-violet-400' : '')} />
              {item.label}
              {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />}
            </Link>
          )
        })}
      </nav>

      {/* Profile + Logout */}
      <div className="mt-auto space-y-2">
        {profile && (
          <div className="flex items-center gap-3 px-3 py-2.5 glass rounded-lg">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {getInitials(profile.full_name, profile.email)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{profile.full_name || 'Utilisateur'}</p>
              <p className="text-xs text-muted-foreground truncate">{profile.plan === 'pro' ? '✨ Pro' : profile.plan === 'starter' ? '🚀 Starter' : 'Aucun plan'}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
