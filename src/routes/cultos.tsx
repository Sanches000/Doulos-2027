import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Images,
  Play,
  X,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { getYouTubeEmbed, getYouTubeThumb } from "@/lib/youtube";
import { usePageTitle } from "@/hooks/usePageTitle";
import worshipImage from "@/assets/doulos-2027/worship-hero.jpg";

type Album = {
  id: string;
  title: string;
  description: string | null;
  album_date: string;
  cover_url: string | null;
};
type Photo = { id: string; image_url: string; sort_order: number };

export default function ServicesPage() {
  usePageTitle("Cultos — Comunidade Batista Doulos");
  return <ServicesPageInner />;
}

function ServicesPageInner() {
  const { data: times } = useQuery({
    queryKey: ["service_times"],
    queryFn: async () =>
      (await supabase.from("service_times").select("*").order("sort_order")).data ?? [],
  });
  const { data: videos } = useQuery({
    queryKey: ["videos"],
    queryFn: async () => (await supabase.from("videos").select("*").order("sort_order")).data ?? [],
  });
  const { data: albums } = useQuery({
    queryKey: ["photo_albums"],
    queryFn: async () =>
      ((await supabase.from("photo_albums").select("*").order("album_date", { ascending: false }))
        .data as Album[]) ?? [],
  });

  const [openAlbum, setOpenAlbum] = useState<Album | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const { data: photos } = useQuery({
    queryKey: ["album_photos", openAlbum?.id],
    enabled: !!openAlbum,
    queryFn: async () =>
      ((
        await supabase
          .from("album_photos")
          .select("*")
          .eq("album_id", openAlbum!.id)
          .order("sort_order")
      ).data as Photo[]) ?? [],
  });

  const validVideos = videos?.filter((video) => getYouTubeEmbed(video.youtube_url)) ?? [];
  const featuredVideo = validVideos[0];
  const featuredEmbed = featuredVideo ? getYouTubeEmbed(featuredVideo.youtube_url) : null;
  const featuredThumb = featuredVideo ? getYouTubeThumb(featuredVideo.youtube_url) : null;

  return (
    <Layout immersiveHeader>
      <section className="home-hero relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#07111f] text-white">
        <img
          src={worshipImage}
          alt="Congregação reunida em um culto contemporâneo, sob luzes azuis"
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
          <div className="home-hero__copy max-w-5xl">
            <p className="mb-6 flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-sky-200 sm:text-xs">
              <span className="h-px w-8 bg-sky-200/70" /> Celebração · Comunidade Batista Doulos
            </p>
            <h1 className="max-w-5xl font-display text-[clamp(2.7rem,10.5vw,8.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.075em] text-white">
              Nos reunimos
              <br />
              para <span className="text-sky-200">adorar.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:mt-9 sm:text-lg sm:leading-8">
              Momentos de fé, comunhão e crescimento na presença de Deus.
            </p>
            <Button
              asChild
              className="mt-8 min-h-12 rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:mt-10 sm:min-h-14"
            >
              <a href="#horarios">
                Encontre seu horário <ArrowRight className="ml-3" size={16} />
              </a>
            </Button>
          </div>
          <a
            href="#horarios"
            className="home-scroll-indicator absolute bottom-7 right-5 flex items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-white sm:bottom-9 sm:right-8 lg:right-12"
          >
            Role para descobrir <ArrowDown size={15} />
          </a>
        </div>
      </section>

      <section
        id="horarios"
        className="scroll-mt-20 bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-16">
            <div>
              <p className="section-kicker mb-4 text-[#37627c]">Um tempo para estar juntos</p>
              <h2 className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                A semana encontra seu <span className="text-[#668397]">ritmo.</span>
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-[#536170] sm:text-lg sm:leading-8 lg:justify-self-end">
              Reunimos a comunidade para adorar, aprender e caminhar lado a lado. Escolha um
              encontro e venha como você está.
            </p>
          </Reveal>

          <div className="mt-12 border-y border-[#101b2a]/15 sm:mt-16">
            {times?.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 70, 280)}>
                <article className="grid gap-4 border-b border-[#101b2a]/15 py-7 last:border-b-0 sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:gap-8 sm:py-9 lg:grid-cols-[7rem_1fr_auto]">
                  <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#7a8994]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#64717d] sm:text-base">
                      <CalendarDays size={15} aria-hidden="true" /> {service.day}
                    </p>
                    {service.description && (
                      <p className="mt-3 max-w-2xl text-sm leading-6 text-[#64717d] sm:text-base">
                        {service.description}
                      </p>
                    )}
                  </div>
                  <p className="flex items-center gap-2 font-display text-3xl font-semibold tracking-[-0.05em] text-[#17364c] sm:text-4xl">
                    <Clock3 size={19} aria-hidden="true" /> {service.time}
                  </p>
                </article>
              </Reveal>
            ))}
            {(!times || times.length === 0) && (
              <div className="py-12 text-center sm:py-16">
                <p className="font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                  Os horários serão publicados em breve.
                </p>
                <p className="mt-3 text-sm text-[#64717d]">
                  Enquanto isso, fale com a nossa equipe.
                </p>
                <Link
                  to="/contato"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#17364c]/25 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#17364c] transition hover:bg-[#17364c] hover:text-white"
                >
                  Entre em contato <ArrowUpRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#07111f] py-20 text-white sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker mb-4 text-sky-200">Palavra compartilhada</p>
              <h2 className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Mensagens para <span className="text-sky-200">levar consigo.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/60 sm:text-base">
              Acompanhe as mensagens e pregações disponíveis da comunidade.
            </p>
          </Reveal>

          {featuredVideo && featuredEmbed ? (
            <div className="grid gap-6 lg:grid-cols-[1.55fr_0.75fr] lg:gap-10">
              <Reveal>
                <div className="group relative aspect-video overflow-hidden bg-[#13263a]">
                  {activeVideo === featuredVideo.id ? (
                    <iframe
                      src={`${featuredEmbed}?autoplay=1`}
                      title={featuredVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <>
                      {featuredThumb && (
                        <img
                          src={featuredThumb}
                          alt={`Capa da mensagem: ${featuredVideo.title}`}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                          loading="lazy"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/90 via-[#07111f]/10 to-[#07111f]/10" />
                      <button
                        onClick={() => setActiveVideo(featuredVideo.id)}
                        className="absolute inset-0 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-5px] focus-visible:outline-sky-200"
                        aria-label={`Assistir: ${featuredVideo.title}`}
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-white/15 text-white backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#07111f] sm:h-20 sm:w-20">
                          <Play size={24} fill="currentColor" />
                        </span>
                      </button>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8">
                        <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-sky-200">
                          Mensagem em destaque
                        </p>
                        <h3 className="max-w-3xl font-display text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                          {featuredVideo.title}
                        </h3>
                      </div>
                    </>
                  )}
                </div>
              </Reveal>
              <div className="flex flex-col border-t border-white/15 lg:border-l lg:border-t-0 lg:pl-8">
                {validVideos.slice(1).length ? (
                  validVideos.slice(1).map((video, index) => (
                    <Reveal key={video.id} delay={index * 70}>
                      <button
                        onClick={() => setActiveVideo(video.id)}
                        className="group flex min-h-[6.5rem] w-full items-center gap-4 border-b border-white/15 py-4 text-left transition-colors hover:bg-white/[0.04] sm:py-5"
                      >
                        <span className="relative h-16 w-24 shrink-0 overflow-hidden bg-[#13263a] sm:h-[4.5rem] sm:w-28">
                          {getYouTubeThumb(video.youtube_url) && (
                            <img
                              src={getYouTubeThumb(video.youtube_url)!}
                              alt=""
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              loading="lazy"
                            />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center bg-[#07111f]/20">
                            <Play size={15} fill="currentColor" />
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mb-1 block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-sky-200/80">
                            Mensagem {String(index + 2).padStart(2, "0")}
                          </span>
                          <span className="line-clamp-2 font-display text-base font-medium leading-snug text-white/90 sm:text-lg">
                            {video.title}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-white/45 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        />
                      </button>
                    </Reveal>
                  ))
                ) : (
                  <div className="flex flex-1 flex-col justify-center py-8 lg:pl-2">
                    <p className="font-display text-2xl font-medium tracking-[-0.03em]">
                      Mais mensagens em breve.
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      Assista à mensagem em destaque e acompanhe as próximas publicações.
                    </p>
                  </div>
                )}
                {activeVideo && activeVideo !== featuredVideo.id && (
                  <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 sm:p-8">
                    <button
                      onClick={() => setActiveVideo(null)}
                      aria-label="Fechar vídeo"
                      className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                    >
                      <X size={22} />
                    </button>
                    <div className="w-full max-w-5xl overflow-hidden bg-black">
                      <div className="aspect-video">
                        <iframe
                          src={`${getYouTubeEmbed(validVideos.find((video) => video.id === activeVideo)?.youtube_url ?? "")}?autoplay=1`}
                          title={
                            validVideos.find((video) => video.id === activeVideo)?.title ??
                            "Mensagem"
                          }
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="h-full w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <Reveal>
              <div className="border-y border-white/15 py-12 text-center sm:py-16">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-sky-200">
                  <Play size={20} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                  Novas mensagens em breve.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/55 sm:text-base">
                  Assim que novas mensagens estiverem disponíveis, você poderá acompanhá-las por
                  aqui.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-[#f4f5f7] py-20 text-[#101b2a] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-10 grid gap-5 sm:mb-14 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="section-kicker mb-4 text-[#37627c]">Galeria de momentos</p>
              <h2 className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Histórias que <span className="text-[#668397]">vivemos juntos.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#64717d] sm:text-base lg:justify-self-end">
              Um registro dos encontros e momentos compartilhados pela comunidade.
            </p>
          </Reveal>

          {albums && albums.length > 0 ? (
            <div className="grid auto-rows-[12rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:auto-rows-[18rem] lg:grid-cols-12">
              {albums.map((album, index) => {
                const featured = index % 5 === 0;
                const tall = index % 5 === 2;
                return (
                  <Reveal
                    key={album.id}
                    delay={(index % 5) * 65}
                    className={
                      featured
                        ? "col-span-2 lg:col-span-7 lg:row-span-2"
                        : tall
                          ? "row-span-2 lg:col-span-5"
                          : "lg:col-span-5"
                    }
                  >
                    <button
                      onClick={() => {
                        setOpenAlbum(album);
                        setLightboxIdx(null);
                      }}
                      className="group relative h-full w-full overflow-hidden bg-[#dce2e6] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#37627c]"
                    >
                      {album.cover_url ? (
                        <img
                          src={album.cover_url}
                          alt={album.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#cbd6dd] to-[#e8ecef] text-[#526c7e]">
                          <Images size={44} strokeWidth={1.2} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/85 via-[#07111f]/10 to-transparent transition-opacity duration-500 group-hover:from-[#07111f]/90" />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                        <p className="mb-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-sky-200">
                          {new Date(album.album_date).toLocaleDateString("pt-BR")}
                        </p>
                        <h3 className="line-clamp-1 font-display text-xl font-semibold tracking-[-0.035em] sm:text-2xl">
                          {album.title}
                        </h3>
                        {album.description && (
                          <p className="mt-1 line-clamp-2 max-w-lg text-xs leading-5 text-white/75 sm:text-sm">
                            {album.description}
                          </p>
                        )}
                      </div>
                      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-black/10 text-white opacity-100 backdrop-blur-sm transition sm:opacity-0 sm:group-hover:opacity-100">
                        <ArrowUpRight size={17} />
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal>
              <div className="border-y border-[#101b2a]/15 py-12 text-center sm:py-16">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#17364c]/20 text-[#37627c]">
                  <Images size={22} />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                  Momentos da comunidade em breve.
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#64717d] sm:text-base">
                  Os próximos álbuns publicados aparecerão nesta galeria.
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#17364c] py-20 text-white sm:py-28 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(136,190,219,0.18),transparent_44%)]" />
        <Reveal className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <p className="section-kicker mb-4 text-sky-200">Sua comunidade, seu lugar</p>
              <h2 className="font-display text-4xl font-semibold uppercase leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                Existe um lugar
                <br />
                para você <span className="text-sky-200">aqui.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:mt-8 sm:text-lg sm:leading-8">
                Venha viver momentos de fé, comunhão e crescimento com a nossa comunidade.
              </p>
            </div>
            <Button
              asChild
              className="group min-h-12 w-full rounded-full bg-white px-7 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#07111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-100 sm:w-auto sm:min-h-14"
            >
              <Link to="/contato">
                Quero visitar
                <ArrowUpRight
                  size={17}
                  className="ml-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      <Dialog
        open={!!openAlbum}
        onOpenChange={(open) => {
          if (!open) {
            setOpenAlbum(null);
            setLightboxIdx(null);
          }
        }}
      >
        <DialogContent className="max-h-[90dvh] max-w-5xl overflow-y-auto">
          <DialogTitle className="pr-8 text-2xl text-[#101b2a]">{openAlbum?.title}</DialogTitle>
          {openAlbum?.description && (
            <p className="text-sm text-muted-foreground">{openAlbum.description}</p>
          )}
          {photos && photos.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  onClick={() => setLightboxIdx(index)}
                  aria-label={`Ampliar foto ${index + 1}`}
                  className="aspect-square overflow-hidden rounded-lg bg-accent/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <img
                    src={photo.image_url}
                    alt=""
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-muted-foreground">
              Nenhuma foto neste álbum ainda.
            </p>
          )}
        </DialogContent>
      </Dialog>

      {lightboxIdx !== null && photos && photos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full p-3 text-white transition hover:bg-white/10"
            onClick={() => setLightboxIdx(null)}
            aria-label="Fechar foto"
          >
            <X size={26} />
          </button>
          {photos.length > 1 && (
            <button
              className="absolute left-2 rounded-full p-2 text-white transition hover:bg-white/10 sm:left-5 sm:p-3"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIdx((index) => (index! > 0 ? index! - 1 : photos.length - 1));
              }}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={32} />
            </button>
          )}
          <img
            src={photos[lightboxIdx].image_url}
            alt=""
            className="max-h-[88dvh] max-w-[84vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          {photos.length > 1 && (
            <button
              className="absolute right-2 rounded-full p-2 text-white transition hover:bg-white/10 sm:right-5 sm:p-3"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIdx((index) => (index! < photos.length - 1 ? index! + 1 : 0));
              }}
              aria-label="Próxima foto"
            >
              <ChevronRight size={32} />
            </button>
          )}
        </div>
      )}
    </Layout>
  );
}
