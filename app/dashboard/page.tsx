export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Get enrolled courses
  const { data: enrollments } = await supabase
    .from('enrollments')
    .select('course_id, courses(id, title, description)')
    .eq('user_id', user.id)

  const courses = enrollments?.map((e: any) => e.courses).filter(Boolean) ?? []

  // Get profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single()

  return (
    <>
      <Navbar />
      <div style={{
        minHeight: '100vh',
        background: 'var(--color-cream)',
        paddingTop: '5rem',
      }}>
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
          {/* Header */}
          <div style={{ marginBottom: '3rem' }}>
            <span className="badge badge-rose" style={{ marginBottom: '0.75rem' }}>Área Privada</span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--color-rose-950)', marginBottom: '0.5rem' }}>
              Bienvenida, {profile?.full_name ?? user.email?.split('@')[0]} 🌸
            </h1>
            <p style={{ color: '#6b7280' }}>Aquí encontrarás todos los cursos a los que tienes acceso.</p>
          </div>

          {/* Course list */}
          {courses.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              background: 'white',
              borderRadius: '1.5rem',
              border: '1px solid rgba(212,168,83,0.2)',
              boxShadow: 'var(--shadow-soft)',
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-rose-800)', marginBottom: '0.75rem' }}>
                Aún no tienes cursos asignados
              </h2>
              <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
                Contacta a Crisstore para que activen tu acceso al curso.
              </p>
              <Link href="/#contacto" className="btn-primary">Contactar →</Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
              {courses.map((course: any) => (
                <Link
                  key={course.id}
                  href={`/dashboard/course/${course.id}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className="card" style={{ cursor: 'pointer' }}>
                    {/* Course cover placeholder */}
                    <div style={{
                      aspectRatio: '16/9',
                      background: 'linear-gradient(135deg, var(--color-rose-800), var(--color-rose-600))',
                      borderRadius: '0.75rem',
                      marginBottom: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '3rem',
                    }}>
                      🌸
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-rose-800)', marginBottom: '0.5rem' }}>
                      {course.title}
                    </h3>
                    <p style={{ color: '#6b7280', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                      {course.description}
                    </p>
                    <span className="btn-primary" style={{ display: 'inline-flex', justifyContent: 'center', width: '100%' }}>
                      Continuar curso →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

