import { useRef, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Camera, X } from "lucide-react";
import { AuthPageShell, authFieldClassName, authSubmitClassName } from "@/components/AuthPageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { compressImage, ACCEPTED_IMAGE_TYPES } from "@/lib/image";
import { usePageTitle } from "@/hooks/usePageTitle";

const schema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo").max(120),
  phone: z.string().trim().min(8, "Telefone inválido").max(20),
  marital_status: z.enum(["Solteiro(a)", "Casado(a)"], { message: "Selecione o estado civil" }),
  address: z.string().trim().min(5, "Informe o endereço").max(300),
  email: z.string().trim().email("E-mail inválido").max(255),
  birthday: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Informe a data no formato DD/MM/AAAA"),
  nationality: z.string().trim().min(2, "Informe a nacionalidade").max(80),
});

function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 10)
    return d.replace(/(\d{0,2})(\d{0,4})(\d{0,4}).*/, (_m, a, b, c) =>
      [a && `(${a}`, a && a.length === 2 ? ") " : "", b, c && `-${c}`].filter(Boolean).join(""),
    );
  return d.replace(/(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
}

function formatBrazilianDate(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function brazilianDateToIso(value: string) {
  const [day, month, year] = value.split("/");
  if (!day || !month || !year || year.length !== 4) return null;
  const dayNum = Number(day);
  const monthNum = Number(month);
  const yearNum = Number(year);
  const date = new Date(yearNum, monthNum - 1, dayNum);
  if (Number.isNaN(date.getTime())) return null;
  if (
    date.getDate() !== dayNum ||
    date.getMonth() !== monthNum - 1 ||
    date.getFullYear() !== yearNum
  )
    return null;
  return `${year}-${String(monthNum).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
}

export default function MemberRegistration() {
  usePageTitle("Cadastro de Membros — Comunidade Batista Doulos");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    marital_status: "",
    address: "",
    email: "",
    birthday: "",
    nationality: "Brasileira",
  });
  const [photoFile, setPhotoFile] = useState<Blob | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onPickPhoto = async (file: File | undefined) => {
    if (!file) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      return toast.error("Formato inválido. Use JPG, PNG ou WEBP.");
    }
    if (file.size > 10 * 1024 * 1024) {
      return toast.error("Imagem muito grande (máx. 10MB).");
    }
    try {
      const blob = await compressImage(file, { maxSize: 500, quality: 0.85 });
      setPhotoFile(blob);
      if (photoPreview) URL.revokeObjectURL(photoPreview);
      setPhotoPreview(URL.createObjectURL(blob));
    } catch {
      toast.error("Não foi possível processar a imagem.");
    }
  };

  const clearPhoto = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Verifique os dados.");
      return;
    }
    setBusy(true);

    let photo_url: string | null = null;
    if (photoFile) {
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
      const { error: upErr } = await supabase.storage
        .from("member-photos")
        .upload(path, photoFile, { contentType: "image/jpeg", cacheControl: "3600" });
      if (upErr) {
        setBusy(false);
        return toast.error("Falha ao enviar a foto. Tente novamente.");
      }
      photo_url = supabase.storage.from("member-photos").getPublicUrl(path).data.publicUrl;
    }

    const birthdayIso = brazilianDateToIso(result.data.birthday);
    if (!birthdayIso) {
      setBusy(false);
      return toast.error("Data de aniversário inválida. Use DD/MM/AAAA.");
    }
    const { error } = await supabase
      .from("members")
      .insert({ ...result.data, birthday: birthdayIso, photo_url } as never);
    setBusy(false);
    if (error) return toast.error("Não foi possível cadastrar. Tente novamente.");
    setDone(true);
    toast.success("Cadastro realizado com sucesso!");
  };

  return (
    <AuthPageShell
      eyebrow="Cadastro de membros"
      title="Vamos nos conhecer."
      description="Preencha seus dados para fazer parte oficialmente da nossa família. Os campos marcados com * são obrigatórios."
      panelClassName="lg:items-start"
      contentClassName="max-w-3xl"
    >
      {done ? (
        <div role="status" className="border-y border-[#d5dbe0] py-10 text-center sm:py-14">
          <CheckCircle2 size={48} className="mx-auto mb-5 text-[#3e789f]" />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0b1b2e]">
            Cadastro recebido!
          </h2>
          <p className="mt-3 text-[#62707c]">
            Em breve entraremos em contato. Que Deus te abençoe!
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-9" aria-busy={busy}>
          <section
            aria-labelledby="member-photo-heading"
            className="flex flex-col gap-5 border-b border-[#e2e6e9] pb-8 sm:flex-row sm:items-center"
          >
            <div className="relative mx-auto sm:mx-0">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-[#d5dfe6] bg-[#e8eef2] sm:h-28 sm:w-28">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Pré-visualização da foto"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Camera className="text-[#6f8ca1]" size={30} />
                )}
              </div>
              {photoPreview && (
                <button
                  type="button"
                  onClick={clearPhoto}
                  aria-label="Remover foto"
                  className="absolute -right-1 -top-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1b2e] text-white shadow-md transition-colors hover:bg-[#163955]"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              hidden
              onChange={(e) => onPickPhoto(e.target.files?.[0])}
            />
            <div className="text-center sm:text-left">
              <h2 id="member-photo-heading" className="text-sm font-semibold text-[#263748]">
                Foto de perfil <span className="font-normal text-[#78858f]">· opcional</span>
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#77838d]">
                JPG, PNG ou WEBP — redimensionada automaticamente.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => fileRef.current?.click()}
                className="mt-3 min-h-11 rounded-full border-[#cbd5dc] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#20374b] hover:bg-[#edf2f5]"
              >
                {photoPreview ? "Trocar foto" : "Adicionar foto"}
              </Button>
            </div>
          </section>

          <section aria-labelledby="member-personal-heading" className="space-y-5">
            <div className="border-b border-[#e2e6e9] pb-3">
              <h2
                id="member-personal-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#0b1b2e]"
              >
                Sobre você
              </h2>
              <p className="mt-1 text-sm text-[#77838d]">Seus dados pessoais e de identificação.</p>
            </div>
            <div>
              <Label htmlFor="name">Nome completo *</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                maxLength={120}
                autoComplete="name"
                className={authFieldClassName}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="marital">Estado civil *</Label>
                <Select
                  value={form.marital_status}
                  onValueChange={(v) => setForm({ ...form, marital_status: v })}
                >
                  <SelectTrigger
                    id="marital"
                    className="mt-2 min-h-12 rounded-xl border-[#d5dbe0] bg-white px-4 text-base focus:ring-[#5884a5]"
                  >
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Solteiro(a)">Solteiro(a)</SelectItem>
                    <SelectItem value="Casado(a)">Casado(a)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="birthday">Aniversário *</Label>
                <Input
                  id="birthday"
                  type="text"
                  inputMode="numeric"
                  autoComplete="bday"
                  placeholder="DD/MM/AAAA"
                  value={form.birthday}
                  onChange={(e) =>
                    setForm({ ...form, birthday: formatBrazilianDate(e.target.value) })
                  }
                  required
                  className={authFieldClassName}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="nationality">Nacionalidade *</Label>
              <Input
                id="nationality"
                value={form.nationality}
                onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                required
                maxLength={80}
                autoComplete="country-name"
                className={authFieldClassName}
              />
            </div>
          </section>

          <section aria-labelledby="member-contact-heading" className="space-y-5">
            <div className="border-b border-[#e2e6e9] pb-3">
              <h2
                id="member-contact-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#0b1b2e]"
              >
                Como falar com você
              </h2>
              <p className="mt-1 text-sm text-[#77838d]">Informações para mantermos contato.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                  placeholder="(00) 00000-0000"
                  required
                  className={authFieldClassName}
                />
              </div>
              <div>
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  maxLength={255}
                  className={authFieldClassName}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Endereço *</Label>
              <Textarea
                id="address"
                rows={3}
                autoComplete="street-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                maxLength={300}
                className="mt-2 resize-y rounded-xl border-[#d5dbe0] bg-white px-4 py-3 text-base focus-visible:ring-[#5884a5]"
              />
            </div>
          </section>
          <Button type="submit" disabled={busy} className={authSubmitClassName}>
            {busy ? "Enviando…" : "Concluir cadastro"}
          </Button>
          <p className="text-center text-xs leading-5 text-[#87929b]">
            Ao concluir, seus dados serão enviados para a equipe da Comunidade Batista Doulos.
          </p>
        </form>
      )}
    </AuthPageShell>
  );
}
