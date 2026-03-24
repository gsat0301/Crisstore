import Link from 'next/link'
import Image from 'next/image'

interface Props {
  whatsappNumber: string
}

export default function Footer({ whatsappNumber }: Props) {
  const year = new Date().getFullYear()
  const whatsappUrl = `https://wa.me/${whatsappNumber}`

  return (
    <footer style={{
      background: 'var(--color-rose-950)',
      borderTop: '1px solid rgba(212,82,138,0.18)',
      padding: '3rem 1.5rem 2rem',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <Image
                src="/logo.jpg"
                alt="Criss Store"
                width={44}
                height={44}
                style={{ borderRadius: '8px', objectFit: 'cover', boxShadow: '0 2px 8px rgba(212,82,138,0.4)', flexShrink: 0 }}
              />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.7 }}>
              {/* ─── EDITA TU SLOGAN ─── */}
              Flores eternas, accesorios artesanales y repostería que enamoran.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.8rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Navegación
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { href: '/#tienda', label: 'Tienda' },
                { href: '/#cursos', label: 'Cursos Online' },
                { href: '/#reposteria', label: 'Repostería' },
                { href: '/#contacto', label: 'Contacto' },
              ].map((l) => (
                <Link key={l.href} href={l.href} style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.875rem' }}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, fontSize: '0.8rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Contáctanos
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                style={{ color: '#4ade80', textDecoration: 'none', fontSize: '0.875rem' }}>
                💬 WhatsApp
              </a>
              {/* ─── REEMPLAZA CON TU CORREO ─── */}
              <a href="mailto:tu@correo.com" style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.875rem' }}>
                ✉️ tu@correo.com
              </a>
              {/* ─── REEMPLAZA CON TUS REDES ─── */}
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer"
                style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'none', fontSize: '0.875rem' }}>
                📸 Instagram
              </a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
            © {year} Criss Store. Todos los derechos reservados.
          </p>
          <Link href="/login" style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.75rem', textDecoration: 'none' }}>
            Acceso estudiantes
          </Link>
        </div>
      </div>
    </footer>
  )
}
