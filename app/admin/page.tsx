export const dynamic = 'force-dynamic'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role, full_name').eq('id', user.id).single()
  if (profile?.role !== 'admin') redirect('/dashboard')

  const adminSupabase = createAdminClient()

  const [{ count: totalUsers }, { count: totalCourses }, { count: totalLessons }] = await Promise.all([
    adminSupabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'student'),
    adminSupabase.from('courses').select('id', { count: 'exact', head: true }),
    adminSupabase.from('lessons').select('id', { count: 'exact', head: true }),
  ])

  const stats = [
    { icon: '👩‍🎓', label: 'Estudiantes', value: totalUsers ?? 0 },
    { icon: '📚', label: 'Cursos', value: totalCourses ?? 0 },
    { icon: '🎬', label: 'Lecciones', value: totalLessons ?? 0 },
  ]

  const quickLinks = [
    { href: '/admin/users', icon: '👥', label: 'Gestión de Estudiantes', desc: 'Crear usuarios, asignar cursos, ver accesos' },
    { href: '/', icon: '🌸', label: 'Ver Landing Page', desc: 'Revisa cómo luce la página pública' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)' }}>
      {/* Admin top bar */}
      <header style={{
        background: 'var(--color-rose-950)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(212,168,83,0.2)',
      }}>
        <span style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-gold-300)', fontSize: '1.3rem' }}>
          🌸 Crisstore Admin
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
            {profile?.full_name ?? user.email}
          </span>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', fontSize: '0.8rem' }}>Salir →</Link>
        </div>
      </header>

      <div className="container" style={{ padding: '3rem 1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-rose-950)', marginBottom: '2.5rem' }}>
          Panel de Control
        </h1>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          {stats.map((s) => (
            <div key={s.label} className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{s.icon}</div>
              <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-rose-800)', fontFamily: 'var(--font-serif)', lineHeight: 1 }}>
                {s.value}
              </p>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.4rem' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--color-rose-950)', marginBottom: '1.25rem' }}>
          Acciones rápidas
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ cursor: 'pointer', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{ fontSize: '2rem', flexShrink: 0 }}>{link.icon}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--color-rose-800)', marginBottom: '0.3rem' }}>
                    {link.label}
                  </h3>
                  <p style={{ color: '#9ca3af', fontSize: '0.825rem', lineHeight: 1.5 }}>{link.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* SQL setup reminder */}
        <div style={{
          marginTop: '3rem',
          padding: '1.5rem',
          background: '#fef3c7',
          borderRadius: '1rem',
          border: '1px solid #fcd34d',
        }}>
          <h3 style={{ color: '#92400e', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            📋 Recordatorio inicial
          </h3>
          <p style={{ color: '#78350f', fontSize: '0.85rem', lineHeight: 1.7 }}>
            Si aún no lo has hecho, ejecuta el archivo <code style={{ background: 'rgba(0,0,0,0.08)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>supabase-schema.sql</code> en el editor SQL de tu proyecto de Supabase 
            para crear las tablas y políticas de seguridad necesarias.
          </p>
        </div>
      </div>
    </div>
  )
}

