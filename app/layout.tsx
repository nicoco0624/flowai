import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'FlowAI — Agents IA qui génèrent des revenus automatiques',
    template: '%s | FlowAI',
  },
  description: 'Crée des agents IA en 2 minutes. Connecte OpenAI GPT-4o, Claude ou Gemini. Génère des revenus automatiques 24h/24 sans coder.',
  keywords: ['agent IA', 'revenus passifs', 'automatisation IA', 'SaaS IA', 'OpenAI', 'Claude', 'Gemini', 'GPT', 'chatbot IA', 'BYOK'],
  authors: [{ name: 'FlowAI' }],
  creator: 'FlowAI',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://flowai.vercel.app'),
  openGraph: {
    title: 'FlowAI — Agents IA qui génèrent des revenus automatiques',
    description: 'Crée des agents IA en 2 minutes. Génère des revenus automatiques 24h/24 sans coder.',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'FlowAI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FlowAI — Agents IA qui génèrent des revenus automatiques',
    description: 'Crée des agents IA en 2 minutes. Génère des revenus automatiques 24h/24 sans coder.',
  },
  robots: {
    index: true,
    follow: true,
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
