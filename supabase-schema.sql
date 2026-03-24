-- ============================================================
-- CRISSTORE – Supabase SQL Schema
-- Ejecuta esto en: supabase.com → tu proyecto → SQL Editor
-- ============================================================

-- ── 1. PROFILES ──────────────────────────────────────────────
-- Extiende la tabla auth.users nativa de Supabase
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT NOT NULL DEFAULT '',
  role        TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('admin', 'student')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-crear perfil cuando se registra un usuario
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ── 2. COURSES ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.courses (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 3. LESSONS ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.lessons (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id    UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'text' CHECK (content_type IN ('video', 'text', 'file')),
  content_url  TEXT DEFAULT NULL,   -- URL del video (Cloudflare Stream) o del archivo
  body_html    TEXT DEFAULT NULL,   -- Contenido HTML para lecciones de tipo "text"
  "order"      INT  NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 4. ENROLLMENTS ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.enrollments (
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id  UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, course_id)
);

-- ── 5. ROW LEVEL SECURITY (RLS) ──────────────────────────────
ALTER TABLE public.profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Usuarios leen su propio perfil"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admin lee todos los perfiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admin actualiza perfiles"
  ON public.profiles FOR UPDATE
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- COURSES (todos los autenticados pueden ver cursos)
CREATE POLICY "Autenticados ven cursos"
  ON public.courses FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "Admin gestiona cursos"
  ON public.courses FOR ALL
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- LESSONS (solo estudiantes enrolados + admins)
CREATE POLICY "Estudiantes ven lecciones de cursos enrolados"
  ON public.lessons FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.enrollments e
      WHERE e.user_id = auth.uid() AND e.course_id = lessons.course_id
    )
    OR
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admin gestiona lecciones"
  ON public.lessons FOR ALL
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- ENROLLMENTS
CREATE POLICY "Usuarios ven sus enrollments"
  ON public.enrollments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admin ve todos los enrollments"
  ON public.enrollments FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

CREATE POLICY "Admin gestiona enrollments"
  ON public.enrollments FOR ALL
  USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- ── 6. STORAGE BUCKET ────────────────────────────────────────
-- Crea el bucket para archivos de curso (privado)
INSERT INTO storage.buckets (id, name, public)
VALUES ('course-files', 'course-files', false)
ON CONFLICT DO NOTHING;

-- Solo admins pueden subir archivos
CREATE POLICY "Admin sube archivos de curso"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'course-files' AND
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- Solo estudiantes enrolados pueden leer (via signed URL en el API)
CREATE POLICY "Acceso a archivos via signed URL"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'course-files');

-- ── 7. DATOS INICIALES DE EJEMPLO ────────────────────────────
-- Descomentar para crear tu primer curso de prueba:
/*
INSERT INTO public.courses (title, description) VALUES
('Curso de Flores Eternas', 'Aprende a crear hermosos arreglos de flores preservadas desde cero.')
RETURNING id;

-- Reemplaza <COURSE_ID> con el UUID del curso creado arriba
INSERT INTO public.lessons (course_id, title, content_type, content_url, "order", is_published) VALUES
('<COURSE_ID>', 'Bienvenida al curso', 'video', 'https://iframe.videodelivery.net/TU_VIDEO_ID', 1, true),
('<COURSE_ID>', 'Lista de materiales', 'file', '', 2, true),
('<COURSE_ID>', 'Tu primer arreglo', 'text', null, 3, true);
*/
