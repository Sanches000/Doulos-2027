
-- Members table
CREATE TABLE public.members (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  marital_status TEXT NOT NULL CHECK (marital_status IN ('Solteiro(a)','Casado(a)')),
  address TEXT NOT NULL,
  email TEXT NOT NULL,
  birthday DATE NOT NULL,
  nationality TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert members" ON public.members FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Auth read members" ON public.members FOR SELECT TO authenticated USING (true);
CREATE POLICY "Auth update members" ON public.members FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth delete members" ON public.members FOR DELETE TO authenticated USING (true);

CREATE TRIGGER set_members_updated_at BEFORE UPDATE ON public.members
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Photo albums
CREATE TABLE public.photo_albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  album_date DATE NOT NULL DEFAULT CURRENT_DATE,
  cover_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.photo_albums ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read albums" ON public.photo_albums FOR SELECT USING (true);
CREATE POLICY "Auth all albums" ON public.photo_albums FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TRIGGER set_albums_updated_at BEFORE UPDATE ON public.photo_albums
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Album photos
CREATE TABLE public.album_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID NOT NULL REFERENCES public.photo_albums(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_album_photos_album ON public.album_photos(album_id);
ALTER TABLE public.album_photos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read album_photos" ON public.album_photos FOR SELECT USING (true);
CREATE POLICY "Auth all album_photos" ON public.album_photos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Storage bucket for album photos
INSERT INTO storage.buckets (id, name, public) VALUES ('album-photos', 'album-photos', true)
  ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read album-photos bucket" ON storage.objects FOR SELECT USING (bucket_id = 'album-photos');
CREATE POLICY "Auth upload album-photos" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'album-photos');
CREATE POLICY "Auth update album-photos" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'album-photos');
CREATE POLICY "Auth delete album-photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'album-photos');
