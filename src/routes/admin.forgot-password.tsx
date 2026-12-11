import { Link } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AuthPageShell,
  authFieldClassName,
  authLinkClassName,
  authSubmitClassName,
} from "@/components/AuthPageShell";
import { useAuth } from "@/lib/auth";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function ForgotPage() {
  usePageTitle("Recuperar senha");
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const { error } = await resetPassword(email);
    setBusy(false);
    if (error) return toast.error(error);
    setSent(true);
    toast.success("E-mail de recuperação solicitado.");
  };

  return (
    <AuthPageShell
      eyebrow="Recuperação de acesso"
      title={sent ? "Confira seu e-mail" : "Recuperar senha"}
      description={
        sent
          ? "Se este endereço estiver vinculado a uma conta, você receberá as instruções para redefinir sua senha."
          : "Informe o e-mail da sua conta. Enviaremos as instruções para criar uma nova senha."
      }
    >
      {sent ? (
        <div
          role="status"
          className="rounded-xl border border-[#d9e3e9] bg-white p-5 text-sm leading-6 text-[#536371]"
        >
          O link de recuperação direciona você de volta ao site para concluir a troca da senha.
          Confira também a pasta de spam.
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5" aria-busy={busy}>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-[#263748]">
              E-mail
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={255}
              className={authFieldClassName}
            />
          </div>
          <Button type="submit" disabled={busy} className={authSubmitClassName}>
            {busy ? "Enviando…" : "Solicitar recuperação"}
          </Button>
        </form>
      )}
      <p className="mt-8 border-t border-[#e2e6e9] pt-6 text-center text-sm text-[#65727e]">
        <Link to="/admin/login" className={authLinkClassName}>
          Voltar ao login
        </Link>
      </p>
    </AuthPageShell>
  );
}
