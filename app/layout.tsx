import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import SupabaseProvider from '@/components/supabase-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Coringa Clinics | SaaS Premium Dashboard',
  description: 'Painel moderno SaaS para atendimento de clínicas com IA, métricas e design premium.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-slate-950 text-slate-100`}>
        <SupabaseProvider>{children}</SupabaseProvider>
      </body>
    </html>
  )
}
