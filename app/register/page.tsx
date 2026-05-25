'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [clinicName, setClinicName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { supabase, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard')
    }
  }, [user, isLoading, router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          clinic_name: clinicName,
        },
      },
    })

    setLoading(false)

    if (signUpError) {
      setError(signUpError.message)
      return
    }

    setMessage('Verifique seu e-mail para confirmar o cadastro e acessar a plataforma.')
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-12 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Novo cadastro</p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Crie sua clínica</h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 sm:text-base">
            Configure o acesso da sua equipe, crie múltiplas clínicas e mantenha sessões seguras com Supabase.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="bg-slate-950/90 border-cyan-500/10">
            <CardHeader>
              <CardTitle>Registrar nova clínica</CardTitle>
              <CardDescription>Suas credenciais serão gerenciadas pelo Supabase.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">Seu nome</label>
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">Nome da clínica</label>
                  <input
                    required
                    value={clinicName}
                    onChange={(event) => setClinicName(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-300">E-mail corporativo</label>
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
                    {loading ? 'Criando...' : 'Criar conta'}
                  </Button>
                  <a href="/login" className="text-sm text-slate-400 transition hover:text-white">
                    Já tenho conta
                  </a>
                </CardFooter>
              </form>
            </CardContent>
          </Card>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/60 p-8 shadow-glow">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Multi-clínica</p>
              <h2 className="text-2xl font-semibold text-white">Construa equipes e médicos</h2>
              <p className="text-sm leading-6 text-slate-400">
                O cadastro cria uma clínica vinculada ao seu usuário e mantém a autenticação persistente enquanto você navega pelo painel.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-400">Serviço</p>
              <p className="mt-3 text-sm text-slate-300">Chave pública</p>
              <p className="mt-1 text-sm text-slate-100 break-all">{process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'SUPABASE_ANON_KEY'}</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
