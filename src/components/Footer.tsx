import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { useSiteContent } from "@/hooks/useSiteContent";

export function Footer() {
  const { data: contact } = useSiteContent<{
    address?: string;
    phone?: string;
    email?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
  }>("contact");

  return (
    <footer className="relative overflow-hidden bg-[#07111f] text-white">
      <div className="pointer-events-none absolute -right-40 -top-56 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-36 h-[26rem] w-[26rem] rounded-full border border-white/[0.06]" />
      <div className="relative mx-auto grid max-w-[90rem] gap-14 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-10 md:py-20 lg:px-12">
        <div className="md:col-span-5">
          <Link
            to="/"
            className="inline-flex rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Logo className="h-12 w-auto brightness-0 invert sm:h-14" showText={false} />
          </Link>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
            Uma família que existe para amar a Deus, amar pessoas e servir o próximo com propósito.
          </p>
          <div className="mt-7 flex gap-2">
            {contact?.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 p-3 text-white/75 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            )}
            {contact?.facebook && (
              <a
                href={contact.facebook}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 p-3 text-white/75 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            )}
            {contact?.youtube && (
              <a
                href={contact.youtube}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 p-3 text-white/75 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
            Explorar
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link to="/sobre" className="transition-colors hover:text-white">
                Sobre
              </Link>
            </li>
            <li>
              <Link to="/cultos" className="transition-colors hover:text-white">
                Cultos
              </Link>
            </li>
            <li>
              <Link to="/ministerios" className="transition-colors hover:text-white">
                Ministérios
              </Link>
            </li>
            <li>
              <Link to="/doacoes" className="transition-colors hover:text-white">
                Doações
              </Link>
            </li>
            <li>
              <Link to="/contato" className="transition-colors hover:text-white">
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
            Contato
          </h3>
          <ul className="space-y-4 text-sm text-white/70">
            {contact?.address && (
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#7ec8ff]" /> {contact.address}
              </li>
            )}
            {contact?.phone && (
              <li className="flex gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#7ec8ff]" /> {contact.phone}
              </li>
            )}
            {contact?.email && (
              <li className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#7ec8ff]" /> {contact.email}
              </li>
            )}
            {!contact?.address && !contact?.phone && !contact?.email && (
              <li>
                <Link to="/contato" className="transition-colors hover:text-white">
                  Fale conosco para informações de visita
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-2 px-5 py-5 text-[0.68rem] tracking-wide text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>
            © {new Date().getFullYear()} Comunidade Batista Doulos. Todos os direitos reservados.
          </p>
          <Link to="/" className="transition-colors hover:text-white">
            Uma comunidade viva
          </Link>
        </div>
      </div>
    </footer>
  );
}
