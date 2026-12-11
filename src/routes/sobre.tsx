import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Heart, UsersRound } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import { usePageTitle } from "@/hooks/usePageTitle";
import gatheringImage from "@/assets/doulos-2027/community-gathering.jpg";
import serviceImage from "@/assets/doulos-2027/community-service.jpg";

const principles = [
  "Senhorio de Cristo",
  "Fidelidade à Palavra",
  "Amor ao Próximo",
  "Santidade de Vida",
  "Comunhão e Unidade",
  "Serviço e Humildade",
  "Missão Integral",
];

type AboutContent = {
  history?: string;
  mission?: string;
  vision?: string;
  values?: string;
};

export default function AboutPage() {
  usePageTitle("Sobre — Comunidade Batista Doulos");
  const { data } = useSiteContent<AboutContent>("about");
  const history = data?.history?.trim();
  const mission = data?.mission?.trim();
  const vision = data?.vision?.trim();
  const values = data?.values?.trim();

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
        <img
          src={gatheringImage}
          alt="Comunidade reunida em um momento de convivência e comunhão"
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
              <span className="h-px w-8 bg-sky-200/70" /> Quem somos · Comunidade Batista Doulos
            </p>
            <h1 className="max-w-6xl font-display text-[clamp(2.55rem,10vw,8.25rem)] font-semibold uppercase leading-[0.88] tracking-[-0.075em] text-white">
              Mais do que
              <br />
              uma igreja.
              <br />
              <span className="text-sky-200">Uma família.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 sm:mt-9 sm:text-lg sm:leading-8">
              Uma comunidade que existe para amar a Deus, amar pessoas e servir o próximo com
              propósito.
            </p>
          </div>
          <a
            href="#historia"
            className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
          >
            Conheça nossa história <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section
        id="historia"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[46rem] overflow-hidden bg-[#d6dee3] sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src={serviceImage}
                alt="Pessoas preparando juntas um espaço para receber a comunidade"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/55 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/80 sm:bottom-7 sm:left-7">
                Comunidade · imagem provisória
              </span>
            </div>
            <div className="absolute -bottom-5 -right-2 hidden h-32 w-32 border-b border-r border-[#0c2340]/25 sm:block lg:-right-5" />
            <span className="absolute -left-4 top-8 hidden font-mono text-[0.62rem] tracking-[0.18em] text-[#71808c] [writing-mode:vertical-rl] lg:block">
              COMUNIDADE · DOULOS
            </span>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <p className="section-kicker text-[#245b85]">Nossa história</p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#0b1b2e] sm:text-5xl lg:text-7xl">
              Uma história feita <span className="text-[#416f91]">de pessoas.</span>
            </h2>
            {history ? (
              <div className="mt-7 max-w-2xl border-l border-[#416f91]/45 pl-5 text-base leading-8 text-[#52606c] sm:mt-9 sm:pl-7 sm:text-lg sm:leading-9">
                <p className="whitespace-pre-line">{history}</p>
              </div>
            ) : (
              <div className="mt-8 max-w-2xl border-y border-[#0b1b2e]/15 py-7 sm:mt-10 sm:py-9">
                <p className="font-display text-2xl font-medium tracking-[-0.035em] text-[#243547] sm:text-3xl">
                  Nossa história será compartilhada em breve.
                </p>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[#64717d] sm:text-base">
                  Este espaço será preenchido com o relato institucional da comunidade.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0b1b2e] py-20 text-white sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid gap-5 border-b border-white/15 pb-9 sm:pb-12 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="section-kicker text-sky-200">Nossa essência</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Amor a Deus,
                <br />
                amor às pessoas.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/60 sm:text-base lg:justify-self-end">
              Os fundamentos que orientam a identidade e o caminho da comunidade.
            </p>
          </Reveal>

          <div className="grid gap-0 lg:grid-cols-2 lg:divide-x lg:divide-white/15">
            <Reveal className="py-8 sm:py-10 lg:pr-12">
              <div className="flex items-center gap-3 text-sky-200">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/30">
                  <Heart size={17} />
                </span>
                <p className="section-kicker text-sky-200">Missão</p>
              </div>
              {mission ? (
                <p className="mt-6 whitespace-pre-line font-display text-2xl font-medium leading-snug tracking-[-0.035em] sm:text-3xl lg:text-4xl">
                  {mission}
                </p>
              ) : (
                <p className="mt-6 max-w-lg text-base leading-7 text-white/55">
                  A missão institucional será apresentada aqui quando estiver cadastrada.
                </p>
              )}
            </Reveal>
            <Reveal
              className="border-t border-white/15 py-8 sm:py-10 lg:border-t-0 lg:pl-12"
              delay={100}
            >
              <div className="flex items-center gap-3 text-sky-200">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/30">
                  <BookOpen size={17} />
                </span>
                <p className="section-kicker text-sky-200">Visão</p>
              </div>
              {vision ? (
                <p className="mt-6 whitespace-pre-line font-display text-2xl font-medium leading-snug tracking-[-0.035em] sm:text-3xl lg:text-4xl">
                  {vision}
                </p>
              ) : (
                <p className="mt-6 max-w-lg text-base leading-7 text-white/55">
                  A visão institucional será apresentada aqui quando estiver cadastrada.
                </p>
              )}
            </Reveal>
          </div>

          {values && (
            <Reveal className="mt-4 border-t border-white/15 pt-7">
              <p className="section-kicker text-sky-200">Valores cadastrados</p>
              <p className="mt-3 max-w-4xl whitespace-pre-line text-sm leading-7 text-white/70 sm:text-base">
                {values}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-white py-20 text-[#101b2a] sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 grid gap-5 sm:mb-14 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <div>
              <p className="section-kicker text-[#245b85]">Nossos princípios</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Convicções que dão <span className="text-[#416f91]">forma ao caminho.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#64717d] sm:text-base lg:justify-self-end">
              Sete princípios que expressam os compromissos compartilhados pela Comunidade Batista
              Doulos.
            </p>
          </Reveal>

          <div className="grid border-y border-[#101b2a]/15 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-12 lg:gap-x-14">
            {principles.map((principle, index) => (
              <Reveal
                key={principle}
                delay={(index % 4) * 55}
                className={index === 0 ? "sm:col-span-2 lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="group flex min-h-[5.6rem] items-center gap-4 border-b border-[#101b2a]/15 py-5 transition-colors sm:min-h-28 sm:gap-6 sm:py-7">
                  <span className="w-9 shrink-0 font-mono text-xs tracking-[0.12em] text-[#82909a] sm:w-12 sm:text-sm">
                    0{index + 1}
                  </span>
                  <h3
                    className={`font-display font-medium tracking-[-0.045em] text-[#142438] transition-colors group-hover:text-[#416f91] ${index === 0 ? "text-3xl sm:text-5xl lg:text-6xl" : "text-xl sm:text-2xl lg:text-3xl"}`}
                  >
                    {principle}
                  </h3>
                  <span className="ml-auto h-px w-6 shrink-0 bg-[#416f91]/35 transition-all duration-300 group-hover:w-10 sm:w-8" />
                </article>
              </Reveal>
            ))}
            <div className="hidden items-center justify-center bg-[#f4f5f7] lg:col-span-5 lg:flex">
              <div className="max-w-xs p-10">
                <UsersRound size={28} strokeWidth={1.25} className="text-[#416f91]" />
                <p className="mt-6 font-display text-2xl leading-snug tracking-[-0.035em] text-[#536170]">
                  Fé que se expressa em comunhão e serviço.
                </p>
                <span className="mt-7 block h-px w-16 bg-[#416f91]/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#07111f] py-20 text-white sm:py-28 lg:py-36">
        <img
          src={gatheringImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-20"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111f] via-[#07111f]/95 to-[#17364c]/75" />
        <Reveal className="mx-auto grid max-w-[90rem] gap-9 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
          <div className="max-w-5xl">
            <p className="section-kicker mb-4 text-sky-200">Nosso propósito</p>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
              Uma fé que
              <br />
              transforma <span className="text-sky-200">vidas.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:mt-8 sm:text-lg sm:leading-8">
              Conheça nossa comunidade e descubra como caminhar conosco.
            </p>
          </div>
          <Button
            asChild
            className="group min-h-12 w-full rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:w-auto sm:min-h-14"
          >
            <Link to="/cultos">
              Conheça nossos cultos
              <ArrowRight
                size={17}
                className="ml-3 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Button>
        </Reveal>
      </section>
    </Layout>
  );
}
