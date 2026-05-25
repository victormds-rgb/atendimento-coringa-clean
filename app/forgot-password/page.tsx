'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const { supabase, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.replace('/dashboard')
    }
  }, [user, router])

  const handleReset = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    })

    setLoading(false)

    if (resetError) {
      setError(resetError.message)
      return
    }

    setMessage('Enviamos instruções para redefinir sua senha. Verifique seu e-mail.')
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Recuperação de senha</p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Esqueci minha senha</h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-400 sm:text-base">
            Digite o e-mail cadastrado e receba um link seguro para redefinir sua senha.
          </p>
        </div>

        <Card className="mt-10 bg-slate-950/90 border-cyan-500/10">
          <CardHeader>
            <CardTitle>Redeﬁnir acesso</CardTitle>
            <CardDescription>Link válido e seguro para recuperar sua conta.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleReset}>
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
              {error && <p className="text-sm text-red-400">{error}</p>}
              {message && <p className="text-sm text-emerald-400">{message}</p>}
              <CardFooter className="flex flex-col items-start gap-3 pt-0 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                  {loading ? 'Enviando...' : 'Enviar link'}
                </Button>
                <a href="/login" className="text-sm text-slate-400 transition hover:text-white">
                  Voltar ao login
                </a>
              </CardFooter>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
