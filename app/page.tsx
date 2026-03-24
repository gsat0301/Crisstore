import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import Link from 'next/link'

export const dynamic = 'force-dynamic'


export default function HomePage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '584141234567'
  const whatsappBase = `https://wa.me/${whatsappNumber}`

  return (
    <>
      <Navbar />
      <main>
        {/* ══════════════════════════════════════════
            HERO
        ══════════════════════════════════════════ */}
        <section style={{
          minHeight: '100vh',
          background: 'linear-gradient(145deg, var(--color-rose-950) 0%, var(--color-rose-900) 50%, #4a0e28 100%)',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '5rem',
        }}>
          {/* Background decorative circles */}
          <div style={decorCircle(400, -150, -100, 'rgba(212,82,138,0.08)')} />
          <div style={decorCircle(300, undefined, -80, 'rgba(212,82,138,0.05)', 0, -100)} />

          <div className="container hero-grid">
            {/* Text */}
            <div className="animate-fade-up">
              <span className="badge badge-rose" style={{ marginBottom: '1.5rem' }}>✨ Artesanía & Elegancia</span>
              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'white', marginBottom: '1.5rem' }}>
                Flores Eternas que{' '}
                <span className="text-gradient">Cuentan tu Historia</span>
              </h1>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.75)', marginBottom: '2.5rem', lineHeight: 1.8 }}>
                Arreglos artesanales de flores eternas y accesorios únicos,
                diseñados para durar toda la vida. Y si quieres aprender a crearlos,
                ¡tenemos el curso perfecto para ti!
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link href="/#tienda" className="btn-primary">Ver Colección 🌸</Link>
                <Link href="/#cursos" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>Quiero Aprender</Link>
              </div>
            </div>

            {/* Hero image placeholder */}
            <div style={{
              borderRadius: '2rem',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
              border: '1px solid rgba(212,168,83,0.25)',
              aspectRatio: '4/5',
            }}>

              <div style={{ height: '100%', borderRadius: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

                <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src="./hero.jpeg" alt="Hero" />
              </div>
            </div>
          </div>


          {/* Scroll indicator */}
          <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
            <div style={{
              width: '1.5px',
              height: '50px',
              background: 'linear-gradient(to bottom, var(--color-gold-400), transparent)',
              margin: '0 auto',
              animation: 'fadeUp 1.5s ease infinite',
            }} />
          </div>
        </section>

        {/* ══════════════════════════════════════════
            TIENDA – FLORES ETERNAS
        ══════════════════════════════════════════ */}
        <section id="tienda" className="section" style={{ background: 'var(--color-warm-white)' }}>
          <div className="container">
            <div className="section-header">
              <span className="badge badge-rose" style={{ marginBottom: '1rem' }}>Nuestra Tienda</span>
              <h2>Flores Eternas & Accesorios</h2>
              <div className="divider-gold" />
              <p style={{ marginTop: '1rem' }}>
                {/* ─── EDITA ESTA DESCRIPCIÓN ─── */}
                Cada pieza es creada a mano con flores eternas de la más alta calidad,
                diseñadas para mantenerse hermosas por años sin necesidad de cuidados especiales.
              </p>
            </div>

            {/* Product Grid — agrega o elimina tarjetas según tus productos */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
              {SHOP_CATEGORIES.map((cat) => (
                <div key={cat.title} className="card">
                  {/* ─── REEMPLAZA con <Image> de next/image ─── */}
                  <div style={{ marginBottom: '1.5rem', aspectRatio: '1/1', borderRadius: '0.75rem' }}>
                    <img src={cat.image} alt={cat.title} style={{ marginBottom: '1.5rem', aspectRatio: '1/1', borderRadius: '0.75rem' }}>

                    </img>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--color-rose-800)' }}>
                    {cat.title}
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {cat.description}
                  </p>
                  <a
                    href={`${whatsappBase}?text=Hola! Me interesa: ${encodeURIComponent(cat.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    style={{ marginTop: '1.25rem', width: '100%', justifyContent: 'center' }}
                  >
                    <WhatsAppIcon /> Consultar precio
                  </a>
                </div>
              ))}


            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CURSOS ONLINE
        ══════════════════════════════════════════ */}
        <section id="cursos" className="section" style={{
          background: 'linear-gradient(160deg, var(--color-rose-950) 0%, var(--color-rose-900) 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={decorCircle(500, -200, undefined, 'rgba(212,168,83,0.05)', undefined, -150)} />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-header">
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>Aprende con Nosotros</span>
              <h2 style={{ color: 'white' }}>Curso Online de<br /><span className="text-gradient">Flores Eternas</span></h2>
              <div className="divider-gold" />
              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '1rem' }}>
                {/* ─── EDITA ESTA DESCRIPCIÓN DEL CURSO ─── */}
                Aprende desde cero a crear hermosos arreglos de flores eternas.
                Módulos en video, material descargable y comunidad de apoyo.
              </p>
            </div>

            <div className="grid-2-cols">
              {/* Course preview */}
              <div>
                {/* ─── REEMPLAZA con video preview o imagen del curso ─── */}
                <div style={{ aspectRatio: '16/9', borderRadius: '1rem', borderColor: 'rgba(212,168,83,0.4)', background: 'rgba(212,168,83,0.05)' }}>
                  <img src="./curso.jpeg" alt="Curso" />
                </div>

                {/* Course modules preview */}
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {COURSE_MODULES.map((mod, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: '0.75rem',
                      border: '1px solid rgba(212,168,83,0.15)',
                    }}>
                      <span style={{ fontSize: '1.2rem' }}>{mod.icon}</span>
                      <div>
                        <p style={{ color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>{mod.title}</p>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>{mod.desc}</p>
                      </div>
                      <span style={{ marginLeft: 'auto', color: 'var(--color-gold-400)', fontSize: '0.8rem' }}>{mod.lessons}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course details */}
              <div>
                <div className="course-features-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  {COURSE_FEATURES.map((f) => (
                    <div key={f.label} style={{
                      padding: '1.25rem',
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: '1rem',
                      border: '1px solid rgba(212,168,83,0.15)',
                      textAlign: 'center',
                    }}>
                      <div style={{ fontSize: '1.8rem', marginBottom: '0.4rem' }}>{f.icon}</div>
                      <p style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>{f.value}</p>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>{f.label}</p>
                    </div>
                  ))}
                </div>

                <div style={{ padding: '1.5rem', background: 'rgba(212,168,83,0.08)', borderRadius: '1rem', border: '1px solid rgba(212,168,83,0.25)', marginBottom: '2rem' }}>
                  <p style={{ color: 'var(--color-gold-200)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {/* ─── EDITA: QUÉ INCLUYE EL CURSO ─── */}
                    ✅ Videos HD de cada módulo<br />
                    ✅ Material descargable (PDF, listas de materiales)<br />
                    ✅ Acceso de por vida<br />
                    ✅ Certificado digital al completar
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Link href="/#contacto" className="btn-primary" style={{ textAlign: 'center', justifyContent: 'center' }}>
                    Quiero inscribirme 🌸
                  </Link>
                  <a
                    href={`${whatsappBase}?text=Hola! Quiero info sobre el curso de flores eternas`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    style={{ justifyContent: 'center' }}
                  >
                    <WhatsAppIcon /> Preguntar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            REPOSTERÍA (nuevo servicio)
        ══════════════════════════════════════════ */}
        <section id="reposteria" className="section" style={{ background: 'var(--color-cream)' }}>
          <div className="container">
            <div className="section-header">
              <span className="badge badge-new" style={{ marginBottom: '1rem' }}>🎂 ¡Nuevo Servicio!</span>
              <h2>Repostería Artesanal</h2>
              <div className="divider-gold" />
              <p style={{ marginTop: '1rem' }}>
                {/* ─── EDITA ESTA DESCRIPCIÓN DE REPOSTERÍA ─── */}
                Descubre nuestras galletas decoradas y productos de repostería artesanal,
                elaborados con amor y los mejores ingredientes. Perfectos para regalos y eventos especiales.
              </p>
            </div>

            {/* Gallery grid — reemplaza con tus fotos reales */}
            <div className="bakery-gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '3rem' }}>

              {/* Foto grande (ocupa 2 filas) */}
              <div style={{ gridRow: 'span 2', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
                <div style={{ height: '100%', borderRadius: 0, minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {/* ─── REEMPLAZA con <Image> ─── */}
                  <img src="./reposteria-1.jpeg" alt="" style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)', objectFit: 'cover' }} />
                </div>
              </div>
              <img src="./reposteria-4.jpeg" alt="" style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)', objectFit: 'cover' }} />
              <img src="./reposteria-2.jpeg" alt="" style={{ borderRadius: '1.5rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)', objectFit: 'cover' }} />
            </div>

            {/* CTA */}
            <div style={{
              background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
              borderRadius: '1.5rem',
              padding: '3rem',
              textAlign: 'center',
              border: '1px solid #fcd34d',
            }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#92400e', marginBottom: '1rem' }}>
                ¿Te antoja algo delicioso? 🍰
              </h3>
              <p style={{ color: '#78350f', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
                {/* ─── EDITA ESTE TEXTO ─── */}
                Hacemos pedidos personalizados para cumpleaños, bodas y cualquier celebración especial.
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <a
                  href={`${whatsappBase}?text=Hola! Quiero hacer un pedido de repostería`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon /> Hacer un pedido
                </a>
                <Link href="/#contacto" className="btn-primary" style={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)' }}>
                  Enviar mensaje
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            TESTIMONIOS — Componente de ejemplo
        ══════════════════════════════════════════ */}
        <section className="section" style={{ background: 'var(--color-warm-white)' }}>
          <div className="container">
            <div className="section-header">
              <h2>Lo que dicen nuestras clientas</h2>
              <div className="divider-gold" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="card">
                  <div style={{ color: 'var(--color-gold-400)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>⭐⭐⭐⭐⭐</div>
                  <p style={{ color: '#374151', fontSize: '0.95rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.25rem' }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <p style={{ fontWeight: 700, color: 'var(--color-rose-700)', fontSize: '0.875rem' }}>{t.name}</p>
                  <p style={{ color: '#9ca3af', fontSize: '0.8rem' }}>{t.location}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CONTACTO
        ══════════════════════════════════════════ */}
        <section id="contacto" className="section" style={{
          background: 'linear-gradient(160deg, var(--color-rose-950), var(--color-rose-900))',
        }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <div className="section-header">
              <h2 style={{ color: 'white' }}>¿Hablamos? 💬</h2>
              <div className="divider-gold" />
              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '1rem' }}>
                Escríbenos por cualquiera de estos medios y te responderemos a la brevedad.
              </p>
            </div>

            {/* Quick contact buttons */}
            <div className="contact-btns" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
              <a
                href={`${whatsappBase}?text=Hola! Quiero más información`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}
              >
                <WhatsAppIcon /> Escribir por WhatsApp
              </a>
            </div>

            <div style={{
              textAlign: 'center',
              color: 'rgba(255,255,255,0.4)',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.15)' }} />
              <span style={{ fontSize: '0.85rem' }}>o envíanos un mensaje</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.15)' }} />
            </div>

            {/* Contact form */}
            <ContactForm whatsappNumber={whatsappNumber} />
          </div>
        </section>
      </main>

      <Footer whatsappNumber={whatsappNumber} />
    </>
  )
}

/* ── Helpers ─────────────────────────────────────────────── */
function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.852L.057 23.25a.75.75 0 0 0 .918.919l5.451-1.469A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.714 9.714 0 0 1-4.949-1.35l-.355-.21-3.68.992.979-3.58-.228-.368A9.714 9.714 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
    </svg>
  )
}

function decorCircle(
  size: number,
  top?: number,
  bottom?: number,
  bg?: string,
  right?: number,
  left?: number
): React.CSSProperties {
  return {
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: '50%',
    background: bg,
    top: top !== undefined ? top : undefined,
    bottom: bottom !== undefined ? bottom : undefined,
    right: right !== undefined ? right : undefined,
    left: left !== undefined ? left : undefined,
    pointerEvents: 'none',
  }
}

/* ── Static data — EDITA SEGÚN TU CONTENIDO ──────────────── */
const SHOP_CATEGORIES = [
  {
    image: '/caja.jpeg',
    title: 'Arreglos en Caja',
    description: 'Hermosas cajas con rosas eternas, ideales para regalo.',
  },
  {
    image: '/mini.jpeg',
    title: 'Mini ramos',
    description: 'Ramos eternos para sorprender en cualquier momento.',
  },
  {
    image: '/personalizados.jpeg',
    title: 'Ramos personalizados',
    description: 'Ramos eternos de colores vibrantes para tu persona especial.',
  },
  {
    image: '/gigantes.jpeg',
    title: 'Ramos gigantes',
    description: 'Ramos eternos sin limite de tamaño para sorprender a tu persona especial.',
  },
  {
    image: '/peluches.jpeg',
    title: 'Peluches',
    description: 'Ramos eternos con peluches para sorprender a tu persona especial.',
  },
  {
    image: '/accesorios.jpeg',
    title: 'Accesorios',
    description: 'Diademas, broches y joyería.',
  },
]

const COURSE_MODULES = [
  { icon: '🌿', title: 'Módulo 1 – Materiales e Insumos', desc: 'Todo lo que necesitas para comenzar', lessons: '4 lecciones' },
  { icon: '✂️', title: 'Módulo 2 – Técnicas Básicas', desc: 'Corte, forma y estructura floral', lessons: '6 lecciones' },
  { icon: '💐', title: 'Módulo 3 – Arreglos en Caja', desc: 'Diseños con cajas y packaging premium', lessons: '5 lecciones' },
  { icon: '💍', title: 'Módulo 4 – Accesorios', desc: 'Diademas, broches y more', lessons: '4 lecciones' },
  { icon: '🚀', title: 'Módulo 5 – Tu Negocio', desc: 'Precios, ventas y marketing básico', lessons: '3 lecciones' },
]

const COURSE_FEATURES = [
  { icon: '🎬', label: 'Videos HD', value: '+20' },
  { icon: '📄', label: 'Descargables', value: '15 PDF' },
  { icon: '⏳', label: 'Acceso', value: 'Vitalicio' },
  { icon: '🎓', label: 'Certificado', value: 'Digital' },
]

const TESTIMONIALS = [
  {
    text: 'Un curso increíble, aprendí a hacer mis primeros arreglos desde cero. Los videos son muy claros y el material descargable es excelente.',
    name: 'María González',
    location: 'Caracas, Venezuela',
  },
  {
    text: 'Los arreglos son hermosísimos, los compré para la boda de mi hija y todos quedaron encantados. Sin duda la mejor inversión.',
    name: 'Ana Rodríguez',
    location: 'Maracaibo, Venezuela',
  },
  {
    text: 'Ya llevo 2 meses con mis flores eternas y siguen perfectas. Además el curso me permitió empezar mi propio pequeño negocio.',
    name: 'Sofía Martínez',
    location: 'Valencia, Venezuela',
  },
]

