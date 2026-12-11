import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, Heart, UsersRound } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { usePageTitle } from "@/hooks/usePageTitle";
import serviceImage from "@/assets/doulos-2027/community-service.jpg";
import churchExteriorImage from "@/assets/doulos-2027/leadership-church-exterior.png";

export default function LeadersPage() {
  usePageTitle("Liderança — Comunidade Batista Doulos");
  const { data: leaders } = useQuery({
    queryKey: ["leaders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("leaders").select("*").order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
        <img
          src={churchExteriorImage}
          alt="Fachada provisória de uma igreja contemporânea iluminada ao entardecer"
          className="absolute inset-0 h-full w-full object-cover object-[67%_center]"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,11,22,0.88)_0%,rgba(4,11,22,0.74)_36%,rgba(4,11,22,0.25)_72%,rgba(4,11,22,0.08)_100%),linear-gradient(0deg,rgba(7,17,31,0.66)_0%,transparent_48%,rgba(7,17,31,0.12)_100%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto grid w-full max-w-[90rem] gap-10 px-5 pb-28 pt-36 sm:px-8 sm:pb-32 lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-12 lg:pb-36 lg:pt-44">
          <div className="home-hero__copy lg:col-span-8">
            <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-sky-200 sm:text-xs">
              <span className="h-px w-8 bg-sky-200/70" /> Comunidade Batista Doulos
            </p>
            <h1 className="max-w-5xl font-display text-[clamp(3.4rem,12vw,10rem)] font-semibold uppercase leading-[0.82] tracking-[-0.08em]">
              Liderar
              <br />é <span className="text-sky-200">servir.</span>
            </h1>
          </div>
          <div className="home-hero__copy max-w-md border-l border-sky-200/55 pl-5 sm:pl-7 lg:col-span-4 lg:justify-self-end">
            <p className="text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              Uma liderança comprometida em cuidar de pessoas, fortalecer a fé e servir à
              comunidade.
            </p>
          </div>
          <a
            href="#apresentacao"
            className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
          >
            Conheça quem serve <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section
        id="apresentacao"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-12">
          <Reveal className="lg:col-span-7">
            <p className="section-kicker text-[#245b85]">Serviço e cuidado</p>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.06em] text-[#0b1b2e] sm:text-6xl lg:text-7xl">
              Cuidar de pessoas. <span className="text-[#416f91]">Caminhar com propósito.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52606c] sm:mt-9 sm:text-lg">
              Liderar é colocar-se a serviço: estar presente, fortalecer a fé e caminhar junto à
              comunidade.
            </p>
          </Reveal>
          <Reveal className="relative lg:col-span-5" delay={100}>
            <div className="relative aspect-[5/4] overflow-hidden bg-[#d6dee3]">
              <img
                src={serviceImage}
                alt="Espaço sendo preparado para acolher a comunidade"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/50 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-[0.58rem] uppercase tracking-[0.18em] text-white/80 sm:bottom-6 sm:left-6">
                Serviço · imagem provisória
              </span>
            </div>
            <div className="absolute -bottom-4 -right-3 hidden h-24 w-24 border-b border-r border-[#0c2340]/25 sm:block" />
          </Reveal>
        </div>
      </section>

      <section
        id="lideres"
        className="scroll-mt-20 bg-white py-20 text-[#101b2a] sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex flex-col gap-6 border-b border-[#101b2a]/15 pb-8 sm:mb-14 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker text-[#245b85]">Nossos líderes</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Pessoas que <span className="text-[#416f91]">servem.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#64717d] sm:text-base lg:pb-1">
              Conheça as pessoas que colocam seus dons a serviço da comunidade.
            </p>
          </Reveal>

          {leaders && leaders.length > 0 ? (
            <div className="space-y-14 sm:space-y-20 lg:space-y-28">
              {leaders.map((leader, index) => (
                <Reveal key={leader.id} delay={Math.min((index % 3) * 80, 160)}>
                  <article className="grid gap-7 sm:gap-9 lg:grid-cols-12 lg:items-center lg:gap-14">
                    <div className={`lg:col-span-6 ${index % 2 ? "lg:order-2" : ""}`}>
                      <div className="relative mx-auto aspect-[4/3] max-h-[38rem] overflow-hidden bg-[#e2e7ea] sm:aspect-[5/4] lg:mx-0 lg:aspect-[4/3]">
                        {leader.image_url ? (
                          <img
                            src={leader.image_url}
                            alt={leader.name}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#f8fafb,#dfe6ea)] text-[#557286]">
                            <UsersRound size={42} strokeWidth={1.1} />
                            <span className="mt-4 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-[#647987]">
                              Retrato a ser adicionado
                            </span>
                          </div>
                        )}
                        <div
                          className="absolute inset-0 border border-black/[0.035]"
                          aria-hidden="true"
                        />
                        <span className="absolute left-4 top-4 bg-[#07111f]/75 px-3 py-2 font-mono text-[0.62rem] tracking-[0.15em] text-white/80 backdrop-blur sm:left-6 sm:top-6">
                          LIDERANÇA · {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`lg:col-span-6 ${index % 2 ? "lg:order-1 lg:pl-8" : "lg:pr-8"}`}
                    >
                      <p className="section-kicker text-[#416f91]">{leader.role}</p>
                      <h3 className="mt-4 break-words font-display text-3xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#0b1b2e] sm:text-5xl lg:text-6xl">
                        {leader.name}
                      </h3>
                      {leader.bio ? (
                        <p className="mt-5 max-w-xl whitespace-pre-line border-l border-[#416f91]/40 pl-4 text-sm leading-7 text-[#596875] sm:mt-7 sm:pl-6 sm:text-base sm:leading-8">
                          {leader.bio}
                        </p>
                      ) : (
                        <p className="mt-5 text-sm text-[#7a8791] sm:mt-7">
                          Apresentação em breve.
                        </p>
                      )}
                      <span className="mt-7 block h-px w-14 bg-[#416f91]/45 sm:mt-9" />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="grid gap-8 border-b border-[#101b2a]/15 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e2e7ea] sm:aspect-[16/7] lg:col-span-6 lg:aspect-[4/3]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_25%,rgba(137,173,194,0.38),transparent_32%),linear-gradient(145deg,#eaf0f3,#cbd7df)]" />
                  <div className="absolute inset-0 flex items-center justify-center text-[#47677e]/50">
                    <UsersRound size={54} strokeWidth={0.9} />
                  </div>
                  <span className="absolute bottom-4 left-4 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-[#415d71] sm:bottom-6 sm:left-6">
                    Retratos serão publicados aqui
                  </span>
                </div>
                <div className="lg:col-span-6">
                  <p className="section-kicker text-[#416f91]">
                    Preparados para receber cada história
                  </p>
                  <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#0b1b2e] sm:text-5xl">
                    Um lugar para conhecer quem caminha ao seu lado.
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#64717d] sm:mt-7 sm:text-base sm:leading-8">
                    As apresentações da liderança estarão disponíveis nesta página quando forem
                    cadastradas.
                  </p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-[#f4f5f7] py-16 text-[#101b2a] sm:py-20">
        <Reveal className="mx-auto grid max-w-[90rem] gap-6 px-5 sm:px-8 md:grid-cols-[auto_1fr] md:items-center md:gap-8 lg:px-12">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#17364c]/20 text-[#416f91]">
            <Heart size={19} strokeWidth={1.5} />
          </span>
          <p className="max-w-4xl font-display text-2xl font-medium leading-snug tracking-[-0.035em] sm:text-3xl lg:text-4xl">
            O serviço floresce quando caminhamos juntos.
          </p>
        </Reveal>
      </section>

      <section className="relative isolate overflow-hidden bg-[#07111f] py-20 text-white sm:py-28 lg:py-36">
        <img
          src={serviceImage}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-[0.16]"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111f] via-[#07111f]/95 to-[#17364c]/75" />
        <Reveal className="mx-auto grid max-w-[90rem] gap-9 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
          <div className="max-w-5xl">
            <p className="section-kicker mb-4 text-sky-200">Uma caminhada compartilhada</p>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
              Uma comunidade
              <br />
              que caminha <span className="text-sky-200">junta.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:mt-8 sm:text-lg sm:leading-8">
              Conheça nossa comunidade e descubra como fazer parte dessa caminhada.
            </p>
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
