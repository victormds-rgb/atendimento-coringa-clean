'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, MoreVertical, Phone, Mail, Calendar, Filter, Users as UsersIcon } from 'lucide-react'
import { PageTransition, SectionTitle, StatCard } from '@/components/ui/shared'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/context/auth-context'
import type { Database } from '@/lib/database.types'
import { patients as staticPatients } from '@/lib/saas-data'

export default function PatientsPage() {
  const { supabase, isLoading: authLoading } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all')
  const [dbPatients, setDbPatients] = useState<typeof staticPatients>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPatients = async () => {
      if (!supabase || authLoading) return
      setLoading(true)
      setError('')

      type PatientRow = Database['public']['Tables']['patients']['Row']
    const { data, error: fetchError } = await supabase
        .from('patients')
        .select('*')
        .order('name', { ascending: true }) as {
          data: PatientRow[] | null
          error: { message: string } | null
        }

      setLoading(false)

      if (fetchError) {
        setError('Não foi possível carregar pacientes do banco. Usando dados de exemplo.')
        console.warn('Supabase patients load error:', fetchError)
        return
      }

      if (data?.length) {
        setDbPatients(
          data.map((item) => ({
            id: item.id,
            name: item.name,
            email: item.email,
            phone: item.phone,
            status: item.status,
            cpf: item.cpf,
            lastVisit: item.created_at ? new Date(item.created_at).toISOString().slice(0, 10) : undefined,
            nextAppointment: undefined,
            dateOfBirth: item.date_of_birth,
          })),
        )
      }
    }

    fetchPatients()
  }, [supabase, authLoading])

  const patientsList = dbPatients.length ? dbPatients : staticPatients

  const filteredPatients = useMemo(() => {
    return patientsList.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.phone.includes(searchQuery)
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [searchQuery, statusFilter])

  const statusConfig = {
    active: { color: 'bg-green-500/20 text-green-400', label: 'Ativo' },
    inactive: { color: 'bg-slate-500/20 text-slate-400', label: 'Inativo' },
    pending: { color: 'bg-yellow-500/20 text-yellow-400', label: 'Pendente' },
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <SectionTitle
            title="Pacientes"
            description="Gerencie todos os pacientes da clínica"
          />
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
            <Plus className="h-4 w-4 mr-2" />
            Novo Paciente
          </Button>
        </div>

        {error && (
          <motion.div className="rounded-[2rem] border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-100" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {error}
          </motion.div>
        )}

        {/* Stats */}
        <motion.div
          className="grid gap-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <StatCard label="Total de Pacientes" value={patientsList.length} color="cyan" icon={UsersIcon} />
          <StatCard
            label="Pacientes Ativos"
            value={patientsList.filter(p => p.status === 'active').length}
            color="green"
          />
          <StatCard
            label="Novos Este Mês"
            value="12"
            change={{ value: 5, type: 'up' }}
            color="purple"
          />
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Buscar por nome, email ou telefone..."
                className="w-full rounded-lg bg-slate-900/50 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 border border-white/10 focus:border-cyan-500 focus:outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="w-full rounded-lg bg-slate-900/50 pl-10 pr-4 py-2.5 text-sm text-slate-100 border border-white/10 focus:border-cyan-500 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="all">Todos os Status</option>
                <option value="active">Ativos</option>
                <option value="inactive">Inativos</option>
                <option value="pending">Pendentes</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Patients Table */}
        <motion.div
          className="rounded-[2rem] border border-white/10 bg-slate-950/85 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-slate-900/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Paciente</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Contato</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Última Visita</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Próxima Consulta</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, index) => (
                  <motion.tr
                    key={patient.id}
                    className="border-b border-white/5 hover:bg-slate-900/50 transition-colors"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-100">{patient.name}</p>
                      <p className="text-xs text-slate-500">ID: {patient.cpf}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">
                      <div className="flex flex-col gap-1">
                        <a href={`mailto:${patient.email}`} className="flex items-center gap-2 hover:text-cyan-400">
                          <Mail className="h-3 w-3" />
                          {patient.email}
                        </a>
                        <a href={`tel:${patient.phone}`} className="flex items-center gap-2 hover:text-cyan-400">
                          <Phone className="h-3 w-3" />
                          {patient.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={statusConfig[patient.status].color}>
                        {statusConfig[patient.status].label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">
                      {patient.lastVisit ? (
                        new Date(patient.lastVisit).toLocaleDateString('pt-BR')
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">
                      {patient.nextAppointment ? (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3 text-cyan-400" />
                          {new Date(patient.nextAppointment).toLocaleDateString('pt-BR')}
                        </div>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {loading && (
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-slate-300">Carregando pacientes do Supabase...</p>
          </motion.div>
        )}

        {!loading && filteredPatients.length === 0 && (
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-slate-400">Nenhum paciente encontrado</p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  )
}
