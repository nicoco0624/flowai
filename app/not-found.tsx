import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center px-4">
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="relative z-10">
        <div className="text-8xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Page introuvable</h1>
        <p className="text-muted-foreground mb-8">La page que tu cherches n'existe pas.</p>
        <Button asChild>
          <Link href="/">
            <Zap className="h-4 w-4" /> Retour à l'accueil
          </Link>
        </Button>
      </div>
    </div>
  )
}
