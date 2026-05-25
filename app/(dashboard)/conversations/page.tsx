'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Search, Phone, Video, MoreVertical, MessageCircle, Plus } from 'lucide-react'
import { PageTransition, SectionTitle, EmptyState } from '@/components/ui/shared'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

type ChatMessage = {
  id: string
  role: 'patient' | 'agent' | 'system'
  text: string
  timestamp: string
}

type Conversation = {
  id: string
  clinicId: string
  patient: {
    name: string
    phone: string
  }
  attendant?: {
    id: string
    name: string
  }
  status: string
  lastMessage: string
  lastUpdated: string
  unread: number
  messages: ChatMessage[]
}

export default function ConversationsPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConv, setSelectedConv] = useState<string | null>(null)
  const [messageText, setMessageText] = useState('')
  const { session, isLoading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [typingText, setTypingText] = useState('')
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const streamAbort = useRef<AbortController | null>(null)

  const selectedConversation = useMemo(
    () => conversations.find((conv) => conv.id === selectedConv) || null,
    [conversations, selectedConv],
  )

  const authHeaders = useMemo((): Record<string, string> => {
    if (!session) return {}
    return { Authorization: `Bearer ${session.access_token}` }
  }, [session])

  useEffect(() => {
    if (!authLoading && session) {
      loadConversations()
    }
  }, [authLoading, session])

  const loadConversations = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations`, {
        headers: {
          ...authHeaders,
        },
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data?.error || 'Falha ao carregar conversas')
      }
      setConversations(data)
      if (!selectedConv && data.length > 0) {
        setSelectedConv(data[0].id)
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar conversas')
    } finally {
      setLoading(false)
    }
  }

  const refreshConversation = async (conversationId: string) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations/${conversationId}`, {
        headers: {
          ...authHeaders,
        },
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data?.error || 'Falha ao carregar conversa')
      }
      setConversations((current) =>
        current.map((item) => (item.id === conversationId ? data : item)),
      )
    } catch (err: any) {
      setError(err.message || 'Erro ao atualizar conversa')
    }
  }

  const createConversation = async () => {
    setIsCreating(true)
    setError('')

    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({
          patientName: 'Paciente Exemplo',
          patientPhone: '+5511999999999',
          clinicId: 'clínica-principal',
          attendantId: 'atendente-1',
          attendantName: 'Atendente Coringa',
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data?.error || 'Falha ao criar conversa')
      }
      setConversations((current) => [data, ...current])
      setSelectedConv(data.id)
    } catch (err: any) {
      setError(err.message || 'Erro ao criar conversa')
    } finally {
      setIsCreating(false)
    }
  }

  const parseSSEChunk = (chunk: string) => {
    const lines = chunk.split(/\r?\n/)
    const events: any[] = []
    for (const line of lines) {
      if (!line) continue
      if (!line.startsWith('data:')) continue
      const payload = line.replace(/^data:\s*/, '')
      if (payload === '[DONE]') {
        events.push({ type: 'done' })
        continue
      }
      try {
        events.push(JSON.parse(payload))
      } catch {
        // ignore malformed events
      }
    }
    return events
  }

  const handleSendMessage = async () => {
    if (!selectedConversation) {
      setError('Selecione uma conversa antes de enviar a mensagem.')
      return
    }

    const trimmed = messageText.trim()
    if (!trimmed) return

    setError('')
    setLoading(true)
    setIsTyping(true)
    setTypingText('')

    const patientMessage: ChatMessage = {
      id: `pending-${Date.now()}`,
      role: 'patient',
      text: trimmed,
      timestamp: new Date().toISOString(),
    }

    setConversations((current) =>
      current.map((item) =>
        item.id === selectedConversation.id
          ? {
              ...item,
              messages: [...item.messages, patientMessage],
              lastMessage: trimmed,
              lastUpdated: new Date().toISOString(),
            }
          : item,
      ),
    )

    setMessageText('')
    streamAbort.current?.abort()
    const abortController = new AbortController()
    streamAbort.current = abortController

    try {
      const response = await fetch(`${apiBaseUrl}/api/ai/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({
          conversationId: selectedConversation.id,
          text: trimmed,
          clinicId: selectedConversation.clinicId,
          patientName: selectedConversation.patient.name,
          patientPhone: selectedConversation.patient.phone,
          attendantId: selectedConversation.attendant?.id,
          attendantName: selectedConversation.attendant?.name,
        }),
        signal: abortController.signal,
      })

      if (!response.ok || !response.body) {
        const text = await response.text()
        throw new Error(text || 'Falha ao iniciar o chat IA')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fullText = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        const parts = buffer.split(/\r?\n\r?\n/)
        buffer = parts.pop() || ''

        for (const part of parts) {
          const events = parseSSEChunk(part)
          for (const event of events) {
            if (event.type === 'chunk') {
              fullText += event.delta
              setTypingText(fullText)
            }
            if (event.type === 'done') {
              setIsTyping(false)
            }
          }
        }
      }

      if (!fullText.trim()) {
        throw new Error('A IA não retornou texto.')
      }

      await refreshConversation(selectedConversation.id)
      setTypingText('')
    } catch (err: any) {
      if (err.name === 'AbortError') {
        return
      }
      setError(err.message || 'Erro ao enviar mensagem')
      setIsTyping(false)
      setTypingText('')
    } finally {
      setLoading(false)
    }
  }

  const filteredConversations = conversations.filter((conv) =>
    conv.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.patient.phone.includes(searchQuery),
  )

  const currentMessages = selectedConversation?.messages ?? []

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <SectionTitle title="Conversas" description="Atenda pacientes com chat IA em estilo WhatsApp." />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button onClick={createConversation} disabled={isCreating}>
              <Plus className="h-4 w-4 mr-2" />
              {isCreating ? 'Criando...' : 'Nova conversa'}
            </Button>
            <Button variant="outline" onClick={loadConversations}>
              Atualizar histórico
            </Button>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-100">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3 h-[calc(100vh-220px)]">
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 overflow-hidden flex flex-col"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="border-b border-white/10 p-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Buscar conversa..."
                  className="w-full rounded-lg bg-slate-900/50 pl-10 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 border border-white/10 focus:border-cyan-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-6 text-slate-400">Nenhuma conversa encontrada.</div>
              ) : (
                filteredConversations.map((conv, index) => (
                  <motion.button
                    key={conv.id}
                    onClick={() => setSelectedConv(conv.id)}
                    className={`w-full border-b border-white/5 p-4 text-left transition-all ${
                      selectedConv === conv.id
                        ? 'bg-cyan-500/20 border-l-2 border-l-cyan-500'
                        : 'hover:bg-slate-900/50'
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-100">{conv.patient.name}</p>
                        <p className="truncate text-xs text-slate-400 mt-1">{conv.lastMessage}</p>
                      </div>
                      {conv.unread > 0 && (
                        <span className="ml-2 inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-cyan-500 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-950">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      {new Date(conv.lastUpdated).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </motion.button>
                ))
              )}
            </div>
          </motion.div>

          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 overflow-hidden flex flex-col lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {selectedConversation ? (
              <>
                <div className="border-b border-white/10 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-100">{selectedConversation.patient.name}</h3>
                    <p className="text-sm text-slate-400">{selectedConversation.patient.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-slate-900/70 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-400">
                      {selectedConversation.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {currentMessages.length === 0 ? (
                    <div className="flex min-h-[320px] items-center justify-center">
                      <EmptyState
                        icon={MessageCircle}
                        title="Sem mensagens"
                        description="A conversa está pronta para receber a primeira mensagem do paciente."
                      />
                    </div>
                  ) : (
                    <AnimatePresence>
                      {currentMessages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          className={`flex ${msg.role === 'agent' ? 'justify-end' : 'justify-start'}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className={`max-w-2xl rounded-3xl px-5 py-3 text-sm leading-6 ${
                              msg.role === 'agent'
                                ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/30'
                                : 'bg-slate-900/70 text-slate-100 border border-white/10'
                            }`}
                          >
                            <p>{msg.text}</p>
                            <p className="mt-2 text-right text-[11px] uppercase tracking-[0.18em] text-slate-500">
                              {msg.role === 'agent' ? 'Atendente IA' : 'Paciente'} · {new Date(msg.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                      {isTyping && typingText && (
                        <motion.div
                          key="typing"
                          className="flex justify-start"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="max-w-2xl rounded-3xl bg-slate-900/70 px-5 py-3 text-sm leading-6 text-slate-100 border border-white/10">
                            <p>{typingText}</p>
                            <div className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-500">
                              <span>Atendente IA</span>
                              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                              <span>Digitando...</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>

                <div className="border-t border-white/10 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      type="text"
                      placeholder="Responder paciente ou digitar mensagem..."
                      className="flex-1 rounded-2xl bg-slate-900/60 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 border border-white/10 focus:border-cyan-500 focus:outline-none"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={loading}
                      className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-600 text-slate-950"
                    >
                      {loading ? 'Enviando...' : <Send className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
                <EmptyState
                  icon={MessageCircle}
                  title="Nenhuma conversa selecionada"
                  description="Crie uma nova conversa ou selecione um paciente para iniciar o atendimento."
                />
                <Button onClick={createConversation} className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                  Criar conversa de atendimento
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
