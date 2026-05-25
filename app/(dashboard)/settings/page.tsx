'use client'

import { useEffect, useState } from 'react'
import { PageTransition, SectionTitle } from '@/components/ui/shared'
import { clinicSettings } from '@/lib/saas-data'
import { Button } from '@/components/ui/button'

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://atendimento-coringa-clean.vercel.app'

type WhatsAppConnection = {
  id: string
  provider: string
  displayName: string
  phoneNumber: string
  phoneNumberId: string | null
  apiUrl: string
  status: string
  statusMessage: string
  lastSeen: string
  qrCodeData: string
  autoSend: boolean
}

type QueueItem = {
  id: string
  connectionId: string
  provider: string
  to: string
  message: string
  status: string
  attempts: number
  lastError?: string
  createdAt: string
  updatedAt: string
}

export default function SettingsPage() {
  const [name, setName] = useState(clinicSettings.name)
  const [email, setEmail] = useState(clinicSettings.email)
  const [phone, setPhone] = useState(clinicSettings.phone)
  const [connections, setConnections] = useState<WhatsAppConnection[]>([])
  const [queue, setQueue] = useState<QueueItem[]>([])
  const [monitor, setMonitor] = useState({ queueSize: 0, onlineConnections: 0, totalConnections: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadStatus()
    loadQueue()
  }, [])

  const loadStatus = async () => {
    setLoading(true)
    setError('')

    try {
      const [connectionsResponse, monitorResponse] = await Promise.all([
        fetch(`${apiBaseUrl}/api/whatsapp/connections`),
        fetch(`${apiBaseUrl}/api/whatsapp/monitoring`),
      ])

      if (!connectionsResponse.ok || !monitorResponse.ok) {
        throw new Error('Falha ao carregar informações de WhatsApp')
      }

      const connectionsData = await connectionsResponse.json()
      const monitorData = await monitorResponse.json()
      setConnections(connectionsData)
      setMonitor(monitorData)
    } catch (err: any) {
      setError(err.message || 'Não foi possível carregar o status do WhatsApp')
    } finally {
      setLoading(false)
    }
  }

  const loadQueue = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/whatsapp/queue`)
      if (!response.ok) throw new Error('Falha ao carregar fila')
      const data = await response.json()
      setQueue(data)
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar fila')
    }
  }

  const pingConnection = async (connectionId: string) => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${apiBaseUrl}/api/whatsapp/connections/${connectionId}/ping`, {
        method: 'POST',
      })
      if (!response.ok) throw new Error('Falha ao verificar conexão')
      await loadStatus()
    } catch (err: any) {
      setError(err.message || 'Erro ao verificar conexão')
    } finally {
      setLoading(false)
    }
  }

  const processQueue = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${apiBaseUrl}/api/whatsapp/queue/process`, {
        method: 'POST',
      })
      if (!response.ok) throw new Error('Falha ao processar fila')
      await loadStatus()
      await loadQueue()
    } catch (err: any) {
      setError(err.message || 'Erro ao processar fila')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionTitle title="Configurações" description="Dados da clínica, plano e integrações" />

        {error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-100">Perfil da Clínica</h3>
            <div className="mt-4 grid gap-4">
              <input className="rounded-lg bg-slate-900/50 px-4 py-2 text-sm text-slate-100 border border-white/10" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="rounded-lg bg-slate-900/50 px-4 py-2 text-sm text-slate-100 border border-white/10" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input className="rounded-lg bg-slate-900/50 px-4 py-2 text-sm text-slate-100 border border-white/10" value={phone} onChange={(e) => setPhone(e.target.value)} />

              <div className="flex items-center gap-3">
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">Salvar</Button>
                <Button variant="ghost">Cancelar</Button>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
            <h3 className="text-lg font-semibold text-slate-100">WhatsApp profissional</h3>
            <div className="mt-4 space-y-4">
              <div className="rounded-lg bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Conexões ativas</p>
                <p className="mt-2 text-2xl font-semibold text-slate-100">{monitor.onlineConnections}</p>
              </div>
              <div className="rounded-lg bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Mensagens em fila</p>
                <p className="mt-2 text-2xl font-semibold text-slate-100">{monitor.queueSize}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={loadStatus} disabled={loading} variant="outline">Atualizar</Button>
                <Button onClick={processQueue} disabled={loading}>
                  Processar fila
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-100">Conexões WhatsApp</h3>
            <div className="mt-4 space-y-4">
              {connections.length === 0 ? (
                <div className="rounded-2xl bg-slate-900/50 p-6 text-slate-400">Nenhuma conexão encontrada.</div>
              ) : (
                connections.map((connection) => (
                  <div key={connection.id} className="rounded-3xl border border-white/10 bg-slate-900/60 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-100">{connection.displayName}</p>
                        <p className="text-sm text-slate-400">{connection.provider.toUpperCase()} • {connection.phoneNumber}</p>
                      </div>
                      <div className="space-y-1 text-right">
                        <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Status</span>
                        <p className={`text-sm font-semibold ${connection.status === 'online' ? 'text-emerald-300' : 'text-amber-300'}`}>
                          {connection.status}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl bg-slate-950/50 p-3">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Último contato</p>
                        <p className="mt-2 text-sm text-slate-100">{new Date(connection.lastSeen).toLocaleString('pt-BR')}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-950/50 p-3">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Mensagem automática</p>
                        <p className="mt-2 text-sm text-slate-100">{connection.autoSend ? 'Ativada' : 'Pendente'}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button size="sm" onClick={() => pingConnection(connection.id)}>
                        Verificar conexão
                      </Button>
                      <a href={connection.qrCodeData ? buildWhatsAppQrCodeUrl(connection) : '#'} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="outline">Abrir QR Code</Button>
                      </a>
                    </div>
                    <p className="mt-3 text-xs text-slate-500">{connection.statusMessage}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Fila de mensagens</h3>
            <div className="mt-4 space-y-3">
              {queue.length === 0 ? (
                <div className="rounded-2xl bg-slate-900/50 p-4 text-slate-400">Nenhuma mensagem em fila.</div>
              ) : (
                queue.slice(0, 6).map((item) => (
                  <div key={item.id} className="rounded-2xl bg-slate-900/50 p-3">
                    <p className="text-sm text-slate-100">Para: {item.to}</p>
                    <p className="text-xs text-slate-400 mt-1">Status: {item.status} • tentativas: {item.attempts}</p>
                    <p className="mt-2 text-xs text-slate-500 truncate">{item.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

function buildWhatsAppQrCodeUrl(connection: WhatsAppConnection) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(connection.qrCodeData)}`
}
