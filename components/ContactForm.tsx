'use client'

import { useState } from 'react'

interface Props {
  whatsappNumber: string
}

export default function ContactForm({ whatsappNumber }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hola! Soy ${form.name || '...'} y me interesa obtener más información sobre sus productos y cursos.`
  )}`

  if (status === 'success') {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(212,168,83,0.3)',
        borderRadius: '1.5rem',
        padding: '3rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
        <h3 style={{ color: 'white', fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '0.75rem' }}>
          ¡Mensaje enviado!
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem' }}>
          Te responderemos lo antes posible. También puedes escribirnos directamente por WhatsApp.
        </p>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          <WhatsAppIcon /> Continuar en WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" style={{
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(212,168,83,0.2)',
      borderRadius: '1.5rem',
      padding: '2.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
    }}>
      <div className="grid-2-cols-tight">
        <div className="form-group">
          <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Tu nombre *</label>
          <input
            id="contact-name"
            className="form-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="María González"
            required
            style={{ background: 'rgba(255,255,255,0.08)', color: 'white', borderColor: 'rgba(212,168,83,0.3)' }}
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>WhatsApp / Teléfono</label>
          <input
            id="contact-phone"
            className="form-input"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+58 414 1234567"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'white', borderColor: 'rgba(212,168,83,0.3)' }}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Correo electrónico *</label>
        <input
          id="contact-email"
          className="form-input"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="maria@ejemplo.com"
          required
          style={{ background: 'rgba(255,255,255,0.08)', color: 'white', borderColor: 'rgba(212,168,83,0.3)' }}
        />
      </div>

      <div className="form-group">
        <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>¿En qué podemos ayudarte? *</label>
        <textarea
          id="contact-message"
          className="form-textarea"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Hola, me interesa información sobre el curso / quiero hacer un pedido de arreglos / tengo una consulta sobre repostería..."
          required
          style={{ background: 'rgba(255,255,255,0.08)', color: 'white', borderColor: 'rgba(212,168,83,0.3)', minHeight: '120px' }}
        />
      </div>

      {status === 'error' && (
        <p style={{ color: '#fca5a5', fontSize: '0.875rem', textAlign: 'center' }}>
          Hubo un error al enviar. Escríbenos directamente por WhatsApp.
        </p>
      )}

      <div className="contact-btns" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <button
          id="contact-submit"
          type="submit"
          className="btn-primary"
          disabled={status === 'sending'}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          {status === 'sending' ? 'Enviando...' : 'Enviar mensaje ✉️'}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          style={{ flex: 1, justifyContent: 'center' }}
        >
          <WhatsAppIcon /> WhatsApp directo
        </a>
      </div>
    </form>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.852L.057 23.25a.75.75 0 0 0 .918.919l5.451-1.469A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.714 9.714 0 0 1-4.949-1.35l-.355-.21-3.68.992.979-3.58-.228-.368A9.714 9.714 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
    </svg>
  )
}
