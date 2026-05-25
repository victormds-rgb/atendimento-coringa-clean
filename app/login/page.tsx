'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const { supabase, user, isLoading } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard')
    }
  }, [user, isLoading, router])

  const redirectedFrom = searchParams.get('redirectedFrom') || '/dashboard'

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (signInError) {
      setError(signInError.message)
      return
    }

    router.push(redirectedFrom)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Acesso seguro</p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Login premium</h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 sm:text-base">
            Acesse sua clínica, visualize conversas e agendamentos, e mantenha a sessão ativa automaticamente.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="bg-slate-950/90 border-cyan-500/10">
            <CardHeader>
              <CardTitle>Entrar na plataforma</CardTitle>
              <CardDescription>Use seu e-mail vinculado à clínica.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">E-mail</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">Senha</label>
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                {message && <p className="text-sm text-emerald-400">{message}</p>}
                <CardFooter className="flex flex-col items-start gap-3 pt-0 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                    {loading ? 'Entrando...' : 'Entrar'}
                  </Button>
                  <a href="/forgot-password" className="text-sm text-slate-400 transition hover:text-white">
                    Esqueci minha senha
                  </a>
                </CardFooter>
              </form>
            </CardContent>
          </Card>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-glow">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">O que você ganha</p>
              <h2 className="text-2xl font-semibold text-white">Acesso multi-clínica seguro</h2>
              <p className="text-sm leading-6 text-slate-400">
                Faça login com sua conta Supabase e mantenha a sessão persistente entre recargas. Se ainda não tem cadastro, crie sua clínica em minutos.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">Público</p>
              <p className="mt-3 text-sm text-slate-300">URL da API</p>
              <p className="mt-1 text-sm text-slate-100 break-all">{process.env.NEXT_PUBLIC_SUPABASE_URL || 'SUPABASE_URL'}</p>
            </div>
            <p className="text-sm text-slate-400">
              Ainda não é cliente? <a href="/register" className="text-cyan-400 hover:text-cyan-300">Crie sua conta</a> e vincule sua primeira clínica.
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}
