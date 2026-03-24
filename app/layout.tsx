import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Crisstore | Flores Eternas, Accesorios & Cursos Online',
  description:
    'Descubre nuestra colección de flores eternas y arreglos artesanales. Aprende a crear tus propias flores con nuestros cursos online. También ofrecemos repostería artesanal.',
  keywords: 'flores eternas, arreglos florales, cursos online, repostería, flores artificiales',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

