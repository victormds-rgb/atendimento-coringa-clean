'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Database } from '@/lib/database.types'
import type { Session, SupabaseClient, User } from '@supabase/supabase-js'

export type AuthContextValue = {
  user: User | null
  session: Session | null
  isLoading: boolean
  signOut: () => Promise<void>
  supabase: SupabaseClient<Database>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ supabase, children }: { supabase: SupabaseClient<Database>; children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const initializeSession = async () => {
      try {
        const {
          data: { session: currentSession },
        } = await supabase.auth.getSession()

        if (!mounted) return
        setSession(currentSession)
        setUser(currentSession?.user ?? null)
      } catch (error) {
        console.error('Falha ao inicializar sessão Supabase:', error)
        if (!mounted) return
        setSession(null)
        setUser(null)
      } finally {
        if (!mounted) return
        setIsLoading(false)
      }
    }

    initializeSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (!mounted) return
      setSession(currentSession)
      setUser(currentSession?.user ?? null)
      setIsLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [supabase])

  const value = useMemo(
    () => ({
      user,
      session,
      isLoading,
      signOut: async () => {
        const { error } = await supabase.auth.signOut()
        if (error) {
          console.error('Falha ao encerrar sessão:', error)
          throw error
        }
      },
      supabase,
    }),
    [user, session, isLoading, supabase],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
