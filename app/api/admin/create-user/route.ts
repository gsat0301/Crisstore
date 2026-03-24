import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function POST(request: NextRequest) {
  // Verify caller is admin
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return NextResponse.json({ error: 'Sin permisos' }, { status: 403 })

  const { full_name, email, password, courseId } = await request.json()

  if (!full_name || !email || !password) {
    return NextResponse.json({ error: 'Nombre, correo y contraseña son requeridos' }, { status: 400 })
  }

  const adminSupabase = createAdminClient()

  // Create auth user
  const { data: newUser, error: createError } = await adminSupabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })

  if (createError) {
    return NextResponse.json({ error: createError.message }, { status: 400 })
  }

  // Create profile row
  const { error: profileError } = await adminSupabase.from('profiles').insert({
    id: newUser.user.id,
    full_name,
    role: 'student',
  })

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 })
  }

  // Enroll in course if provided
  if (courseId) {
    await adminSupabase.from('enrollments').insert({
      user_id: newUser.user.id,
      course_id: courseId,
    })
  }

  return NextResponse.json({ success: true, userId: newUser.user.id })
}

