import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: NextRequest) {
  // Initialize lazily so build doesn't fail when RESEND_API_KEY is not set in CI
  const resend = new Resend(process.env.RESEND_API_KEY)
  try {
    const { name, email, phone, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Campos requeridos faltantes' }, { status: 400 })
    }

    const adminEmail = process.env.ADMIN_EMAIL
    if (!adminEmail) {
      return NextResponse.json({ error: 'Servidor no configurado' }, { status: 500 })
    }

    const { error } = await resend.emails.send({
      from: 'Crisstore Contacto <onboarding@resend.dev>',
      to: [adminEmail],
      replyTo: email,
      subject: `📩 Nuevo mensaje de contacto – ${name}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #fdfaf5; padding: 2rem; border-radius: 12px;">
          <h1 style="color: #064e3b; font-size: 1.5rem; margin-bottom: 1rem;">🌸 Nuevo mensaje en Crisstore</h1>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151; width: 30%;">Nombre</td>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb; color: #111827;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">Email</td>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${email}" style="color: #047857;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb; font-weight: bold; color: #374151;">WhatsApp</td>
              <td style="padding: 0.75rem; border-bottom: 1px solid #e5e7eb; color: #111827;">${phone || 'No indicado'}</td>
            </tr>
            <tr>
              <td style="padding: 0.75rem; font-weight: bold; color: #374151; vertical-align: top;">Mensaje</td>
              <td style="padding: 0.75rem; color: #111827; line-height: 1.6;">${message.replace(/\n/g, '<br/>')}</td>
            </tr>
          </table>

          <div style="margin-top: 2rem; padding: 1rem; background: #064e3b; border-radius: 8px; text-align: center;">
            ${phone ? `<a href="https://wa.me/${phone.replace(/\D/g, '')}" style="color: #6ee7b7; text-decoration: none; font-weight: bold;">💬 Responder por WhatsApp</a>` : ''}
            <span style="color: rgba(255,255,255,0.4); margin: 0 1rem;">|</span>
            <a href="mailto:${email}" style="color: #6ee7b7; text-decoration: none; font-weight: bold;">✉️ Responder por Email</a>
          </div>

          <p style="color: #9ca3af; font-size: 0.75rem; text-align: center; margin-top: 1.5rem;">
            Mensaje recibido a través del formulario de contacto de Crisstore.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Error al enviar email' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}

