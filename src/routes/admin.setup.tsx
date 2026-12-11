import { Link, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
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

export default function SetupPage() {
  usePageTitle("Criar conta de administrador");
  const navigate = useNavigate();
  const { signUp, signIn } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const { error } = await signUp(form.email, form.password);
    if (error) {
      setBusy(false);
      return toast.error(error);
    }
    const { error: signInError } = await signIn(form.email, form.password);
    setBusy(false);
    if (signInError) {
      toast.success("Conta criada! Faça login.");
      navigate("/admin/login");
      return;
    }
    toast.success("Conta criada!");
    navigate("/admin");
  };

  return (
    <AuthPageShell
      eyebrow="Acesso seguro"
      title="Criar conta"
      description="Configure uma conta de administrador para acessar o painel."
    >
      <form onSubmit={onSubmit} className="space-y-5" aria-busy={busy}>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-[#263748]">
            E-mail
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
            maxLength={255}
            className={authFieldClassName}
          />
        </div>
        <AuthPasswordField
          id="password"
          label="Senha"
          value={form.password}
          onChange={(password) => setForm({ ...form, password })}
          autoComplete="new-password"
          minLength={6}
        />
        <p className="text-xs leading-5 text-[#7a8791]">Use pelo menos 6 caracteres.</p>
        <Button type="submit" disabled={busy} className={authSubmitClassName}>
          {busy ? "Criando…" : "Criar conta"}
        </Button>
      </form>
      <p className="mt-8 border-t border-[#e2e6e9] pt-6 text-center text-sm text-[#65727e]">
        Já tem conta?{" "}
        <Link to="/admin/login" className={authLinkClassName}>
          Entrar
        </Link>
      </p>
    </AuthPageShell>
  );
}
