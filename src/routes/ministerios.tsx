import { useQuery } from "@tanstack/react-query";
import * as Icons from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, UsersRound } from "lucide-react";
import type { ComponentType } from "react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { usePageTitle } from "@/hooks/usePageTitle";
import gatheringImage from "@/assets/doulos-2027/community-gathering.jpg";
import serviceImage from "@/assets/doulos-2027/community-service.jpg";

export default function MinistriesPage() {
  usePageTitle("Ministérios — Comunidade Batista Doulos");
  const { data: list, isPending } = useQuery({
    queryKey: ["ministries"],
    queryFn: async () =>
      (await supabase.from("ministries").select("*").order("sort_order")).data ?? [],
  });

  const compactLayout = (list?.length ?? 0) <= 2;

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
        <img
          src={gatheringImage}
          alt="Pessoas conversando durante um encontro da comunidade"
          className="home-hero__image absolute inset-0 h-full w-full object-cover object-[59%_center]"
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
              <span className="h-px w-8 bg-sky-200/70" /> Comunidade · Serviço · Propósito
            </p>
            <h1 className="max-w-6xl font-display text-[clamp(2.85rem,11vw,9rem)] font-semibold uppercase leading-[0.86] tracking-[-0.075em]">
              Servir é
              <br />
              fazer <span className="text-sky-200">parte.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 sm:mt-9 sm:text-lg sm:leading-8">
              Cada pessoa tem um lugar, cada talento tem um propósito e juntos construímos uma
              comunidade.
            </p>
            <Button
              asChild
              className="mt-8 min-h-12 rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:mt-10 sm:min-h-14"
            >
              <a href="#ministerios">
                Encontre seu lugar <ArrowRight className="ml-3" size={16} />
              </a>
            </Button>
          </div>
          <a
            href="#apresentacao"
            className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
          >
            Conheça os ministérios <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section
        id="apresentacao"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-12">
          <Reveal className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] max-h-[42rem] overflow-hidden bg-[#d6dee3] sm:aspect-[4/3]">
              <img
                src={serviceImage}
                alt="Pessoas trabalhando juntas para preparar um espaço de encontro"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/55 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-white/85 sm:bottom-7 sm:left-7">
                Comunidade em ação · imagem provisória
              </span>
            </div>
            <div className="absolute -bottom-5 -right-2 hidden h-28 w-28 border-b border-r border-[#0c2340]/25 sm:block lg:-right-5" />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={100}>
            <p className="section-kicker text-[#245b85]">Muitas formas de servir</p>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-[#0b1b2e] sm:text-5xl lg:text-7xl">
              Há espaço para <span className="text-[#416f91]">cada talento.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#52606c] sm:mt-9 sm:text-lg">
              Encontre o seu lugar para servir e crescer em família. Conheça as oportunidades de
              participação disponíveis na comunidade.
            </p>
            <a
              href="#ministerios"
              className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-[#0b1b2e]/25 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0b1b2e] transition-colors hover:border-[#0b1b2e]"
            >
              Explore os ministérios
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      <section
        id="ministerios"
        className="scroll-mt-20 bg-white py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex flex-col gap-5 border-b border-[#101b2a]/15 pb-8 sm:mb-14 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker text-[#245b85]">Conheça os ministérios</p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Seu lugar na <span className="text-[#416f91]">comunidade.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#64717d] sm:text-base lg:pb-1">
              Descubra as áreas de serviço e participação cadastradas pela igreja.
            </p>
          </Reveal>

          {list && list.length > 0 ? (
            <div className="grid auto-rows-[minmax(17rem,auto)] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-12 lg:gap-5">
              {list.map((ministry, index) => {
                const Icon =
                  (Icons[(ministry.icon as keyof typeof Icons) || "Users"] as ComponentType<{
                    size?: number;
                    strokeWidth?: number;
                  }>) || Icons.Users;
                const position = compactLayout
                  ? "lg:col-span-6"
                  : [
                      "lg:col-span-7 lg:row-span-2",
                      "lg:col-span-5",
                      "lg:col-span-5 lg:row-span-2",
                      "lg:col-span-7",
                      "lg:col-span-4",
                      "lg:col-span-4",
                      "lg:col-span-4",
                    ][index % 7];
                const featured = !compactLayout && index % 7 === 0;

                return (
                  <Reveal key={ministry.id} delay={(index % 4) * 65} className={position}>
                    <article
                      className={`group relative isolate flex h-full min-h-[17rem] overflow-hidden bg-[#0b1b2e] text-white transition-transform duration-500 hover:-translate-y-1 sm:min-h-[20rem] lg:min-h-0 ${featured ? "lg:min-h-[34rem]" : ""}`}
                    >
                      {ministry.image_url ? (
                        <img
                          src={ministry.image_url}
                          alt={ministry.name}
                          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_20%,rgba(116,168,197,0.24),transparent_38%),linear-gradient(145deg,#17364c,#07111f_72%)]" />
                      )}
                      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07111f]/95 via-[#07111f]/55 to-[#07111f]/15 transition-colors duration-500 group-hover:via-[#07111f]/45" />
                      <div className="flex w-full flex-col p-5 sm:p-7 lg:p-8">
                        <div className="flex items-start justify-between gap-4">
                          <span className="flex h-11 w-11 items-center justify-center border border-white/35 bg-[#07111f]/20 text-sky-100 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-[#0b1b2e] sm:h-12 sm:w-12">
                            <Icon size={22} strokeWidth={1.5} />
                          </span>
                          <span className="font-mono text-[0.62rem] tracking-[0.16em] text-white/65">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="mt-auto pt-12">
                          {!ministry.image_url && (
                            <p className="mb-2 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-sky-200/75">
                              Imagem em breve
                            </p>
                          )}
                          <h3
                            className={`max-w-3xl font-display font-semibold leading-[0.98] tracking-[-0.045em] text-white ${featured ? "text-3xl sm:text-5xl lg:text-6xl" : "text-2xl sm:text-3xl lg:text-4xl"}`}
                          >
                            {ministry.name}
                          </h3>
                          {ministry.description && (
                            <p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-6 text-white/75 sm:mt-4 sm:text-base sm:leading-7">
                              {ministry.description}
                            </p>
                          )}
                          <span className="mt-5 block h-px w-10 bg-sky-200/65 transition-all duration-300 group-hover:w-16" />
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : isPending ? (
            <div
              className="grid gap-5 border-y border-[#101b2e]/15 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16"
              role="status"
              aria-label="Carregando ministérios"
            >
              <div className="aspect-[5/3] animate-pulse bg-[#e6ebee] sm:aspect-[16/7] lg:col-span-6 lg:aspect-[4/3]" />
              <div className="space-y-5 lg:col-span-6">
                <div className="h-3 w-24 animate-pulse bg-[#e2e7ea]" />
                <div className="h-10 max-w-lg animate-pulse bg-[#e2e7ea] sm:h-14" />
                <div className="h-4 max-w-md animate-pulse bg-[#e2e7ea]" />
              </div>
            </div>
          ) : (
            <Reveal>
              <div className="grid gap-8 border-y border-[#101b2e]/15 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16">
                <div className="relative flex aspect-[5/3] items-center justify-center overflow-hidden bg-[#e6ebee] sm:aspect-[16/7] lg:col-span-6 lg:aspect-[4/3]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(116,168,197,0.34),transparent_37%),linear-gradient(145deg,#eaf0f3,#cbd7df)]" />
                  <UsersRound size={54} strokeWidth={1} className="relative text-[#47677e]/65" />
                  <span className="absolute bottom-4 left-4 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-[#415d71] sm:bottom-6 sm:left-6">
                    Novas oportunidades serão apresentadas aqui
                  </span>
                </div>
                <div className="lg:col-span-6">
                  <p className="section-kicker text-[#416f91]">Em breve</p>
                  <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0b1b2e] sm:text-5xl">
                    Os ministérios da comunidade estarão aqui.
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#64717d] sm:mt-7 sm:text-base sm:leading-8">
                    As áreas de serviço aparecerão nesta página quando forem cadastradas.
                  </p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#07111f] py-20 text-white sm:py-28 lg:py-36">
        <img
          src={gatheringImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center] opacity-25"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111f] via-[#07111f]/90 to-[#17364c]/70" />
        <Reveal className="mx-auto grid max-w-[90rem] gap-9 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
          <div className="max-w-5xl">
            <p className="section-kicker mb-4 text-sky-200">Faça parte</p>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
              Existe um lugar
              <br />
              para <span className="text-sky-200">você.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:mt-8 sm:text-lg sm:leading-8">
              Descubra seus dons, encontre seu lugar e faça parte da nossa comunidade.
            </p>
          </div>
          <Button
            asChild
            className="group min-h-12 w-full rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:w-auto sm:min-h-14"
          >
            <Link to="/contato">
              Quero conhecer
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
