'use client'

export const dynamic = 'force-dynamic'


import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const supabase = createClient()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (authError) {
      setError('Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.')
      setLoading(false)
      return
    }

    // Get user role to redirect correctly
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single()

    router.push(profile?.role === 'admin' ? '/admin' : '/dashboard')
    router.refresh()
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(145deg, var(--color-rose-950) 0%, #0a3d2e 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1.5rem',
    }}>
      {/* Decorative circle */}
      <div style={{
        position: 'fixed', top: -150, right: -100, width: 400, height: 400,
        borderRadius: '50%', background: 'rgba(212,168,83,0.06)', pointerEvents: 'none',
      }} />

      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-gold-300)', fontSize: '2rem' }}>
              🌸 Crisstore
            </h1>
          </Link>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Área de estudiantes
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(212,168,83,0.2)',
          borderRadius: '1.5rem',
          padding: '2.5rem',
          backdropFilter: 'blur(12px)',
        }}>
          <h2 style={{ color: 'white', fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '1.75rem', textAlign: 'center' }}>
            Iniciar Sesión
          </h2>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Correo electrónico
              </label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                required
                autoComplete="email"
                style={{ background: 'rgba(255,255,255,0.08)', color: 'white', borderColor: 'rgba(212,168,83,0.3)' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Contraseña
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: 'white',
                    borderColor: 'rgba(212,168,83,0.3)',
                    width: '100%',
                    paddingRight: '3rem',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.4)', fontSize: '1.1rem',
                  }}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                background: 'rgba(220, 38, 38, 0.1)',
                border: '1px solid rgba(220,38,38,0.3)',
                borderRadius: '0.75rem',
                padding: '0.85rem 1rem',
              }}>
                <p style={{ color: '#fca5a5', fontSize: '0.875rem', textAlign: 'center' }}>
                  {error}
                </p>
              </div>
            )}

            <button
              id="login-submit"
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', fontSize: '1rem', padding: '0.9rem' }}
            >
              {loading ? 'Iniciando sesión...' : 'Entrar al curso →'}
            </button>
          </form>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center', marginTop: '2rem' }}>
          ¿No tienes acceso?{' '}
          <Link href="/#contacto" style={{ color: 'var(--color-gold-400)', textDecoration: 'none' }}>
            Contáctanos
          </Link>
          {' '}para obtener tus credenciales.
        </p>

        <Link href="/" style={{
          display: 'block', textAlign: 'center', marginTop: '1rem',
          color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textDecoration: 'none',
        }}>
          ← Volver al inicio
        </Link>
      </div>
    </div>
  )
}

