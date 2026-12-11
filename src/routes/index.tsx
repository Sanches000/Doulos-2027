import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Heart,
  MapPin,
  UsersRound,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useSiteContent } from "@/hooks/useSiteContent";
import { usePageTitle } from "@/hooks/usePageTitle";
import { getYouTubeEmbed } from "@/lib/youtube";
import worshipImage from "@/assets/doulos-2027/worship-hero.jpg";
import gatheringImage from "@/assets/doulos-2027/community-gathering.jpg";
import serviceImage from "@/assets/doulos-2027/community-service.jpg";

const values = [
  ["01", "Senhorio de Cristo"],
  ["02", "Fidelidade à Palavra"],
  ["03", "Amor ao Próximo"],
  ["04", "Santidade de Vida"],
  ["05", "Comunhão e Unidade"],
  ["06", "Serviço e Humildade"],
  ["07", "Missão Integral"],
];

const communityLinks = [
  {
    title: "Cultos",
    eyebrow: "Celebração",
    description: "Encontre os horários e acompanhe as mensagens da comunidade.",
    image: worshipImage,
    imageAlt: "Congregação reunida em um culto com iluminação azul",
    to: "/cultos",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    title: "Células",
    eyebrow: "Vida em comunidade",
    description: "Conheça caminhos para caminhar junto e construir relacionamentos.",
    image: gatheringImage,
    imageAlt: "Pessoas conversando em um encontro comunitário",
    to: "/ministerios",
    className: "md:col-span-5",
  },
  {
    title: "Juventude",
    eyebrow: "Gerações",
    description: "Descubra as possibilidades de participação e serviço.",
    image: serviceImage,
    imageAlt: "Pessoas preparando juntas um espaço de encontro",
    to: "/ministerios",
    className: "md:col-span-5",
  },
  {
    title: "Ministérios",
    eyebrow: "Serviço",
    description: "Encontre formas de servir e crescer em família.",
    image: serviceImage,
    imageAlt: "Comunidade preparando uma sala para receber pessoas",
    to: "/ministerios",
    className: "md:col-span-12",
  },
];

type ContactContent = {
  address?: string;
  phone?: string;
  email?: string;
  map_embed?: string;
};

export default function HomePage() {
  const heroImageRef = useRef<HTMLImageElement>(null);

  usePageTitle("Comunidade Batista Doulos — Uma comunidade viva");
  const { data: about } = useSiteContent<{ history?: string }>("about");
  const { data: contact } = useSiteContent<ContactContent>("contact");
  const { data: times } = useQuery({
    queryKey: ["service_times"],
    queryFn: async () =>
      (await supabase.from("service_times").select("*").order("sort_order")).data ?? [],
  });
  const { data: featured } = useQuery({
    queryKey: ["videos", "featured"],
    queryFn: async () => {
      const { data } = await supabase
        .from("videos")
        .select("*")
        .eq("featured", true)
        .order("sort_order")
        .limit(1);
      return data?.[0] ?? null;
    },
  });

  const embed = featured?.youtube_url ? getYouTubeEmbed(featured.youtube_url) : null;
  const hasVisitInfo = Boolean(times?.length || contact?.address);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY * 0.08, 48);
        heroImageRef.current?.style.setProperty("--parallax-offset", `${offset}px`);
      });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
    };
  }, []);

  return (
    <Layout immersiveHeader>
      <>
        <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
          <img
            ref={heroImageRef}
            src={worshipImage}
            alt="Congregação reunida em um culto, vista em silhueta diante do palco"
            className="home-hero__image absolute inset-0 h-full w-full object-cover object-[58%_center]"
            fetchPriority="high"
            decoding="async"
          />
          <div className="home-hero__overlay absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 mx-auto w-full max-w-[90rem] px-5 pb-28 pt-36 sm:px-8 sm:pb-32 lg:px-12 lg:pb-36 lg:pt-44">
            <div className="home-hero__copy max-w-5xl">
              <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-sky-200 sm:text-xs">
                <span className="h-px w-8 bg-sky-200/70" /> Comunidade Batista Doulos
              </p>
              <h1 className="max-w-5xl font-display text-[clamp(2.45rem,10.5vw,8.75rem)] font-semibold uppercase leading-[0.88] tracking-[-0.075em] text-white">
                Uma casa.
                <br />
                Uma família.
                <br />
                <span className="text-sky-200">Um propósito.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:mt-9 sm:text-lg sm:leading-8">
                Um lugar para viver a fé, construir relacionamentos e caminhar juntos em Cristo.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="group min-h-12 rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:min-h-14"
                >
                  <Link to="/contato">
                    Quero conhecer{" "}
                    <ArrowUpRight
                      className="ml-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={17}
                    />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-h-12 rounded-full border-white/35 bg-transparent px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-white hover:bg-white/10 hover:text-white sm:min-h-14"
                >
                  <Link to="/cultos">Nossos cultos</Link>
                </Button>
              </div>
            </div>
            <a
              href="#essencia"
              className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
            >
              Role para descobrir <ArrowDown size={15} />
            </a>
            <span className="absolute bottom-9 left-5 hidden text-[0.62rem] tracking-[0.18em] text-white/45 sm:left-8 sm:block lg:left-12">
              SÃO JOSÉ DOS PINHAIS · PR
            </span>
          </div>
          <div
            className="home-hero__edge absolute inset-x-0 bottom-0 z-[1] h-24"
            aria-hidden="true"
          />
        </section>

        <section id="essencia" className="overflow-hidden bg-[#f5f6f5] py-20 sm:py-28 lg:py-36">
          <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
            <Reveal className="relative lg:col-span-6">
              <div className="relative aspect-[4/5] max-h-[44rem] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
                <img
                  src={gatheringImage}
                  alt="Pessoas reunidas em conversa e comunhão"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/45 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 text-[0.62rem] uppercase tracking-[0.2em] text-white/80 sm:bottom-7 sm:left-7">
                  Comunidade · imagem provisória
                </span>
              </div>
              <div className="absolute -bottom-5 -right-2 hidden h-32 w-32 border-b border-r border-[#0c2340]/25 sm:block lg:-right-5" />
            </Reveal>

            <Reveal className="lg:col-span-6" delay={100}>
              <p className="section-kicker text-[#245b85]">Nossa essência</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#0b1b2e] sm:text-5xl lg:text-6xl">
                Uma fé vivida <span className="text-[#416f91]">em comunidade.</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#52606c] sm:text-lg">
                {about?.history?.trim() ||
                  "Existimos para conhecer a Deus, fazer parte de uma família e impactar pessoas através do amor de Cristo."}
              </p>
              <Link
                to="/sobre"
                className="group mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[#0b1b2e]/25 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1b2e] transition-colors hover:border-[#0b1b2e]"
              >
                Conheça nossa história
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <div className="mt-12 border-t border-[#0b1b2e]/15 pt-7 sm:mt-16">
                <p className="section-kicker text-[#78838d]">Nossos princípios</p>
                <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                  {values.map(([number, value]) => (
                    <li
                      key={value}
                      className="flex min-h-12 items-center gap-4 border-b border-[#0b1b2e]/10 py-3"
                    >
                      <span className="font-mono text-[0.62rem] text-[#7c8a96]">{number}</span>
                      <span className="text-sm font-medium text-[#243547]">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
            <Reveal className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 md:flex-row md:items-end">
              <div>
                <p className="section-kicker text-[#245b85]">Caminhe com a gente</p>
                <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#0b1b2e] sm:text-5xl lg:text-6xl">
                  Nossa comunidade
                  <br className="hidden sm:block" />
                  <span className="text-[#416f91]"> tem lugar para você.</span>
                </h2>
              </div>
              <Link
                to="/ministerios"
                className="group inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1b2e]"
              >
                Conheça os ministérios{" "}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-12 md:auto-rows-[minmax(15rem,1fr)] md:gap-5">
              {communityLinks.map((item, index) => (
                <Reveal key={item.title} className={item.className} delay={index * 70}>
                  <Link
                    to={item.to}
                    className={`community-tile group relative flex min-h-[20rem] h-full overflow-hidden bg-[#0b1b2e] text-white ${index === 0 ? "md:min-h-[31rem]" : "md:min-h-[15rem]"}`}
                    aria-label={`${item.title}: ${item.description}`}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/90 via-[#07111f]/25 to-transparent transition-colors duration-500 group-hover:via-[#07111f]/15" />
                    <div className="relative mt-auto flex w-full items-end justify-between gap-5 p-5 sm:p-7 lg:p-9">
                      <div>
                        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-sky-200">
                          {item.eyebrow}
                        </p>
                        <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-6 text-white/78">
                          {item.description}
                        </p>
                      </div>
                      <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/45 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#07111f]">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {featured?.youtube_url && embed && (
          <section className="bg-[#0b1b2e] py-16 text-white sm:py-24">
            <div className="mx-auto grid max-w-[90rem] items-center gap-9 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
              <Reveal className="lg:col-span-4">
                <p className="section-kicker text-sky-200">Mensagem em destaque</p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                  Uma palavra para caminhar junto.
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/65">{featured.title}</p>
                <Link
                  to="/cultos"
                  className="group mt-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
                >
                  Mais mensagens{" "}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
              <Reveal className="lg:col-span-8" delay={100}>
                <div className="aspect-video overflow-hidden bg-black">
                  <iframe
                    src={embed}
                    title={featured.title ?? "Mensagem em destaque"}
                    allowFullScreen
                    loading="lazy"
                    className="h-full w-full"
                  />
                </div>
              </Reveal>
            </div>
          </section>
        )}

        <section className="relative overflow-hidden bg-[#0b1b2e] py-20 text-white sm:py-28 lg:py-32">
          <div className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-24 top-16 h-[24rem] w-[24rem] rounded-full border border-white/[0.07]" />
          <div className="relative mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
            <Reveal className="lg:col-span-5">
              <p className="section-kicker text-sky-200">Sua primeira visita</p>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Venha como você está.
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-white/65">
                Será uma alegria receber você. Fale com a nossa equipe para se preparar para a
                visita.
              </p>
              <Button
                asChild
                className="group mt-8 min-h-12 rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#07111f] transition-all hover:-translate-y-0.5 hover:bg-sky-100"
              >
                <Link to="/contato">
                  Fale com a gente{" "}
                  <ArrowUpRight
                    className="ml-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    size={17}
                  />
                </Link>
              </Button>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={100}>
              {hasVisitInfo ? (
                <div className="grid gap-px bg-white/15 sm:grid-cols-2">
                  <div className="bg-[#0b1b2e] p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-sky-200">
                      <CalendarDays size={18} />
                      <p className="section-kicker text-sky-200">Cultos</p>
                    </div>
                    {times?.length ? (
                      <ul className="mt-6 space-y-5">
                        {times.map((service) => (
                          <li
                            key={service.id}
                            className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
                          >
                            <p className="font-medium text-white">{service.name}</p>
                            <p className="mt-1 text-sm text-white/60">{service.day}</p>
                            <p className="mt-2 flex items-center gap-2 text-sm text-sky-100">
                              <Clock3 size={14} /> {service.time}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-5 text-sm leading-6 text-white/65">
                        Para confirmar os próximos horários, fale com a nossa equipe.
                      </p>
                    )}
                  </div>
                  <div className="bg-[#0b1b2e] p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-sky-200">
                      <MapPin size={18} />
                      <p className="section-kicker text-sky-200">Localização</p>
                    </div>
                    {contact?.address ? (
                      <p className="mt-6 text-base leading-7 text-white/85">{contact.address}</p>
                    ) : (
                      <p className="mt-6 text-sm leading-6 text-white/65">
                        Entre em contato para receber as informações de localização.
                      </p>
                    )}
                    {contact?.phone && (
                      <p className="mt-4 text-sm text-white/65">{contact.phone}</p>
                    )}
                    {contact?.map_embed && (
                      <div className="mt-6 aspect-[16/10] overflow-hidden border border-white/10">
                        <iframe
                          src={contact.map_embed}
                          title="Mapa de localização da Comunidade Batista Doulos"
                          loading="lazy"
                          className="h-full w-full"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex min-h-64 flex-col justify-between border border-white/15 bg-white/[0.03] p-6 sm:min-h-72 sm:p-9">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-sky-200">
                    <Heart size={19} />
                  </div>
                  <div>
                    <p className="max-w-lg font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                      Para conhecer a comunidade, fale com a nossa equipe.
                    </p>
                    <Link
                      to="/contato"
                      className="group mt-5 inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200"
                    >
                      Pedir informações{" "}
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              )}
              <p className="mt-4 flex items-center gap-2 text-xs text-white/45">
                <UsersRound size={14} /> Informações atualizadas pela comunidade.
              </p>
            </Reveal>
          </div>
        </section>
      </>
    </Layout>
  );
}
