import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/lideranca", label: "Liderança" },
  { to: "/cultos", label: "Cultos" },
  { to: "/ministerios", label: "Ministérios" },
  { to: "/doacoes", label: "Doações" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header({ immersive = false }: { immersive?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!immersive) return;

    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [immersive]);

  useEffect(() => setOpen(false), [location.pathname]);

  const floating = immersive && !scrolled;

  return (
    <header
      className={`z-50 w-full transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500 ${
        immersive
          ? floating
            ? "absolute inset-x-0 top-0 border-b border-white/10 bg-transparent text-white"
            : "fixed inset-x-0 top-0 border-b border-white/10 bg-[#07111f]/90 text-white shadow-xl shadow-black/10 backdrop-blur-xl"
          : "sticky top-0 border-b border-border/60 bg-background/90 text-foreground backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link to="/" className="flex-shrink-0">
          <Logo
            className={`h-10 w-auto sm:h-11 lg:h-12 ${immersive ? "brightness-0 invert" : ""}`}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.13em] transition-colors xl:px-4 ${
                  isActive
                    ? floating
                      ? "bg-white/12 text-white"
                      : immersive
                        ? "bg-white/12 text-white"
                        : "bg-accent/70 text-primary"
                    : immersive
                      ? "text-white/75 hover:bg-white/10 hover:text-white"
                      : "text-foreground/70 hover:text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            className={`rounded-full px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 ${
              immersive
                ? "border border-white/45 bg-white/10 text-white shadow-none hover:bg-white hover:text-[#07111f]"
                : "bg-primary text-primary-foreground shadow-soft hover:bg-primary-dark"
            }`}
          >
            <Link to="/contato">Quero visitar</Link>
          </Button>
        </div>

        <button
          className={`rounded-full p-2.5 transition-colors hover:bg-white/10 lg:hidden ${immersive ? "text-white" : "text-foreground"}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className={`mobile-menu-enter absolute inset-x-0 top-full border-t backdrop-blur-xl lg:hidden ${immersive ? "border-white/10 bg-[#07111f]/95 text-white" : "border-border bg-background/98 text-foreground"}`}
        >
          <nav className="mx-auto flex max-w-[90rem] flex-col px-5 py-4 sm:px-8">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `border-b py-3.5 text-sm font-medium last:border-0 ${immersive ? "border-white/10" : "border-border/50"} ${isActive ? (immersive ? "text-white" : "text-primary") : immersive ? "text-white/70" : "text-foreground/75"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button
              asChild
              className={`mt-5 rounded-full ${immersive ? "bg-white text-[#07111f] hover:bg-white/85" : "bg-primary text-primary-foreground hover:bg-primary-dark"}`}
            >
              <Link to="/contato">Quero visitar</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
