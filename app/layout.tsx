import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FlowAI — Génère des revenus automatiques avec l\'IA',
  description: 'Crée des agents IA qui travaillent pour toi 24h/24. Connecte OpenAI, Claude ou Gemini et génère des revenus automatiquement.',
  keywords: ['IA', 'agent IA', 'revenu passif', 'automatisation', 'SaaS'],
  openGraph: {
    title: 'FlowAI',
    description: 'Génère des revenus automatiques avec l\'IA',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className={inter.className}>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(10, 10, 20, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#f8fafc',
            },
          }}
        />
      </body>
    </html>
  )
}
