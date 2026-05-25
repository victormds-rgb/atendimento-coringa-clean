'use client'

import { motion } from 'framer-motion'
import { Users, Calendar, MessageCircle, Zap, CheckCircle2 } from 'lucide-react'
import { PageTransition, SectionTitle, StatCard } from '@/components/ui/shared'
import { Button } from '@/components/ui/button'
import { dashboardStats, recentActivity } from '@/lib/saas-data'

export default function DashboardPage() {
  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header */}
        <SectionTitle
          title="Dashboard"
          description="Acompanhe métricas em tempo real e gerencie sua clínica"
        />

        {/* Stats Grid */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <StatCard
            label="Pacientes Ativos"
            value={dashboardStats.patients.active}
            change={{ value: 8, type: 'up' }}
            icon={Users}
            color="cyan"
          />
          <StatCard
            label="Agendamentos"
            value={dashboardStats.appointments.scheduled}
            change={{ value: 12, type: 'up' }}
            icon={Calendar}
            color="green"
          />
          <StatCard
            label="Conversas IA"
            value={dashboardStats.conversations.active}
            change={{ value: 5, type: 'down' }}
            icon={MessageCircle}
            color="purple"
          />
          <StatCard
            label="Eficiência IA"
            value={`${dashboardStats.ai.efficiency}%`}
            change={{ value: 3, type: 'up' }}
            icon={Zap}
            color="orange"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Activity */}
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-100">Atividade Recente</h3>
            <div className="space-y-3">
              {recentActivity.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-900/50 p-4 hover:border-white/10 hover:bg-slate-900/70"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex-1">
                    <p className="font-medium text-slate-100">{item.patient}</p>
                    <p className="text-sm text-slate-400">{item.action}</p>
                  </div>
                  <span className="text-xs font-semibold text-cyan-400">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-100">Resumo</h3>
            <div className="space-y-4">
              <div className="rounded-lg border border-white/5 bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Total de Pacientes</p>
                <p className="mt-2 text-2xl font-bold text-cyan-400">{dashboardStats.patients.total}</p>
              </div>
              <div className="rounded-lg border border-white/5 bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Atendimentos Mês</p>
                <p className="mt-2 text-2xl font-bold text-green-400">{dashboardStats.appointments.completed}</p>
              </div>
              <div className="rounded-lg border border-white/5 bg-slate-900/50 p-4">
                <p className="text-sm text-slate-400">Uptime Plataforma</p>
                <p className="mt-2 text-2xl font-bold text-purple-400">{dashboardStats.clinic.uptime}%</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Appointments Preview */}
        <motion.div
          className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-100">Próximas Consultas</h3>
            <Button variant="ghost" size="sm">Ver todas</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardStats.appointments.scheduled > 0 && (
              <motion.div
                className="rounded-xl border border-green-500/20 bg-green-500/10 p-4"
                whileHover={{ y: -2 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-green-400">Próxima</span>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </div>
                <p className="font-semibold text-slate-100">João Silva</p>
                <p className="text-xs text-slate-400 mt-2">22 de maio • 14:00</p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
