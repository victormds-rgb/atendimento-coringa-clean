import { type LucideIcon, Activity, BarChart3, CalendarDays, CheckCircle2, LayoutDashboard, LifeBuoy, MessageSquare, Sparkles, TrendingUp, Users, Zap } from 'lucide-react'

export const sidebarItems: Array<{ label: string; icon: LucideIcon; active?: boolean }> = [
  { label: 'Painel', icon: LayoutDashboard, active: true },
  { label: 'Conversas', icon: MessageSquare },
  { label: 'Pacientes', icon: Users },
  { label: 'Agendamentos', icon: CalendarDays },
  { label: 'Suporte', icon: LifeBuoy },
]

export const sidebarStatus = [
  { label: 'Disponível', value: '24/7' },
  { label: 'Taxa de cobertura', value: '98%' },
  { label: 'Latência média', value: '240ms' },
]

export const topbarStats = [
  { label: 'Atendimentos ativos', value: '24' },
  { label: 'Conversas IA', value: '8.4k' },
  { label: 'NPS de suporte', value: '95%' },
]

export const quickMetrics = [
  { label: 'Triagem IA', value: '96%', description: 'Precisão de classificação de casos' },
  { label: 'Respostas em 1h', value: '92%', description: 'Atendimentos entregues dentro do SLA' },
  { label: 'Captação nova', value: '1.8k', description: 'Consultas e triagens convertidas' },
]

export const aiHighlights = [
  { label: 'Tempo de resposta', value: '13s', description: 'Média por atendimento', icon: CheckCircle2 },
  { label: 'Satisfação', value: '4.9/5', description: 'Feedback positivo', icon: Sparkles },
  { label: 'Eficácia', value: '89%', description: 'Casos resolvidos sem intervenção manual', icon: TrendingUp },
]

export const conversationThreads = [
  {
    name: 'Maria Santos',
    topic: 'Agendamento de consultas',
    message: 'Estou com dúvida sobre a disponibilidade de cardiologia na próxima semana.',
    status: 'Aguardando',
    time: '2m atrás',
    assignee: 'Rita (IA)',
  },
  {
    name: 'Lucas Almeida',
    topic: 'Pré-atendimento',
    message: 'Tenho sintomas de dor de cabeça e febre leve.',
    status: 'Em análise',
    time: '9m atrás',
    assignee: 'Equipe médica',
  },
  {
    name: 'Clara Nunes',
    topic: 'Atualização de rotina',
    message: 'Preciso confirmar exames e acompanhamento do especialista.',
    status: 'Concluído',
    time: '25m atrás',
    assignee: 'Helena',
  },
]

export const performanceStats = [
  { label: 'Taxa de conversão', value: '78%', delta: '+6%', progress: '78%' },
  { label: 'Fluxo de prioridades', value: '4.1/5', delta: '+12%', progress: '62%' },
  { label: 'Aderência de protocolo', value: '98%', delta: '+3%', progress: '98%' },
]

export const staffStatus = [
  { name: 'Dr. Rafael', role: 'Cardiologia', online: true },
  { name: 'Ana Paula', role: 'Triagem IA', online: true },
  { name: 'Eduardo', role: 'Atendimento', online: false },
]

export const appointmentRows = [
  { name: 'Beatriz C.', clinic: 'Coringa Saúde', department: 'Dermatologia', time: '10:00', status: 'Confirmado' },
  { name: 'Daniel S.', clinic: 'Vida AI', department: 'Neurologia', time: '10:30', status: 'Aguardando' },
  { name: 'Larissa M.', clinic: 'Coringa Saúde', department: 'Clínica Geral', time: '11:00', status: 'Cancelado' },
  { name: 'Paulo R.', clinic: 'NovaCare', department: 'Pediatria', time: '11:45', status: 'Confirmado' },
]
