export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          clinic_id: string | null
          role: 'admin' | 'member'
          created_at: string | null
        }
        Insert: {
          id?: string
          email: string
          full_name?: string | null
          clinic_id?: string | null
          role?: 'admin' | 'member'
          created_at?: string | null
        }
        Update: {
          email?: string
          full_name?: string | null
          clinic_id?: string | null
          role?: 'admin' | 'member'
          created_at?: string | null
        }
      }
      clinics: {
        Row: {
          id: string
          name: string
          slug: string
          owner_user_id: string
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          owner_user_id: string
          created_at?: string | null
        }
        Update: {
          name?: string
          slug?: string
          owner_user_id?: string
          created_at?: string | null
        }
      }
      patients: {
        Row: {
          id: string
          clinic_id: string
          name: string
          email: string
          phone: string
          status: 'active' | 'inactive' | 'pending'
          cpf: string
          date_of_birth: string
          created_at: string | null
        }
        Insert: {
          id?: string
          clinic_id: string
          name: string
          email: string
          phone: string
          status?: 'active' | 'inactive' | 'pending'
          cpf: string
          date_of_birth: string
          created_at?: string | null
        }
        Update: {
          clinic_id?: string
          name?: string
          email?: string
          phone?: string
          status?: 'active' | 'inactive' | 'pending'
          cpf?: string
          date_of_birth?: string
          created_at?: string | null
        }
      }
      conversations: {
        Row: {
          id: string
          clinic_id: string
          title: string
          status: 'open' | 'closed' | 'pending'
          updated_at: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          clinic_id: string
          title: string
          status?: 'open' | 'closed' | 'pending'
          updated_at?: string | null
          created_at?: string | null
        }
        Update: {
          clinic_id?: string
          title?: string
          status?: 'open' | 'closed' | 'pending'
          updated_at?: string | null
          created_at?: string | null
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender: 'user' | 'assistant' | 'patient'
          content: string
          created_at: string | null
        }
        Insert: {
          id?: string
          conversation_id: string
          sender: 'user' | 'assistant' | 'patient'
          content: string
          created_at?: string | null
        }
        Update: {
          conversation_id?: string
          sender?: 'user' | 'assistant' | 'patient'
          content?: string
          created_at?: string | null
        }
      }
      appointments: {
        Row: {
          id: string
          clinic_id: string
          patient_name: string
          date: string
          time: string
          status: 'scheduled' | 'completed' | 'canceled'
          created_at: string | null
        }
        Insert: {
          id?: string
          clinic_id: string
          patient_name: string
          date: string
          time: string
          status?: 'scheduled' | 'completed' | 'canceled'
          created_at?: string | null
        }
        Update: {
          clinic_id?: string
          patient_name?: string
          date?: string
          time?: string
          status?: 'scheduled' | 'completed' | 'canceled'
          created_at?: string | null
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
