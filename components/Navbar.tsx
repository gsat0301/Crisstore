'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function Navbar() {
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setUser({ email: data.user.email ?? '' })
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { email: session.user.email ?? '' } : null)
    })

    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)

    return () => {
      listener.subscription.unsubscribe()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      transition: 'background 0.3s, box-shadow 0.3s',
      background: scrolled
        ? 'rgba(26, 5, 16, 0.96)'
        : 'transparent',
      boxShadow: scrolled ? '0 2px 24px rgba(212,82,138,0.18)' : 'none',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1.5rem' }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Image
            src="/logo.jpg"
            alt="Criss Store logo"
            width={80}
            height={80}
            priority
            className="nav-logo"
          />
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="nav-desktop">
          {[
            { href: '/#tienda', label: 'Tienda' },
            { href: '/#cursos', label: 'Cursos' },
            { href: '/#reposteria', label: 'Repostería' },
            { href: '/#contacto', label: 'Contacto' },
          ].map((item) => (
            <Link key={item.href} href={item.href} style={{
              color: user && scrolled ? 'rgba(255,255,255,0.82)' : 'var(--color-rose-300)',
              textDecoration: 'none',
              fontSize: '0.92rem',
              fontWeight: 500,
              transition: 'color 0.2s',
              letterSpacing: '0.01em',
            }}>
              {item.label}
            </Link>
          ))}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'space-around' }}>
              <Link href="/dashboard" style={{ color: 'var(--color-rose-400)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
                Mi Curso
              </Link>
              <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.60rem 1.2rem', fontSize: '0.85rem', borderColor: 'rgba(255,255,255,0.35)' }}>
                Salir
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary" style={{ padding: '0.55rem 1.5rem', fontSize: '0.875rem' }}>
              Iniciar Sesión
            </Link>
          )}
        </div>

        {/* Mobile hamburger — NO inline display style so CSS media query controls visibility */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="nav-mobile-btn"
          aria-label="Menú"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu — always rendered, shown/hidden via CSS class */}
      <div className={`nav-mobile-menu${menuOpen ? ' nav-mobile-menu--open' : ''}`}>
        {[
          { href: '/#tienda', label: '🌸 Tienda' },
          { href: '/#cursos', label: '🎓 Cursos' },
          { href: '/#reposteria', label: '🍰 Repostería' },
          { href: '/#contacto', label: '💬 Contacto' },
        ].map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} style={{
            color: 'rgba(255,255,255,0.82)', textDecoration: 'none',
            fontSize: '1rem', fontWeight: 500,
            padding: '0.75rem 0', borderBottom: '1px solid rgba(212,82,138,0.13)',
            display: 'block',
          }}>
            {item.label}
          </Link>
        ))}
        {user ? (
          <>
            <Link href="/dashboard" onClick={() => setMenuOpen(false)} style={{ color: 'var(--color-rose-400)', textDecoration: 'none', fontWeight: 600, display: 'block', padding: '0.75rem 0' }}>
              🎬 Mi Curso
            </Link>
            <button onClick={handleLogout} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <Link href="/login" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ textAlign: 'center', justifyContent: 'center', display: 'flex', marginTop: '0.5rem' }}>
            Iniciar Sesión
          </Link>
        )}
      </div>
    </nav>
  )
}
