export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import AdminUsersClient from './AdminUsersClient'

export default async function AdminUsersPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  // Fetch all users and courses using admin client
  const adminSupabase = createAdminClient()

  const [{ data: profiles }, { data: courses }] = await Promise.all([
    adminSupabase
      .from('profiles')
      .select('id, full_name, role, created_at')
      .order('created_at', { ascending: false }),
    adminSupabase.from('courses').select('id, title'),
  ])

  const { data: enrollments } = await adminSupabase
    .from('enrollments')
    .select('user_id, course_id')

  return <AdminUsersClient profiles={profiles ?? []} courses={courses ?? []} enrollments={enrollments ?? []} />
}

