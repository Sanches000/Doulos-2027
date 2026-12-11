import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AuthPageShell,
  AuthPasswordField,
  authFieldClassName,
  authLinkClassName,
  authSubmitClassName,
} from "@/components/AuthPageShell";
import { useAuth } from "@/lib/auth";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function LoginPage() {
  usePageTitle("Acesso administrativo");
  const { signIn, user, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate("/admin");
  }, [user, loading, navigate]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const { error } = await signIn(email, password);
    setBusy(false);
    if (error) return toast.error(error);
    toast.success("Bem-vindo!");
    navigate("/admin");
  };

  return (
    <AuthPageShell
      eyebrow="Acesso seguro"
      title="Painel Administrativo"
      description="Acesse sua conta para gerenciar a comunidade."
    >
      <form onSubmit={onSubmit} className="space-y-5" aria-busy={busy}>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-[#263748]">
            E-mail
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            maxLength={255}
            className={authFieldClassName}
          />
        </div>
        <AuthPasswordField
          id="password"
          label="Senha"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />
        <div className="flex justify-end">
          <Link to="/admin/forgot-password" className={`text-sm ${authLinkClassName}`}>
            Esqueci minha senha
          </Link>
        </div>
        <Button type="submit" disabled={busy || loading} className={authSubmitClassName}>
          {busy ? "Entrando…" : "Entrar"}
        </Button>
      </form>
    </AuthPageShell>
  );
}
