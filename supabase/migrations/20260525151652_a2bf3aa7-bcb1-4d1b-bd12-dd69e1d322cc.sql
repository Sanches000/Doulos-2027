
-- 1. Add columns to members
ALTER TABLE public.members
  ADD COLUMN IF NOT EXISTS photo_url text,
  ADD COLUMN IF NOT EXISTS display_id integer;

-- 2. Function to recompute display_id ordering by created_at
CREATE OR REPLACE FUNCTION public.recompute_members_display_id()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  WITH ranked AS (
    SELECT id, ROW_NUMBER() OVER (ORDER BY created_at ASC, id ASC) AS rn
    FROM public.members
  )
  UPDATE public.members m
  SET display_id = r.rn
  FROM ranked r
  WHERE m.id = r.id AND (m.display_id IS DISTINCT FROM r.rn);
END;
$$;

-- 3. Trigger function
CREATE OR REPLACE FUNCTION public.members_renumber_trigger()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.recompute_members_display_id();
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS members_renumber_after_delete ON public.members;
CREATE TRIGGER members_renumber_after_delete
AFTER DELETE ON public.members
FOR EACH STATEMENT
EXECUTE FUNCTION public.members_renumber_trigger();

DROP TRIGGER IF EXISTS members_renumber_after_insert ON public.members;
CREATE TRIGGER members_renumber_after_insert
AFTER INSERT ON public.members
FOR EACH STATEMENT
EXECUTE FUNCTION public.members_renumber_trigger();

-- 4. Initial recompute
SELECT public.recompute_members_display_id();

-- 5. Member photos bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('member-photos', 'member-photos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read member photos" ON storage.objects;
CREATE POLICY "Public read member photos"
ON storage.objects FOR SELECT
USING (bucket_id = 'member-photos');

DROP POLICY IF EXISTS "Public upload member photos" ON storage.objects;
CREATE POLICY "Public upload member photos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'member-photos');

DROP POLICY IF EXISTS "Auth update member photos" ON storage.objects;
CREATE POLICY "Auth update member photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'member-photos')
WITH CHECK (bucket_id = 'member-photos');

DROP POLICY IF EXISTS "Auth delete member photos" ON storage.objects;
CREATE POLICY "Auth delete member photos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'member-photos');
