import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, CreditCard, Heart } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import { usePageTitle } from "@/hooks/usePageTitle";
import gatheringImage from "@/assets/doulos-2027/community-gathering.jpg";

type DonationContent = {
  pix_key?: string | null;
  bank_info?: string | null;
  message?: string | null;
};

export default function DonationsPage() {
  usePageTitle("Doações — Comunidade Batista Doulos");
  const { data, isPending } = useSiteContent<DonationContent>("donations");
  const [copied, setCopied] = useState(false);
  const pixKey = data?.pix_key?.trim();
  const bankInfo = data?.bank_info?.trim();
  const message =
    data?.message?.trim() ||
    "Contribuir é uma expressão de gratidão e uma forma de participar daquilo que Deus está realizando por meio da igreja.";

  const copyPix = async () => {
    if (!pixKey) return;
    try {
      await navigator.clipboard.writeText(pixKey);
      setCopied(true);
      toast.success("Chave Pix copiada.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Não foi possível copiar. Você pode selecionar a chave e copiá-la manualmente.");
    }
  };

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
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
        <div className="relative z-10 mx-auto w-full max-w-[90rem] px-5 pb-28 pt-36 sm:px-8 sm:pb-32 lg:px-12 lg:pb-36 lg:pt-44">
          <div className="home-hero__copy max-w-6xl">
            <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-sky-200 sm:text-xs">
              <span className="h-px w-8 bg-sky-200/70" /> Gratidão · Generosidade · Propósito
            </p>
            <h1 className="max-w-6xl font-display text-[clamp(2.8rem,11vw,9rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
              Generosidade
              <br />
              que <span className="text-sky-200">transforma.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 sm:mt-9 sm:text-lg sm:leading-8">
              {message}
            </p>
            <Button
              asChild
              className="mt-8 min-h-12 rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:mt-10 sm:min-h-14"
            >
              <a href="#contribuir">
                Como contribuir <ArrowRight className="ml-3" size={16} />
              </a>
            </Button>
          </div>
          <a
            href="#proposito"
            className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
          >
            Saiba mais <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section
        id="proposito"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-7">
            <p className="section-kicker text-[#245b85]">O propósito de contribuir</p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#0b1b2e] sm:text-6xl lg:text-7xl">
              Participar da missão. <span className="text-[#416f91]">Caminhar em comunidade.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52606c] sm:mt-9 sm:text-lg">
              Cada contribuição representa mais do que um recurso. É uma expressão de fé,
              compromisso e participação na missão de levar o Evangelho, servir pessoas e fortalecer
              a comunidade.
            </p>
          </Reveal>
          <Reveal className="relative lg:col-span-5" delay={100}>
            <div className="relative aspect-[5/4] overflow-hidden bg-[#d6dee3]">
              <img
                src={gatheringImage}
                alt="Membros da comunidade compartilhando um momento de convivência"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/55 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/85 sm:bottom-7 sm:left-7">
                Comunidade · imagem provisória
              </span>
            </div>
            <div className="absolute -bottom-4 -right-3 hidden h-24 w-24 border-b border-r border-[#0c2340]/25 sm:block" />
          </Reveal>
        </div>
      </section>

      <section
        id="contribuir"
        className="scroll-mt-20 bg-white py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 grid gap-5 border-b border-[#101b2a]/15 pb-8 sm:mb-14 sm:pb-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="section-kicker text-[#245b85]">Formas de contribuir</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Contribua com <span className="text-[#416f91]">confiança.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#64717d] sm:text-base lg:justify-self-end">
              Utilize somente os dados de contribuição publicados pela igreja.
            </p>
          </Reveal>

          {isPending ? (
            <div
              className="grid gap-5 border-y border-[#101b2e]/15 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16"
              role="status"
              aria-label="Carregando formas de contribuição"
            >
              <div className="h-44 animate-pulse bg-[#e6ebee] sm:h-52 lg:col-span-6" />
              <div className="space-y-5 lg:col-span-6">
                <div className="h-3 w-24 animate-pulse bg-[#e2e7ea]" />
                <div className="h-10 max-w-lg animate-pulse bg-[#e2e7ea] sm:h-14" />
                <div className="h-4 max-w-md animate-pulse bg-[#e2e7ea]" />
              </div>
            </div>
          ) : pixKey || bankInfo ? (
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
              {pixKey && (
                <Reveal className={bankInfo ? "lg:col-span-7" : "lg:col-span-8"}>
                  <article className="h-full bg-[#0b1b2e] p-6 text-white sm:p-9 lg:p-10">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center border border-sky-200/30 bg-white/[0.06] text-sky-200">
                        <Heart size={21} />
                      </span>
                      <div>
                        <p className="section-kicker text-sky-200">Contribuição via Pix</p>
                        <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
                          Chave Pix
                        </h3>
                      </div>
                    </div>
                    <p className="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-white/55">
                      Chave cadastrada pela igreja
                    </p>
                    <code className="mt-3 block break-all border-y border-white/15 py-4 font-mono text-base leading-7 text-white sm:text-lg">
                      {pixKey}
                    </code>
                    <Button
                      onClick={copyPix}
                      className="mt-6 min-h-12 w-full rounded-full bg-white px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:w-auto"
                    >
                      {copied ? (
                        <Check size={16} className="mr-2" />
                      ) : (
                        <Copy size={16} className="mr-2" />
                      )}
                      {copied ? "Chave copiada" : "Copiar chave Pix"}
                    </Button>
                  </article>
                </Reveal>
              )}
              {bankInfo && (
                <Reveal className={pixKey ? "lg:col-span-5" : "lg:col-span-8"} delay={80}>
                  <article className="h-full border border-[#101b2a]/15 bg-[#f4f5f7] p-6 sm:p-9 lg:p-10">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center border border-[#416f91]/20 bg-white text-[#416f91]">
                        <CreditCard size={21} />
                      </span>
                      <div>
                        <p className="section-kicker text-[#416f91]">Outra forma de contribuir</p>
                        <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.035em] text-[#0b1b2e] sm:text-3xl">
                          Transferência bancária
                        </h3>
                      </div>
                    </div>
                    <p className="mt-8 whitespace-pre-wrap break-words text-sm leading-7 text-[#52606c] sm:text-base">
                      {bankInfo}
                    </p>
                  </article>
                </Reveal>
              )}
            </div>
          ) : (
            <Reveal>
              <div className="grid gap-8 border-y border-[#101b2a]/15 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16">
                <div className="relative flex aspect-[5/3] items-center justify-center overflow-hidden bg-[#e6ebee] sm:aspect-[16/7] lg:col-span-5 lg:aspect-[4/3]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(116,168,197,0.34),transparent_37%),linear-gradient(145deg,#eaf0f3,#cbd7df)]" />
                  <Heart size={48} strokeWidth={1} className="relative text-[#47677e]/65" />
                </div>
                <div className="lg:col-span-7">
                  <p className="section-kicker text-[#416f91]">Informações de contribuição</p>
                  <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0b1b2e] sm:text-5xl">
                    Os dados serão compartilhados por aqui.
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#64717d] sm:mt-7 sm:text-base sm:leading-8">
                    No momento, não há formas de contribuição cadastradas. Para saber mais, entre em
                    contato com a comunidade.
                  </p>
                  <Link
                    to="/contato"
                    className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-[#0b1b2e]/25 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1b2e] transition-colors hover:border-[#0b1b2e]"
                  >
                    Entre em contato
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-[#f4f5f7] py-12 text-[#101b2a] sm:py-16">
        <Reveal className="mx-auto flex max-w-[90rem] flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p className="max-w-3xl font-display text-xl font-medium leading-snug tracking-[-0.025em] sm:text-2xl">
            “Cada um dê conforme propôs no coração, com alegria.”
            <span className="mt-2 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#71808c]">
              2 Coríntios 9:7
            </span>
          </p>
          <Heart size={22} strokeWidth={1.4} className="hidden shrink-0 text-[#416f91] md:block" />
        </Reveal>
      </section>

      <section className="relative isolate overflow-hidden bg-[#07111f] py-16 text-white sm:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(136,190,219,0.16),transparent_44%)]" />
        <Reveal className="mx-auto grid max-w-[90rem] gap-6 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12">
          <div>
            <p className="section-kicker mb-3 text-sky-200">Nossa comunidade</p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Obrigado por fazer parte dessa missão.
            </h2>
          </div>
          <Button
            asChild
            className="group min-h-12 w-full rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:w-auto sm:min-h-14"
          >
            <Link to="/cultos">
              Conheça nossos cultos
              <ArrowUpRight
                size={17}
                className="ml-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </Reveal>
      </section>
    </Layout>
  );
}
