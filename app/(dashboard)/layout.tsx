'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/dashboard/sidebar'
import TopBar from '@/components/dashboard/topbar'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="grid h-screen grid-cols-[320px_1fr] lg:grid-cols-[320px_1fr]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div className="flex flex-col overflow-hidden">
        <TopBar 
          title="SaaS Clínica" 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <motion.main
          className="flex-1 overflow-auto bg-slate-950"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="p-6 lg:p-8">
            {children}
          </div>
        </motion.main>
      </div>
    </div>
  )
}
