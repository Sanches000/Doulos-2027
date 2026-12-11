import type { ReactNode } from "react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Input } from "@/components/ui/input";

export function AuthPageShell({
  eyebrow,
  title,
  description,
  children,
  panelClassName = "",
  contentClassName = "",
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  panelClassName?: string;
  contentClassName?: string;
}) {
  return (
    <main className="min-h-[100svh] bg-[#f4f5f7] text-[#0b1b2e] lg:grid lg:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.22fr)]">
      <aside className="relative isolate flex min-h-[225px] flex-col justify-between overflow-hidden bg-[#07111f] px-6 py-8 text-white sm:min-h-[270px] sm:px-10 sm:py-10 lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[640px] lg:px-12 lg:py-12 xl:px-16">
        <div
          className="absolute -bottom-32 -right-28 -z-10 h-[26rem] w-[26rem] rounded-full border border-white/[0.06]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -right-16 -z-10 h-[19rem] w-[19rem] rounded-full border border-white/[0.06]"
          aria-hidden="true"
        />
        <p className="flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-sky-200 sm:text-[0.68rem]">
          <span className="h-px w-7 bg-sky-200/70" /> Comunidade Batista Doulos
        </p>
        <div className="mt-9 max-w-xl lg:mb-12 lg:mt-auto">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
            Acolhimento · Comunidade · Cuidado
          </p>
          <p className="mt-4 font-display text-3xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Um lugar para caminhar junto.
          </p>
          <p className="mt-4 hidden max-w-sm text-sm leading-7 text-white/60 sm:block">
            Uma família que existe para amar a Deus, amar pessoas e servir o próximo com propósito.
          </p>
        </div>
        <span className="mt-7 hidden text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white/35 lg:block">
          Doulos · Comunidade Batista
        </span>
      </aside>

      <section
        className={`flex min-w-0 items-start justify-center px-5 py-8 sm:px-10 sm:py-12 lg:min-h-[100svh] lg:items-center lg:px-12 lg:py-14 xl:px-20 ${panelClassName}`}
      >
        <div className={`w-full max-w-md ${contentClassName}`}>
          <div className="mb-9 flex justify-center lg:mb-11 lg:justify-start">
            <Logo className="h-12 w-auto sm:h-14" />
          </div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#4f7795]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#0b1b2e] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#62707c] sm:text-base sm:leading-7">
            {description}
          </p>
          <div className="mt-8 sm:mt-10">{children}</div>
        </div>
      </section>
    </main>
  );
}

export function AuthPasswordField({
  id,
  label,
  value,
  onChange,
  required = true,
  minLength,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  minLength?: number;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-[#263748]">
        {label}
      </label>
      <div className="relative mt-2">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          className="min-h-12 rounded-xl border-[#d5dbe0] bg-white px-4 pr-12 text-base focus-visible:ring-[#5884a5]"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visible}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#71808c] transition-colors hover:text-[#0b1b2e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5884a5]"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export const authFieldClassName =
  "mt-2 min-h-12 rounded-xl border-[#d5dbe0] bg-white px-4 text-base focus-visible:ring-[#5884a5]";
export const authSubmitClassName =
  "min-h-12 w-full rounded-full bg-[#0b1b2e] px-7 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#163955] disabled:cursor-not-allowed disabled:opacity-55";
export const authLinkClassName =
  "font-medium text-[#245b85] underline-offset-4 transition-colors hover:text-[#153c5b] hover:underline";
