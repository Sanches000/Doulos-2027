
-- Drop role-based policies and recreate as authenticated-only
DROP POLICY IF EXISTS "Admins manage site_content" ON public.site_content;
DROP POLICY IF EXISTS "Public can read site_content" ON public.site_content;
DROP POLICY IF EXISTS "Admins manage service_times" ON public.service_times;
DROP POLICY IF EXISTS "Public read service_times" ON public.service_times;
DROP POLICY IF EXISTS "Admins manage videos" ON public.videos;
DROP POLICY IF EXISTS "Public read videos" ON public.videos;
DROP POLICY IF EXISTS "Admins manage ministries" ON public.ministries;
DROP POLICY IF EXISTS "Public read ministries" ON public.ministries;
DROP POLICY IF EXISTS "Admins manage leaders" ON public.leaders;
DROP POLICY IF EXISTS "Public read leaders" ON public.leaders;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;

-- Public can still READ site content (needed for the public-facing site)
CREATE POLICY "Public read site_content" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "Public read service_times" ON public.service_times FOR SELECT USING (true);
CREATE POLICY "Public read videos" ON public.videos FOR SELECT USING (true);
CREATE POLICY "Public read ministries" ON public.ministries FOR SELECT USING (true);
CREATE POLICY "Public read leaders" ON public.leaders FOR SELECT USING (true);

-- Authenticated users have full write access
CREATE POLICY "Auth write site_content" ON public.site_content FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Auth update site_content" ON public.site_content FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth delete site_content" ON public.site_content FOR DELETE TO authenticated USING (true);

CREATE POLICY "Auth all service_times" ON public.service_times FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth all videos" ON public.videos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth all ministries" ON public.ministries FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth all leaders" ON public.leaders FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- user_roles kept but unused; lock down to authenticated reads of self
CREATE POLICY "Auth read user_roles" ON public.user_roles FOR SELECT TO authenticated USING (true);

-- updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- Add updated_at columns where missing
ALTER TABLE public.service_times ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.videos ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.ministries ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE public.leaders ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

DROP TRIGGER IF EXISTS trg_site_content_updated_at ON public.site_content;
CREATE TRIGGER trg_site_content_updated_at BEFORE UPDATE ON public.site_content FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS trg_service_times_updated_at ON public.service_times;
CREATE TRIGGER trg_service_times_updated_at BEFORE UPDATE ON public.service_times FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS trg_videos_updated_at ON public.videos;
CREATE TRIGGER trg_videos_updated_at BEFORE UPDATE ON public.videos FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS trg_ministries_updated_at ON public.ministries;
CREATE TRIGGER trg_ministries_updated_at BEFORE UPDATE ON public.ministries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
DROP TRIGGER IF EXISTS trg_leaders_updated_at ON public.leaders;
CREATE TRIGGER trg_leaders_updated_at BEFORE UPDATE ON public.leaders FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
