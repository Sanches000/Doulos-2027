import logo from "@/assets/logo-doulos-header.png";

export function Logo({
  className = "h-12 md:h-14 lg:h-16 w-auto",
}: {
  className?: string;
  showText?: boolean;
}) {
  return <img src={logo} alt="Comunidade Batista Doulos" className={className} />;
}
