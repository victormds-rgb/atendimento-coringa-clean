'use client'

import { motion } from 'framer-motion'
import { SectionTitle, PageTransition } from '@/components/ui/shared'
import { aiMetrics, dashboardStats } from '@/lib/saas-data'

export default function AIMetricsPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionTitle title="IA" description="Métricas de uso, custo e desempenho" />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-100">Tokens usados (semana)</h3>
            <div className="mt-4 flex items-end gap-3 h-40">
              {aiMetrics.map((m) => (
                <div key={m.date} className="flex-1 text-center">
                  <div className="mx-auto mb-2 h-full flex items-end justify-center">
                    <div className="w-9 rounded-t-md bg-cyan-500" style={{ height: `${Math.min(100, Math.round(m.tokensUsed / 100))}%` }} />
                  </div>
                  <div className="text-xs text-slate-400">{m.date}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="rounded-lg bg-slate-900/50 p-4 text-center">
                <p className="text-sm text-slate-400">Tokens semana</p>
                <p className="mt-2 text-xl font-bold text-cyan-400">{dashboardStats.ai.tokensUsed}</p>
              </div>
              <div className="rounded-lg bg-slate-900/50 p-4 text-center">
                <p className="text-sm text-slate-400">Custo estimado</p>
                <p className="mt-2 text-xl font-bold text-green-400">{dashboardStats.ai.costThisMonth}</p>
              </div>
              <div className="rounded-lg bg-slate-900/50 p-4 text-center">
                <p className="text-sm text-slate-400">Eficiência IA</p>
                <p className="mt-2 text-xl font-bold text-purple-400">{dashboardStats.ai.efficiency}%</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
            <h3 className="text-lg font-semibold text-slate-100">Custo por token</h3>
            <p className="mt-2 text-sm text-slate-400">Estimativa mensal baseada no uso atual</p>

            <div className="mt-4 space-y-4">
              <div className="rounded-lg bg-slate-900/50 p-4">
                <p className="text-xs text-slate-400">Custo atual</p>
                <p className="mt-2 text-2xl font-bold text-green-400">{dashboardStats.ai.costThisMonth}</p>
              </div>

              <div className="rounded-lg bg-slate-900/50 p-4">
                <p className="text-xs text-slate-400">Eficiência média</p>
                <p className="mt-2 text-2xl font-bold text-cyan-400">{dashboardStats.ai.efficiency}%</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6">
          <h3 className="text-lg font-semibold text-slate-100">Detalhes de uso</h3>
          <p className="mt-2 text-sm text-slate-400">Tendências e recomendações para otimizar custos</p>

          <div className="mt-4 space-y-3">
            <div className="rounded-lg bg-slate-900/50 p-4">
              <p className="font-medium text-slate-100">Recomendação</p>
              <p className="text-sm text-slate-400 mt-2">Usar modelos de menor custo para triagem inicial e reservar modelos maiores para casos críticos.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  )
}
