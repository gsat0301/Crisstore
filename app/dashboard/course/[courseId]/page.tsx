import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

interface Props {
  params: Promise<{ courseId: string }>
}

export default async function CoursePage({ params }: Props) {
  const { courseId } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Verify enrollment
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('course_id')
    .eq('user_id', user.id)
    .eq('course_id', courseId)
    .single()

  if (!enrollment) redirect('/dashboard')

  const { data: course } = await supabase
    .from('courses')
    .select('id, title, description')
    .eq('id', courseId)
    .single()

  const { data: lessons } = await supabase
    .from('lessons')
    .select('id, title, content_type, order, is_published')
    .eq('course_id', courseId)
    .eq('is_published', true)
    .order('order')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingTop: '5rem' }}>
      <div className="container" style={{ padding: '3rem 1.5rem' }}>
        <Link href="/dashboard" style={{ color: 'var(--color-emerald-700)', textDecoration: 'none', fontSize: '0.875rem', marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          ← Mis cursos
        </Link>

        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--color-emerald-950)', marginTop: '1rem', marginBottom: '0.5rem' }}>
          {course?.title}
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '2.5rem' }}>{course?.description}</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.75rem', maxWidth: '680px' }}>
          {lessons?.map((lesson: any, i: number) => (
            <Link
              key={lesson.id}
              href={`/dashboard/course/${courseId}/lesson/${lesson.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.25rem 1.5rem',
                background: 'white',
                borderRadius: '1rem',
                border: '1px solid rgba(6,78,59,0.1)',
                boxShadow: 'var(--shadow-soft)',
                transition: 'box-shadow 0.2s, transform 0.2s',
                cursor: 'pointer',
              }}>
                <div style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-emerald-900), var(--color-emerald-700))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  flexShrink: 0,
                }}>
                  {i + 1}
                </div>

                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, color: 'var(--color-emerald-950)', marginBottom: '0.2rem' }}>
                    {lesson.title}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
                    {lesson.content_type === 'video' ? '🎬 Video' : lesson.content_type === 'file' ? '📄 Descargable' : '📝 Lectura'}
                  </p>
                </div>

                <span style={{ color: 'var(--color-emerald-700)', fontSize: '1.1rem' }}>→</span>
              </div>
            </Link>
          ))}

          {(!lessons || lessons.length === 0) && (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#9ca3af' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📭</div>
              <p>Aún no hay lecciones publicadas en este curso.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
