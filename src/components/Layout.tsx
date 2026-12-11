import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export function Layout({
  children,
  immersiveHeader = false,
}: {
  children: ReactNode;
  immersiveHeader?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header immersive={immersiveHeader} />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
