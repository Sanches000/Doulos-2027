
-- Roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Editable text/key-value content
CREATE TABLE public.site_content (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read site_content" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "Admins manage site_content" ON public.site_content FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Leaders
CREATE TABLE public.leaders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.leaders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read leaders" ON public.leaders FOR SELECT USING (true);
CREATE POLICY "Admins manage leaders" ON public.leaders FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Ministries
CREATE TABLE public.ministries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.ministries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read ministries" ON public.ministries FOR SELECT USING (true);
CREATE POLICY "Admins manage ministries" ON public.ministries FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Service times
CREATE TABLE public.service_times (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  day TEXT NOT NULL,
  time TEXT NOT NULL,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.service_times ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read service_times" ON public.service_times FOR SELECT USING (true);
CREATE POLICY "Admins manage service_times" ON public.service_times FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- YouTube videos
CREATE TABLE public.videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  youtube_url TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read videos" ON public.videos FOR SELECT USING (true);
CREATE POLICY "Admins manage videos" ON public.videos FOR ALL USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed data
INSERT INTO public.site_content (key, value) VALUES
('contact', '{"address":"São José dos Pinhais, PR","phone":"(41) 99999-9999","email":"contato@cbdoulos.com.br","whatsapp":"5541999999999","instagram":"https://instagram.com","facebook":"https://facebook.com","youtube":"https://youtube.com","map_embed":"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.123!2d-49.20!3d-25.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zU8OjbyBKb3PDqSBkb3MgUGluaGFpcw!5e0!3m2!1spt-BR!2sbr!4v1700000000000"}'::jsonb),
('about', '{"history":"A Comunidade Batista Doulos nasceu em 13 de setembro de 2025 em São José dos Pinhais/PR, com o sonho de ser uma igreja viva, acolhedora e centrada em Cristo.","mission":"Amar a Deus, amar pessoas e servir o próximo com propósito.","vision":"Ser uma comunidade que transforma vidas através do evangelho de Jesus Cristo.","values":"Amor, Palavra, Comunidade, Serviço e Missão."}'::jsonb),
('donations', '{"pix_key":"contato@cbdoulos.com.br","bank_info":"Banco: A definir\nAgência: 0000\nConta: 00000-0","message":"Sua oferta sustenta nossa missão de transformar vidas pelo evangelho."}'::jsonb);

INSERT INTO public.service_times (name, day, time, sort_order) VALUES
('Culto de Celebração', 'Domingo', '18h30', 1),
('Reunião de Oração', 'Quarta-feira', '20h00', 2),
('Grupos Pequenos', 'Sexta-feira', '20h00', 3);

INSERT INTO public.ministries (name, description, icon, sort_order) VALUES
('Louvor e Adoração', 'Conduzindo a igreja em adoração através da música.', 'Music', 1),
('Crianças', 'Plantando a semente do evangelho no coração das crianças.', 'Baby', 2),
('Jovens', 'Discipulando a próxima geração para Cristo.', 'Flame', 3),
('Casais', 'Fortalecendo famílias segundo o coração de Deus.', 'Heart', 4),
('Mulheres', 'Mulheres se edificando umas às outras na fé.', 'Flower2', 5),
('Diaconia', 'Servindo a igreja com excelência e amor.', 'HandHeart', 6);

INSERT INTO public.leaders (name, role, bio, sort_order) VALUES
('Pastor Everton', 'Pastor Titular', 'Líder dedicado ao ensino bíblico e ao cuidado pastoral da comunidade.', 1);
