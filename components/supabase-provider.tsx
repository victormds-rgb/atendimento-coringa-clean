'use client'

import { useEffect, useState } from 'react'
import { createBrowserClient } from '@supabase/auth-helpers-nextjs'
import type { Database } from '@/lib/database.types'
import { AuthProvider } from '@/context/auth-context'

export default function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [supabaseClient, setSupabaseClient] = useState<ReturnType<typeof createBrowserClient<Database>> | null>(null)

  useEffect(() => {
    if (supabaseClient) return
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return

    setSupabaseClient(createBrowserClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY))
  }, [supabaseClient])

  if (!supabaseClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6 text-center text-white">
        <div className="max-w-xl rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/40">
          <h1 className="mb-4 text-2xl font-semibold">Supabase não configurado</h1>
          <p className="text-sm leading-7 text-slate-300">
            Defina <code className="rounded bg-slate-800 px-1 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code> e{' '}
            <code className="rounded bg-slate-800 px-1 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> em
            <span className="font-semibold"> dashboard/.env </span> ou nas variáveis de ambiente.
          </p>
        </div>
      </div>
    )
  }

  return <AuthProvider supabase={supabaseClient}>{children}</AuthProvider>
}
