import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

interface Props {
  params: Promise<{ courseId: string; lessonId: string }>
}

export default async function LessonPage({ params }: Props) {
  const { courseId, lessonId } = await params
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

  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, title, content_type, content_url, body_html, order, course_id')
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .single()

  if (!lesson) redirect(`/dashboard/course/${courseId}`)

  // Get all lessons for sidebar
  const { data: allLessons } = await supabase
    .from('lessons')
    .select('id, title, content_type, order')
    .eq('course_id', courseId)
    .eq('is_published', true)
    .order('order')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingTop: '4.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', minHeight: 'calc(100vh - 4.5rem)' }}>

        {/* Sidebar */}
        <aside style={{
          background: 'white',
          borderRight: '1px solid rgba(6,78,59,0.1)',
          padding: '1.5rem',
          overflowY: 'auto',
          position: 'sticky',
          top: '4.5rem',
          height: 'calc(100vh - 4.5rem)',
        }}>
          <Link href={`/dashboard/course/${courseId}`} style={{
            color: 'var(--color-emerald-700)',
            textDecoration: 'none',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            marginBottom: '1.5rem',
            fontWeight: 600,
          }}>
            ← Volver al curso
          </Link>

          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--color-emerald-950)', marginBottom: '1rem' }}>
            Lecciones
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {allLessons?.map((l: any) => (
              <Link
                key={l.id}
                href={`/dashboard/course/${courseId}/lesson/${l.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.75rem 0.9rem',
                  borderRadius: '0.6rem',
                  background: l.id === lessonId ? 'rgba(6,78,59,0.08)' : 'transparent',
                  border: l.id === lessonId ? '1px solid rgba(6,78,59,0.15)' : '1px solid transparent',
                  textDecoration: 'none',
                  transition: 'background 0.15s',
                }}
              >
                <span style={{ fontSize: '0.85rem' }}>
                  {l.content_type === 'video' ? '🎬' : l.content_type === 'file' ? '📄' : '📝'}
                </span>
                <p style={{
                  fontSize: '0.82rem',
                  color: l.id === lessonId ? 'var(--color-emerald-900)' : '#6b7280',
                  fontWeight: l.id === lessonId ? 700 : 400,
                  lineHeight: 1.4,
                }}>
                  {l.order}. {l.title}
                </p>
              </Link>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main style={{ padding: '2.5rem 3rem', maxWidth: '900px' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-emerald-950)', marginBottom: '2rem' }}>
            {lesson.title}
          </h1>

          {/* VIDEO */}
          {lesson.content_type === 'video' && lesson.content_url && (
            <div style={{ aspectRatio: '16/9', borderRadius: '1rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)', marginBottom: '2rem' }}>
              {/* Cloudflare Stream embed */}
              {lesson.content_url.includes('cloudflarestream.com') || lesson.content_url.includes('iframe.videodelivery.net') ? (
                <iframe
                  src={lesson.content_url}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                  allowFullScreen
                />
              ) : (
                /* YouTube fallback */
                <iframe
                  src={lesson.content_url}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}

          {/* TEXT / HTML */}
          {lesson.content_type === 'text' && lesson.body_html && (
            <div
              style={{
                background: 'white',
                borderRadius: '1rem',
                padding: '2.5rem',
                boxShadow: 'var(--shadow-soft)',
                lineHeight: 1.9,
                fontSize: '1rem',
                color: '#374151',
                marginBottom: '2rem',
              }}
              dangerouslySetInnerHTML={{ __html: lesson.body_html }}
            />
          )}

          {/* DOWNLOADABLE FILE */}
          {lesson.content_type === 'file' && lesson.content_url && (
            <div style={{
              background: 'white',
              border: '2px solid rgba(212,168,83,0.3)',
              borderRadius: '1rem',
              padding: '2.5rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-soft)',
              marginBottom: '2rem',
            }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>📄</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--color-emerald-900)', marginBottom: '0.5rem' }}>
                {lesson.title}
              </h3>
              <p style={{ color: '#9ca3af', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                Material descargable de esta lección
              </p>
              <a
                href={`/api/download/${lesson.id}`}
                className="btn-primary"
                download
              >
                ⬇️ Descargar Material
              </a>
            </div>
          )}

          {/* Navigation */}
          {allLessons && allLessons.length > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(6,78,59,0.1)' }}>
              {(() => {
                const currentIndex = allLessons.findIndex((l: any) => l.id === lessonId)
                const prev = currentIndex > 0 ? allLessons[currentIndex - 1] : null
                const next = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null
                return (
                  <>
                    {prev ? (
                      <Link href={`/dashboard/course/${courseId}/lesson/${prev.id}`} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.6rem 1.25rem' }}>
                        ← {prev.title}
                      </Link>
                    ) : <div />}
                    {next ? (
                      <Link href={`/dashboard/course/${courseId}/lesson/${next.id}`} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.6rem 1.25rem' }}>
                        {next.title} →
                      </Link>
                    ) : (
                      <Link href={`/dashboard/course/${courseId}`} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.6rem 1.25rem' }}>
                        ✅ Finalizar curso
                      </Link>
                    )}
                  </>
                )
              })()}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
