'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Profile { id: string; full_name: string; role: string; created_at: string }
interface Course { id: string; title: string }
interface Enrollment { user_id: string; course_id: string }

interface Props {
  profiles: Profile[]
  courses: Course[]
  enrollments: Enrollment[]
}

export default function AdminUsersClient({ profiles: initialProfiles, courses, enrollments: initialEnrollments }: Props) {
  const [profiles, setProfiles] = useState(initialProfiles)
  const [enrollments, setEnrollments] = useState(initialEnrollments)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '', password: '', courseId: '' })
  const [status, setStatus] = useState<'idle' | 'creating' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('creating')
    setErrorMsg('')
    try {
      const res = await fetch('/api/admin/create-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setStatus('success')
      setForm({ full_name: '', email: '', password: '', courseId: '' })
      setShowCreate(false)
      // Refresh by reload
      window.location.reload()
    } catch (err: any) {
      setErrorMsg(err.message)
      setStatus('error')
    }
  }

  const handleEnroll = async (userId: string, courseId: string, enroll: boolean) => {
    await fetch('/api/admin/enrollment', {
      method: enroll ? 'POST' : 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, courseId }),
    })
    if (enroll) {
      setEnrollments([...enrollments, { user_id: userId, course_id: courseId }])
    } else {
      setEnrollments(enrollments.filter(e => !(e.user_id === userId && e.course_id === courseId)))
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-cream)', paddingTop: '2rem' }}>
      <div className="container" style={{ padding: '2rem 1.5rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <Link href="/admin" style={{ color: 'var(--color-rose-600)', textDecoration: 'none', fontSize: '0.8rem' }}>← Panel Admin</Link>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--color-rose-950)', marginTop: '0.25rem' }}>
              Gestión de Estudiantes
            </h1>
          </div>
          <button className="btn-primary" onClick={() => setShowCreate(!showCreate)} id="create-user-btn">
            {showCreate ? '✕ Cancelar' : '➕ Nuevo Estudiante'}
          </button>
        </div>

        {/* Create user form */}
        {showCreate && (
          <div className="card" style={{ marginBottom: '2.5rem', border: '2px solid rgba(212,168,83,0.3)' }}>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--color-rose-800)', marginBottom: '1.5rem' }}>
              Crear nuevo estudiante
            </h2>
            <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Nombre completo</label>
                <input id="new-fullname" className="form-input" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} placeholder="María González" required />
              </div>
              <div className="form-group">
                <label className="form-label">Correo electrónico</label>
                <input id="new-email" className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="maria@correo.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">Contraseña inicial</label>
                <div style={{ position: 'relative' }}>
                  <input id="new-password" className="form-input" type="text" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Mínimo 8 caracteres" required minLength={8} style={{ width: '100%' }} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Enrolar en curso (opcional)</label>
                <select id="new-course" className="form-select" value={form.courseId} onChange={e => setForm({ ...form, courseId: e.target.value })}>
                  <option value="">Sin curso por ahora</option>
                  {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>

              {errorMsg && (
                <div style={{ gridColumn: '1/-1', background: '#fee2e2', borderRadius: '0.5rem', padding: '0.75rem', color: '#dc2626', fontSize: '0.875rem' }}>
                  {errorMsg}
                </div>
              )}

              <div style={{ gridColumn: '1/-1', display: 'flex', justifyContent: 'flex-end' }}>
                <button id="submit-create-user" type="submit" className="btn-primary" disabled={status === 'creating'}>
                  {status === 'creating' ? 'Creando...' : 'Crear Estudiante ✓'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Users table */}
        <div style={{ background: 'white', borderRadius: '1.25rem', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--color-rose-950)' }}>
                  {['Nombre', 'Correo / ID', 'Rol', 'Cursos', 'Registrado'].map(h => (
                    <th key={h} style={{ padding: '1rem 1.25rem', color: 'var(--color-gold-300)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'left' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {profiles.map((p, i) => {
                  const userEnrollments = enrollments.filter(e => e.user_id === p.id)
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                      <td style={{ padding: '1rem 1.25rem', fontWeight: 600, color: 'var(--color-rose-950)' }}>
                        {p.full_name}
                      </td>
                      <td style={{ padding: '1rem 1.25rem', color: '#6b7280', fontSize: '0.875rem', maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {p.id}
                      </td>
                      <td style={{ padding: '1rem 1.25rem' }}>
                        <span className={`badge ${p.role === 'admin' ? 'badge-rose' : 'badge-gold'}`}>
                          {p.role === 'admin' ? '🛡️ Admin' : '🎓 Estudiante'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem 1.25rem' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                          {courses.map(c => {
                            const enrolled = userEnrollments.some(e => e.course_id === c.id)
                            return (
                              <button
                                key={c.id}
                                onClick={() => handleEnroll(p.id, c.id, !enrolled)}
                                style={{
                                  padding: '0.25rem 0.7rem',
                                  borderRadius: '9999px',
                                  fontSize: '0.75rem',
                                  fontWeight: 600,
                                  border: 'none',
                                  cursor: 'pointer',
                                  background: enrolled ? '#d1fae5' : '#f3f4f6',
                                  color: enrolled ? '#065f46' : '#9ca3af',
                                  transition: 'all 0.18s',
                                }}
                              >
                                {enrolled ? '✓' : '+'} {c.title}
                              </button>
                            )
                          })}
                        </div>
                      </td>
                      <td style={{ padding: '1rem 1.25rem', color: '#9ca3af', fontSize: '0.8rem' }}>
                        {new Date(p.created_at).toLocaleDateString('es-VE')}
                      </td>
                    </tr>
                  )
                })}
                {profiles.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: '#9ca3af' }}>
                      No hay usuarios registrados aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

