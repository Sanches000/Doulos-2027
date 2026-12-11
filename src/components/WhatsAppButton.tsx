import { MessageCircle } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

export function WhatsAppButton() {
  const { data } = useSiteContent<{ whatsapp?: string }>("contact");
  const phone = data?.whatsapp;
  if (!phone) return null;
  const href = `https://wa.me/${phone}?text=${encodeURIComponent("Olá! Gostaria de fazer uma visita à Comunidade Batista Doulos.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3.5 rounded-full shadow-elegant hover:scale-105 transition-transform"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle size={22} fill="white" />
      <span className="hidden sm:inline font-medium text-sm">Fazer uma visita</span>
    </a>
  );
}
