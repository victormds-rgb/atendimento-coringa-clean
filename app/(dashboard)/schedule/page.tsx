'use client'

import { motion } from 'framer-motion'
import { SectionTitle, PageTransition } from '@/components/ui/shared'
import { appointments } from '@/lib/saas-data'
import { Calendar } from 'lucide-react'

export default function SchedulePage() {
  const upcoming = appointments
    .filter(a => a.status === 'scheduled')
    .sort((a, b) => a.date.localeCompare(b.date))

  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom']

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionTitle title="Agenda" description="Próximos atendimentos e calendário rápido" />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-100">Calendário da Semana</h3>

            <div className="mt-4 grid grid-cols-7 gap-2">
              {days.map((d) => (
                <div key={d} className="space-y-2 text-center">
                  <div className="rounded-lg bg-slate-900/50 px-2 py-1 text-xs font-semibold text-slate-300">{d}</div>
                  <div className="min-h-[72px] rounded-lg border border-white/5 bg-slate-900/40 p-2 text-xs text-slate-300">
                    {upcoming
                      .filter(a => {
                        const dayIndex = new Date(a.date).getDay() === 0 ? 6 : new Date(a.date).getDay() - 1
                        return days[dayIndex] === d
                      })
                      .map((a) => (
                        <div key={a.id} className="mb-2 rounded-md bg-slate-900/60 p-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-slate-100">{a.patientName}</span>
                            <span className="text-xs text-slate-400">{a.time}</span>
                          </div>
                          <div className="mt-1 text-xs text-slate-400">{a.doctor}</div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Próximas Consultas</h3>
            <div className="mt-4 space-y-3">
              {upcoming.length === 0 ? (
                <p className="text-slate-400">Nenhuma consulta agendada</p>
              ) : (
                upcoming.slice(0, 8).map((a) => (
                  <div key={a.id} className="flex items-center justify-between rounded-lg bg-slate-900/40 p-3">
                    <div>
                      <p className="font-semibold text-slate-100">{a.patientName}</p>
                      <p className="text-xs text-slate-400">{a.date} • {a.time}</p>
                    </div>
                    <div className="text-sm text-slate-300">{a.type}</div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>

        <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
          <h3 className="text-lg font-semibold text-slate-100">Visão mensal rápida</h3>
          <p className="mt-2 text-sm text-slate-400">Visual simplificado do mês com contagem de agendamentos</p>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-slate-900/50 p-4 text-center">
              <p className="text-slate-400 text-sm">Agendamentos este mês</p>
              <p className="mt-2 text-2xl font-bold text-cyan-400">{appointments.filter(a => a.status === 'scheduled').length}</p>
            </div>
            <div className="rounded-lg bg-slate-900/50 p-4 text-center">
              <p className="text-slate-400 text-sm">Concluídos</p>
              <p className="mt-2 text-2xl font-bold text-green-400">{appointments.filter(a => a.status === 'completed').length}</p>
            </div>
            <div className="rounded-lg bg-slate-900/50 p-4 text-center">
              <p className="text-slate-400 text-sm">Cancelados</p>
              <p className="mt-2 text-2xl font-bold text-red-400">{appointments.filter(a => a.status === 'cancelled').length}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
