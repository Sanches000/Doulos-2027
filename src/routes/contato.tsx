import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSiteContent } from "@/hooks/useSiteContent";
import { usePageTitle } from "@/hooks/usePageTitle";
import gatheringImage from "@/assets/doulos-2027/community-gathering.jpg";

const schema = z.object({
  name: z.string().trim().min(2, "Nome muito curto").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  message: z.string().trim().min(5, "Mensagem muito curta").max(1000),
});

type ContactContent = {
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  youtube?: string | null;
  map_embed?: string | null;
};

const clean = (value?: string | null) => value?.trim() || "";
const digits = (value: string) => value.replace(/\D/g, "");

export default function ContactPage() {
  usePageTitle("Contato — Comunidade Batista Doulos");
  const { data: contact, isPending, isError } = useSiteContent<ContactContent>("contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const address = clean(contact?.address);
  const phone = clean(contact?.phone);
  const email = clean(contact?.email);
  const whatsapp = clean(contact?.whatsapp);
  const instagram = clean(contact?.instagram);
  const facebook = clean(contact?.facebook);
  const youtube = clean(contact?.youtube);
  const mapEmbed = clean(contact?.map_embed);
  const hasChannels = Boolean(
    address || phone || email || whatsapp || instagram || facebook || youtube,
  );
  const mapHref = address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : "";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Confira os dados informados.");
      return;
    }
    if (!whatsapp) {
      toast.error("O WhatsApp ainda não está configurado. Use outro canal de contato disponível.");
      return;
    }

    setSending(true);
    const text = `Olá! Meu nome é ${result.data.name} (${result.data.email}). ${result.data.message}`;
    const target = `https://wa.me/${digits(whatsapp)}?text=${encodeURIComponent(text)}`;
    const opened = window.open(target, "_blank", "noopener,noreferrer");
    setSending(false);
    if (!opened) {
      toast.error(
        "O navegador bloqueou a abertura do WhatsApp. Permita pop-ups e tente novamente.",
      );
      return;
    }
    toast.success("Mensagem preparada no WhatsApp. Revise e envie por lá.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#07111f] text-white sm:min-h-[100svh]">
        <img
          src={gatheringImage}
          alt="Pessoas reunidas em conversa e comunhão"
          className="home-hero__image absolute inset-0 h-full w-full object-cover object-[58%_center]"
          fetchPriority="high"
          decoding="async"
        />
        <div className="home-hero__overlay absolute inset-0" aria-hidden="true" />
        <div
          className="home-hero__edge absolute inset-x-0 bottom-0 z-[1] h-24"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto grid w-full max-w-[90rem] gap-10 px-5 pb-28 pt-36 sm:px-8 sm:pb-32 lg:grid-cols-12 lg:items-end lg:px-12 lg:pb-36">
          <div className="home-hero__copy lg:col-span-8">
            <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-sky-200 sm:text-xs">
              <span className="h-px w-8 bg-sky-200/70" /> Comunidade Batista Doulos
            </p>
            <h1 className="max-w-5xl font-display text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
              Estamos aqui <span className="text-sky-200">para você.</span>
            </h1>
          </div>
          <div className="max-w-xl border-l border-sky-200/50 pl-5 sm:pl-7 lg:col-span-4 lg:justify-self-end">
            <p className="text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Seja para conhecer a comunidade, tirar uma dúvida ou simplesmente conversar, será um
              prazer receber sua mensagem.
            </p>
            <a
              href="#canais"
              className="mt-8 inline-flex min-h-11 items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white"
            >
              Encontre seu canal <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="canais"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="section-kicker text-[#245b85]">Vamos conversar</p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#0b1b2e] sm:text-6xl">
                Um primeiro passo pode começar por aqui.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-8 text-[#52606c]">
                Escolha a forma que for mais confortável. Será bom ouvir você.
              </p>
            </Reveal>
            <div className="lg:col-span-7">
              {isPending ? (
                <div
                  className="grid gap-3 sm:grid-cols-2"
                  aria-label="Carregando canais de contato"
                >
                  {[0, 1, 2, 3].map((item) => (
                    <div key={item} className="h-28 animate-pulse rounded-2xl bg-white/70" />
                  ))}
                </div>
              ) : isError ? (
                <div role="status" className="border-y border-[#cbd1d6] py-8 sm:py-10">
                  <p className="font-display text-2xl font-medium tracking-tight text-[#0b1b2e]">
                    Não foi possível carregar os canais agora.
                  </p>
                  <p className="mt-3 max-w-xl leading-7 text-[#52606c]">
                    Tente novamente mais tarde. Se o formulário estiver disponível, você também pode
                    preparar uma mensagem por lá.
                  </p>
                </div>
              ) : hasChannels ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {whatsapp && (
                    <ChannelLink
                      href={`https://wa.me/${digits(whatsapp)}`}
                      icon={<Send size={19} />}
                      label="WhatsApp"
                      detail="Converse com a comunidade"
                      external
                    />
                  )}
                  {phone && (
                    <ChannelLink
                      href={`tel:${digits(phone)}`}
                      icon={<Phone size={19} />}
                      label="Telefone"
                      detail={phone}
                    />
                  )}
                  {email && (
                    <ChannelLink
                      href={`mailto:${email}`}
                      icon={<Mail size={19} />}
                      label="E-mail"
                      detail={email}
                    />
                  )}
                  {instagram && (
                    <ChannelLink
                      href={instagram}
                      icon={<Instagram size={19} />}
                      label="Instagram"
                      detail="Acompanhe a comunidade"
                      external
                    />
                  )}
                  {facebook && (
                    <ChannelLink
                      href={facebook}
                      icon={<Facebook size={19} />}
                      label="Facebook"
                      detail="Encontre a Doulos"
                      external
                    />
                  )}
                  {youtube && (
                    <ChannelLink
                      href={youtube}
                      icon={<Youtube size={19} />}
                      label="YouTube"
                      detail="Assista e acompanhe"
                      external
                    />
                  )}
                  {address && (
                    <ChannelLink
                      href={mapHref}
                      icon={<MapPin size={19} />}
                      label="Endereço"
                      detail={address}
                      external
                      className="sm:col-span-2"
                    />
                  )}
                </div>
              ) : (
                <div className="border-y border-[#cbd1d6] py-8 sm:py-10">
                  <p className="font-display text-2xl font-medium tracking-tight text-[#0b1b2e]">
                    Os canais de contato serão exibidos aqui.
                  </p>
                  <p className="mt-3 max-w-xl leading-7 text-[#52606c]">
                    Enquanto isso, você pode nos escrever pelo formulário abaixo. Ele abre o
                    WhatsApp quando esse canal estiver configurado.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-5">
            <p className="section-kicker text-[#245b85]">Estamos ouvindo</p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#0b1b2e] sm:text-6xl">
              Como podemos ajudar?
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-[#52606c]">
              Deixe sua mensagem. Ela será preparada no WhatsApp para você revisar e enviar.
            </p>
            {!isPending && !whatsapp && (
              <p className="mt-6 border-l-2 border-[#7da8c5] pl-4 text-sm leading-6 text-[#52606c]">
                O envio pelo formulário ficará disponível quando o WhatsApp for configurado. Você
                ainda pode usar os outros canais cadastrados acima.
              </p>
            )}
          </Reveal>
          <Reveal className="lg:col-span-7" delay={100}>
            <form onSubmit={onSubmit} className="space-y-6" aria-busy={sending}>
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-[#253547]">
                  Seu nome
                </Label>
                <Input
                  id="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  required
                  minLength={2}
                  maxLength={100}
                  className="mt-2 min-h-12 rounded-xl border-[#d5dbe0] bg-[#f7f8f9] px-4 text-base focus-visible:ring-[#5884a5]"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-[#253547]">
                  Seu e-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  required
                  maxLength={255}
                  className="mt-2 min-h-12 rounded-xl border-[#d5dbe0] bg-[#f7f8f9] px-4 text-base focus-visible:ring-[#5884a5]"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-sm font-medium text-[#253547]">
                  Sua mensagem
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  required
                  minLength={5}
                  maxLength={1000}
                  className="mt-2 resize-y rounded-xl border-[#d5dbe0] bg-[#f7f8f9] px-4 py-3 text-base focus-visible:ring-[#5884a5]"
                />
                <p className="mt-2 text-right text-xs text-[#77838d]">{form.message.length}/1000</p>
              </div>
              <Button
                type="submit"
                disabled={sending || isPending || !whatsapp}
                className="min-h-12 w-full rounded-full bg-[#0b1b2e] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#163955] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                <Send size={16} className="mr-3" />{" "}
                {sending ? "Preparando mensagem…" : "Continuar pelo WhatsApp"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>

      {(address || mapEmbed) && (
        <section className="bg-[#0b1b2e] py-20 text-white sm:py-28 lg:py-32">
          <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12">
            <Reveal className="lg:col-span-5">
              <p className="section-kicker text-sky-200">Nossa localização</p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">
                Será bom encontrar você.
              </h2>
              {address && (
                <p className="mt-7 max-w-lg text-base leading-8 text-white/70">{address}</p>
              )}
              {address && (
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-sky-200 hover:text-sky-100"
                >
                  Abrir no mapa <ArrowUpRight size={15} className="ml-3" />
                </a>
              )}
            </Reveal>
            {mapEmbed && (
              <Reveal
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 lg:col-span-7"
                delay={100}
              >
                <div className="aspect-[4/3] sm:aspect-[16/9]">
                  <iframe
                    src={mapEmbed}
                    className="h-full w-full border-0 grayscale-[0.25]"
                    loading="lazy"
                    title="Mapa da Comunidade Batista Doulos"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      <section className="relative isolate overflow-hidden bg-[#f4f5f7] py-20 text-[#0b1b2e] sm:py-28 lg:py-32">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <Reveal>
            <p className="section-kicker text-[#245b85]">Um lugar à mesa</p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Será muito bom receber você.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Button
              asChild
              className="min-h-12 rounded-full bg-[#0b1b2e] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#163955]"
            >
              <Link to="/cultos">
                Conheça nossos cultos <ArrowRight className="ml-3" size={16} />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}

function ChannelLink({
  href,
  icon,
  label,
  detail,
  external = false,
  className = "",
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  detail: string;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`group flex min-h-28 items-center gap-4 border-b border-[#cbd1d6] py-5 transition-colors hover:border-[#5c86a5] ${className}`}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e6edf2] text-[#245b85] transition-colors group-hover:bg-[#d3e4ef]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.17em] text-[#60717f]">
          {label}
        </span>
        <span className="mt-2 block break-words text-base leading-6 text-[#17283a]">{detail}</span>
      </span>
      <ArrowUpRight
        size={17}
        className="shrink-0 text-[#8b9aa6] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#245b85]"
      />
    </a>
  );
}
