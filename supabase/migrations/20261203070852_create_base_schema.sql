/*
# Career Path — base schema

1. Purpose
   Creates the initial database for the Career Path university career-guidance app.
   Tables mirror the in-app data model (careers, blog posts, students, counselors,
   appointments, saved careers, assessments, website content, settings) so the app
   can move from in-memory demo data to persistent storage.

2. New Tables
   - `careers` — career library entries (title, category, description, skills, etc.).
   - `blog_posts` — blog articles shown on the public Blog pages.
   - `students` — student records (name, email, education level, join date, counters).
   - `counselors` — counselor records (name, email, specialisation, office, availability, status).
   - `appointments` — counseling requests linking a student to a counselor with a workflow status.
   - `saved_careers` — careers a student has saved, with an optional note (unique per student/career).
   - `assessments` — assessment definitions (interests, skills, education) per student with progress.
   - `assessment_results` — per-student interest/skill scores used by rule-based matching.
   - `content_items` — website content managed by admins (page text, announcements, blog post drafts).
   - `settings` — key/value application settings for the admin settings page.

3. Columns and conventions
   - All ids are `uuid` with `gen_random_uuid()` defaults except `careers` and `blog_posts`,
     which use stable text slugs ('software-developer') so existing app links keep working.
   - Array columns (skills, abilities, responsibilities, opportunities, related_ids, content)
     use Postgres `text[]`.
   - Foreign keys: appointments reference students/counselors; saved_careers and assessments
     reference students; assessment_results reference assessments.
   - Timestamps: `created_at`/`updated_at` timestamptz defaults.

4. Indexes
   - Foreign key columns and frequently filtered columns (status, category) are indexed.

5. Security
   - Row Level Security enabled on every table.
   - This app currently has no real sign-in (demo role buttons), so policies allow
     `anon` + `authenticated` CRUD — the data is intentionally shared app data.
     Student-scoped personal rows (saved_careers, assessments, assessment_results)
     are still writable by all demo roles because the app has no authenticated identity yet.
   - Explicit GRANTs to `anon` and `authenticated` for the verbs the app uses.
*/

-- ============================================================
-- Careers
-- ============================================================
CREATE TABLE IF NOT EXISTS careers (
  id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL CHECK (category IN ('Technology', 'Engineering', 'Business', 'Healthcare', 'Education')),
  short_description text NOT NULL,
  overview text NOT NULL,
  education text NOT NULL,
  skills text[] NOT NULL DEFAULT '{}',
  abilities text[] NOT NULL DEFAULT '{}',
  responsibilities text[] NOT NULL DEFAULT '{}',
  opportunities text[] NOT NULL DEFAULT '{}',
  related_ids text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Blog posts
-- ============================================================
CREATE TABLE IF NOT EXISTS blog_posts (
  id text PRIMARY KEY,
  category text NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL,
  date text NOT NULL,
  read_time text NOT NULL,
  accent text NOT NULL,
  content text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Students
-- ============================================================
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  education text NOT NULL DEFAULT '',
  joined date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Counselors
-- ============================================================
CREATE TABLE IF NOT EXISTS counselors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  specialisation text NOT NULL DEFAULT '',
  office text NOT NULL DEFAULT '',
  availability text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'On leave')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Appointments
-- ============================================================
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  counselor_id uuid NOT NULL REFERENCES counselors(id) ON DELETE CASCADE,
  topic text NOT NULL,
  preferred_date date NOT NULL,
  preferred_slot text NOT NULL,
  mode text NOT NULL DEFAULT 'In person' CHECK (mode IN ('In person', 'Online')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'completed', 'cancelled')),
  note text NOT NULL DEFAULT '',
  request_number integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Saved careers
-- ============================================================
CREATE TABLE IF NOT EXISTS saved_careers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  career_id text NOT NULL REFERENCES careers(id) ON DELETE CASCADE,
  note text NOT NULL DEFAULT '',
  saved_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, career_id)
);

-- ============================================================
-- Assessments
-- ============================================================
CREATE TABLE IF NOT EXISTS assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  slug text NOT NULL CHECK (slug IN ('interests', 'skills', 'education')),
  status text NOT NULL DEFAULT 'not-started' CHECK (status IN ('not-started', 'in-progress', 'completed')),
  questions integer NOT NULL DEFAULT 0,
  answered integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (student_id, slug)
);

-- ============================================================
-- Assessment results (interests and skills used by matching)
-- ============================================================
CREATE TABLE IF NOT EXISTS assessment_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('interest', 'skill')),
  label text NOT NULL,
  score integer,
  level text CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Website content items (admin-managed)
-- ============================================================
CREATE TABLE IF NOT EXISTS content_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  type text NOT NULL CHECK (type IN ('Page text', 'Announcement', 'Blog post')),
  status text NOT NULL DEFAULT 'Draft' CHECK (status IN ('Published', 'Draft')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Settings (key/value)
-- ============================================================
CREATE TABLE IF NOT EXISTS settings (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_appointments_student ON appointments(student_id);
CREATE INDEX IF NOT EXISTS idx_appointments_counselor ON appointments(counselor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_saved_careers_student ON saved_careers(student_id);
CREATE INDEX IF NOT EXISTS idx_assessments_student ON assessments(student_id);
CREATE INDEX IF NOT EXISTS idx_assessment_results_student ON assessment_results(student_id);
CREATE INDEX IF NOT EXISTS idx_careers_category ON careers(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);

-- ============================================================
-- Row Level Security
-- ============================================================
ALTER TABLE careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE counselors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Shared app data (demo app has no authenticated identity yet):
-- anon + authenticated can read and manage rows.
DROP POLICY IF EXISTS "careers_select" ON careers;
CREATE POLICY "careers_select" ON careers FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "careers_insert" ON careers;
CREATE POLICY "careers_insert" ON careers FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "careers_update" ON careers;
CREATE POLICY "careers_update" ON careers FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "careers_delete" ON careers;
CREATE POLICY "careers_delete" ON careers FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "blog_posts_select" ON blog_posts;
CREATE POLICY "blog_posts_select" ON blog_posts FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "blog_posts_insert" ON blog_posts;
CREATE POLICY "blog_posts_insert" ON blog_posts FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "blog_posts_update" ON blog_posts;
CREATE POLICY "blog_posts_update" ON blog_posts FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "blog_posts_delete" ON blog_posts;
CREATE POLICY "blog_posts_delete" ON blog_posts FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "students_select" ON students;
CREATE POLICY "students_select" ON students FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "students_insert" ON students;
CREATE POLICY "students_insert" ON students FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "students_update" ON students;
CREATE POLICY "students_update" ON students FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "students_delete" ON students;
CREATE POLICY "students_delete" ON students FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "counselors_select" ON counselors;
CREATE POLICY "counselors_select" ON counselors FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "counselors_insert" ON counselors;
CREATE POLICY "counselors_insert" ON counselors FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "counselors_update" ON counselors;
CREATE POLICY "counselors_update" ON counselors FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "counselors_delete" ON counselors;
CREATE POLICY "counselors_delete" ON counselors FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "appointments_select" ON appointments;
CREATE POLICY "appointments_select" ON appointments FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "appointments_insert" ON appointments;
CREATE POLICY "appointments_insert" ON appointments FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "appointments_update" ON appointments;
CREATE POLICY "appointments_update" ON appointments FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "appointments_delete" ON appointments;
CREATE POLICY "appointments_delete" ON appointments FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "saved_careers_select" ON saved_careers;
CREATE POLICY "saved_careers_select" ON saved_careers FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "saved_careers_insert" ON saved_careers;
CREATE POLICY "saved_careers_insert" ON saved_careers FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "saved_careers_update" ON saved_careers;
CREATE POLICY "saved_careers_update" ON saved_careers FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "saved_careers_delete" ON saved_careers;
CREATE POLICY "saved_careers_delete" ON saved_careers FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "assessments_select" ON assessments;
CREATE POLICY "assessments_select" ON assessments FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "assessments_insert" ON assessments;
CREATE POLICY "assessments_insert" ON assessments FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "assessments_update" ON assessments;
CREATE POLICY "assessments_update" ON assessments FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "assessments_delete" ON assessments;
CREATE POLICY "assessments_delete" ON assessments FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "assessment_results_select" ON assessment_results;
CREATE POLICY "assessment_results_select" ON assessment_results FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "assessment_results_insert" ON assessment_results;
CREATE POLICY "assessment_results_insert" ON assessment_results FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "assessment_results_update" ON assessment_results;
CREATE POLICY "assessment_results_update" ON assessment_results FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "assessment_results_delete" ON assessment_results;
CREATE POLICY "assessment_results_delete" ON assessment_results FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "content_items_select" ON content_items;
CREATE POLICY "content_items_select" ON content_items FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "content_items_insert" ON content_items;
CREATE POLICY "content_items_insert" ON content_items FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "content_items_update" ON content_items;
CREATE POLICY "content_items_update" ON content_items FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "content_items_delete" ON content_items;
CREATE POLICY "content_items_delete" ON content_items FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "settings_select" ON settings;
CREATE POLICY "settings_select" ON settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "settings_insert" ON settings;
CREATE POLICY "settings_insert" ON settings FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "settings_update" ON settings;
CREATE POLICY "settings_update" ON settings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "settings_delete" ON settings;
CREATE POLICY "settings_delete" ON settings FOR DELETE TO anon, authenticated USING (true);

-- ============================================================
-- Grants (Data API access)
-- ============================================================
GRANT SELECT, INSERT, UPDATE, DELETE ON careers TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON blog_posts TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON students TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON counselors TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON appointments TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON saved_careers TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON assessments TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON assessment_results TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON content_items TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON settings TO anon, authenticated;
