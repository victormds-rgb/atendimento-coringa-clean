// Tipos
export interface Patient {
  id: string
  name: string
  email: string
  phone: string
  status: 'active' | 'inactive' | 'pending'
  lastVisit?: string
  nextAppointment?: string
  cpf: string
  dateOfBirth: string
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  type: 'consultation' | 'followup' | 'procedure'
  status: 'scheduled' | 'completed' | 'cancelled'
  doctor: string
}

export interface Conversation {
  id: string
  patientId: string
  patientName: string
  lastMessage: string
  timestamp: string
  unread: boolean
  avatar?: string
  status: 'online' | 'offline' | 'away'
}

export interface Message {
  id: string
  conversationId: string
  sender: 'patient' | 'clinic' | 'ai'
  content: string
  timestamp: string
  read: boolean
}

export interface AIMetric {
  date: string
  tokensUsed: number
  costPercentage: number
  efficiency: number
}

// Pacientes
export const patients: Patient[] = [
  {
    id: 'p-1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 98765-4321',
    status: 'active',
    lastVisit: '2026-05-15',
    nextAppointment: '2026-05-22',
    cpf: '123.456.789-00',
    dateOfBirth: '1990-03-15',
  },
  {
    id: 'p-2',
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    phone: '(11) 91234-5678',
    status: 'active',
    lastVisit: '2026-05-10',
    nextAppointment: '2026-05-28',
    cpf: '987.654.321-00',
    dateOfBirth: '1985-07-22',
  },
  {
    id: 'p-3',
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@email.com',
    phone: '(11) 99876-5432',
    status: 'pending',
    cpf: '456.789.123-00',
    dateOfBirth: '1992-11-08',
  },
  {
    id: 'p-4',
    name: 'Ana Costa',
    email: 'ana.costa@email.com',
    phone: '(11) 95432-1098',
    status: 'active',
    lastVisit: '2026-05-18',
    nextAppointment: '2026-05-25',
    cpf: '789.123.456-00',
    dateOfBirth: '1988-05-30',
  },
  {
    id: 'p-5',
    name: 'Pedro Ferreira',
    email: 'pedro.ferreira@email.com',
    phone: '(11) 97654-3210',
    status: 'inactive',
    lastVisit: '2026-04-01',
    cpf: '321.654.987-00',
    dateOfBirth: '1995-09-12',
  },
]

// Agendamentos
export const appointments: Appointment[] = [
  {
    id: 'a-1',
    patientId: 'p-1',
    patientName: 'João Silva',
    date: '2026-05-22',
    time: '14:00',
    type: 'consultation',
    status: 'scheduled',
    doctor: 'Dr. Roberto',
  },
  {
    id: 'a-2',
    patientId: 'p-2',
    patientName: 'Maria Santos',
    date: '2026-05-28',
    time: '10:30',
    type: 'followup',
    status: 'scheduled',
    doctor: 'Dra. Fernanda',
  },
  {
    id: 'a-3',
    patientId: 'p-4',
    patientName: 'Ana Costa',
    date: '2026-05-25',
    time: '15:30',
    type: 'procedure',
    status: 'scheduled',
    doctor: 'Dr. Roberto',
  },
  {
    id: 'a-4',
    patientId: 'p-1',
    patientName: 'João Silva',
    date: '2026-05-15',
    time: '13:00',
    type: 'consultation',
    status: 'completed',
    doctor: 'Dra. Fernanda',
  },
  {
    id: 'a-5',
    patientId: 'p-5',
    patientName: 'Pedro Ferreira',
    date: '2026-05-20',
    time: '09:00',
    type: 'consultation',
    status: 'cancelled',
    doctor: 'Dr. Roberto',
  },
]

// Conversas
export const conversations: Conversation[] = [
  {
    id: 'c-1',
    patientId: 'p-1',
    patientName: 'João Silva',
    lastMessage: 'Obrigado pela consulta! Vou seguir as recomendações.',
    timestamp: '2026-05-20T14:32:00',
    unread: false,
    status: 'online',
  },
  {
    id: 'c-2',
    patientId: 'p-2',
    patientName: 'Maria Santos',
    lastMessage: 'Qual é o horário da próxima consulta?',
    timestamp: '2026-05-20T13:15:00',
    unread: true,
    status: 'online',
  },
  {
    id: 'c-3',
    patientId: 'p-4',
    patientName: 'Ana Costa',
    lastMessage: 'Agendei o procedimento para próxima semana',
    timestamp: '2026-05-20T11:45:00',
    unread: false,
    status: 'offline',
  },
  {
    id: 'c-4',
    patientId: 'p-3',
    patientName: 'Carlos Oliveira',
    lastMessage: 'Poderia enviar os resultados dos exames?',
    timestamp: '2026-05-19T16:20:00',
    unread: true,
    status: 'away',
  },
  {
    id: 'c-5',
    patientId: 'p-5',
    patientName: 'Pedro Ferreira',
    lastMessage: 'Sem mensagens recentes',
    timestamp: '2026-05-18T10:00:00',
    unread: false,
    status: 'offline',
  },
]

// Mensagens (para conversa aberta)
export const messages: { [key: string]: Message[] } = {
  'c-1': [
    {
      id: 'm-1',
      conversationId: 'c-1',
      sender: 'patient',
      content: 'Olá, como vai?',
      timestamp: '2026-05-20T13:00:00',
      read: true,
    },
    {
      id: 'm-2',
      conversationId: 'c-1',
      sender: 'clinic',
      content: 'Oi João! Tudo bem? Como você está se sentindo?',
      timestamp: '2026-05-20T13:05:00',
      read: true,
    },
    {
      id: 'm-3',
      conversationId: 'c-1',
      sender: 'patient',
      content: 'Melhor! Fiz os exercícios recomendados.',
      timestamp: '2026-05-20T13:10:00',
      read: true,
    },
    {
      id: 'm-4',
      conversationId: 'c-1',
      sender: 'clinic',
      content: 'Excelente! Continue assim. Marque uma consulta de acompanhamento para daqui a 2 semanas.',
      timestamp: '2026-05-20T13:15:00',
      read: true,
    },
    {
      id: 'm-5',
      conversationId: 'c-1',
      sender: 'patient',
      content: 'Obrigado pela consulta! Vou seguir as recomendações.',
      timestamp: '2026-05-20T14:32:00',
      read: true,
    },
  ],
  'c-2': [
    {
      id: 'm-6',
      conversationId: 'c-2',
      sender: 'patient',
      content: 'Qual é o horário da próxima consulta?',
      timestamp: '2026-05-20T13:15:00',
      read: false,
    },
  ],
}

// Métricas de IA
export const aiMetrics: AIMetric[] = [
  { date: 'Seg', tokensUsed: 2400, costPercentage: 24, efficiency: 85 },
  { date: 'Ter', tokensUsed: 1398, costPercentage: 22, efficiency: 92 },
  { date: 'Qua', tokensUsed: 9800, costPercentage: 29, efficiency: 78 },
  { date: 'Qui', tokensUsed: 3908, costPercentage: 20, efficiency: 88 },
  { date: 'Sex', tokensUsed: 4800, costPercentage: 27, efficiency: 81 },
  { date: 'Sab', tokensUsed: 3800, costPercentage: 18, efficiency: 94 },
  { date: 'Dom', tokensUsed: 4300, costPercentage: 25, efficiency: 86 },
]

// Dashboard stats
export const dashboardStats = {
  patients: {
    total: 145,
    active: 128,
    newThisMonth: 12,
  },
  appointments: {
    scheduled: 8,
    completed: 342,
    cancelled: 5,
  },
  conversations: {
    active: 23,
    unread: 5,
    avgResponse: 2.3,
  },
  ai: {
    efficiency: 87.5,
    tokensUsed: 34500,
    costThisMonth: '$342.50',
  },
  clinic: {
    uptime: 99.98,
    responseTime: 240,
    coverage: 98,
  },
}

// Atividade recente
export const recentActivity = [
  { id: 1, type: 'appointment', patient: 'João Silva', action: 'Consulta realizada', time: '14:30' },
  { id: 2, type: 'patient', patient: 'Maria Santos', action: 'Novo agendamento', time: '13:45' },
  { id: 3, type: 'message', patient: 'Ana Costa', action: 'Mensagem recebida', time: '11:20' },
  { id: 4, type: 'patient', patient: 'Carlos Oliveira', action: 'Paciente adicionado', time: '09:15' },
  { id: 5, type: 'appointment', patient: 'Pedro Ferreira', action: 'Consulta cancelada', time: '08:45' },
]

// Configurações da clínica
export const clinicSettings = {
  name: 'Coringa Clínica',
  email: 'contato@coringa.com',
  phone: '(11) 3000-0000',
  address: 'São Paulo, SP',
  plan: 'Enterprise',
  planFeatures: ['IA Ilimitada', 'Suporte 24/7', 'Integrações Premium'],
  doctors: [
    { id: 'd-1', name: 'Dr. Roberto Silva', specialty: 'Clínico Geral' },
    { id: 'd-2', name: 'Dra. Fernanda Costa', specialty: 'Cardiologia' },
  ],
  integrations: [
    { id: 'int-1', name: 'Google Calendar', status: 'active' },
    { id: 'int-2', name: 'Whatsapp Business', status: 'inactive' },
    { id: 'int-3', name: 'Stripe', status: 'active' },
  ],
}
