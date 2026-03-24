import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

interface RouteContext {
  params: Promise<{ lessonId: string }>
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { lessonId } = await params

  // Verify user session
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  // Get lesson + verify the user is enrolled in the course
  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, content_url, content_type, course_id')
    .eq('id', lessonId)
    .eq('content_type', 'file')
    .single()

  if (!lesson) {
    return NextResponse.json({ error: 'Lección no encontrada' }, { status: 404 })
  }

  // Verify enrollment
  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('course_id')
    .eq('user_id', user.id)
    .eq('course_id', lesson.course_id)
    .single()

  if (!enrollment) {
    return NextResponse.json({ error: 'Sin acceso a este curso' }, { status: 403 })
  }

  // Generate a signed URL (1 hour expiry)
  const adminSupabase = createAdminClient()
  const filePath = lesson.content_url.replace(/.*\/storage\/v1\/object\/public\/course-files\//, '')

  const { data: signedUrl, error } = await adminSupabase.storage
    .from('course-files')
    .createSignedUrl(filePath, 3600)

  if (error || !signedUrl) {
    return NextResponse.json({ error: 'No se pudo generar el enlace de descarga' }, { status: 500 })
  }

  return NextResponse.redirect(signedUrl.signedUrl)
}
