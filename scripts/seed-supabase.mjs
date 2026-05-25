import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('Defina SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no ambiente antes de executar o seed.')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
})

async function upsertClinic(ownerUserId) {
  const slug = 'coringa-test'
  const { data, error } = await supabase
    .from('clinics')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()

  if (error) {
    throw new Error(`Falha ao consultar clínica: ${error.message}`)
  }

  if (data) {
    return data
  }

  const insert = await supabase
    .from('clinics')
    .insert({
      name: 'Coringa Clínica Teste',
      slug,
      owner_user_id: ownerUserId,
    })
    .select()
    .maybeSingle()

  if (insert.error) {
    throw new Error(`Falha ao criar clínica: ${insert.error.message}`)
  }

  return insert.data
}

async function ensureUser(email, password, fullName, role, clinicId = null) {
  const { data: usersData, error: listError } = await supabase.auth.admin.listUsers({ email })
  if (listError) {
    throw new Error(`Falha ao listar usuário ${email}: ${listError.message}`)
  }

  const existingUser = usersData?.users?.[0]
  if (existingUser) {
    const { data: existingRow, error: rowError } = await supabase
      .from('users')
      .select('*')
      .eq('id', existingUser.id)
      .maybeSingle()

    if (rowError) {
      throw new Error(`Falha ao consultar metadados do usuário: ${rowError.message}`)
    }

    if (!existingRow) {
      const { error: insertError } = await supabase.from('users').insert({
        id: existingUser.id,
        email: existingUser.email,
        full_name: fullName,
        clinic_id: clinicId,
        role,
      })
      if (insertError) {
        throw new Error(`Falha ao criar metadados do usuário: ${insertError.message}`)
      }
    }

    if (clinicId && !existingRow?.clinic_id) {
      const { error: updateError } = await supabase.from('users').update({ clinic_id: clinicId }).eq('id', existingUser.id)
      if (updateError) {
        throw new Error(`Falha ao atualizar clinic_id do usuário: ${updateError.message}`)
      }
    }

    return existingUser
  }

  const { data, error: createError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
      clinic_id: clinicId,
      role,
    },
  })

  if (createError) {
    throw new Error(`Falha ao criar usuário ${email}: ${createError.message}`)
  }

  const user = data.user
  if (!user) {
    throw new Error(`Usuário criado sem ID para o e-mail ${email}`)
  }

  const { error: insertError } = await supabase.from('users').insert({
    id: user.id,
    email: user.email,
    full_name: fullName,
    clinic_id: clinicId,
    role,
  })

  if (insertError) {
    throw new Error(`Falha ao criar metadados do usuário: ${insertError.message}`)
  }

  return user
}

async function seedData(clinic) {
  const clinicId = clinic.id

  const patients = [
    {
      id: 'patient-1',
      clinic_id: clinicId,
      name: 'João Silva',
      email: 'joao.silva@coringa.test',
      phone: '+5511998765432',
      status: 'active',
      cpf: '123.456.789-00',
      date_of_birth: '1990-03-15',
    },
    {
      id: 'patient-2',
      clinic_id: clinicId,
      name: 'Maria Santos',
      email: 'maria.santos@coringa.test',
      phone: '+5511912345678',
      status: 'active',
      cpf: '987.654.321-00',
      date_of_birth: '1985-07-22',
    },
    {
      id: 'patient-3',
      clinic_id: clinicId,
      name: 'Ana Costa',
      email: 'ana.costa@coringa.test',
      phone: '+5511954321098',
      status: 'pending',
      cpf: '789.123.456-00',
      date_of_birth: '1988-05-30',
    },
  ]

  const { error: patientError } = await supabase.from('patients').upsert(patients)
  if (patientError) {
    throw new Error(`Falha ao inserir pacientes: ${patientError.message}`)
  }

  const conversationRows = [
    {
      id: 'conversation-1',
      clinic_id: clinicId,
      title: 'Consulta de João Silva',
      status: 'open',
    },
  ]

  const { data: [conversation] } = await supabase
    .from('conversations')
    .upsert(conversationRows)
    .select('*')
    .limit(1)

  if (!conversation) {
    throw new Error('Falha ao criar conversa de exemplo')
  }

  const messageRows = [
    {
      id: 'message-1',
      conversation_id: conversation.id,
      sender: 'patient',
      content: 'Olá, preciso agendar uma consulta de retorno.',
    },
    {
      id: 'message-2',
      conversation_id: conversation.id,
      sender: 'assistant',
      content: 'Claro, qual é o melhor dia para você? Podemos agendar para a semana que vem.',
    },
  ]

  const { error: messagesError } = await supabase.from('messages').upsert(messageRows)
  if (messagesError) {
    throw new Error(`Falha ao inserir mensagens: ${messagesError.message}`)
  }

  const appointmentRows = [
    {
      id: 'appointment-1',
      clinic_id: clinicId,
      patient_name: 'João Silva',
      date: '2026-05-22',
      time: '14:00',
      status: 'scheduled',
    },
    {
      id: 'appointment-2',
      clinic_id: clinicId,
      patient_name: 'Maria Santos',
      date: '2026-05-28',
      time: '10:30',
      status: 'scheduled',
    },
  ]

  const { error: appointmentError } = await supabase.from('appointments').upsert(appointmentRows)
  if (appointmentError) {
    throw new Error(`Falha ao inserir agendamentos: ${appointmentError.message}`)
  }
}

async function main() {
  try {
    console.log('Iniciando seed Supabase...')
    const adminUser = await ensureUser('admin@coringa.test', 'Test1234!', 'Admin Coringa', 'admin')
    const clinic = await upsertClinic(adminUser.id)
    console.log('Clínica pronta:', clinic.slug)

    const { error: updateError } = await supabase.from('users').update({ clinic_id: clinic.id }).eq('id', adminUser.id)
    if (updateError) {
      throw new Error(`Falha ao atualizar clinic_id do admin: ${updateError.message}`)
    }

    const memberUser = await ensureUser('member@coringa.test', 'Test1234!', 'Membro Coringa', 'member', clinic.id)

    console.log('Usuários criados/atualizados:', adminUser.email, memberUser.email)
    await seedData(clinic)
    console.log('Dados de pacientes, conversas e agendamentos criados com sucesso.')
    console.log('Login de teste: admin@coringa.test / Test1234!')
  } catch (error) {
    console.error('Erro no seed Supabase:', error)
    process.exit(1)
  }
}

main()
