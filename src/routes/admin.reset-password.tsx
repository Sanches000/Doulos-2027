import { useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AuthPageShell, AuthPasswordField, authSubmitClassName } from "@/components/AuthPageShell";
import { useAuth } from "@/lib/auth";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function ResetPage() {
  usePageTitle("Redefinir senha");
  const { updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const { error } = await updatePassword(password);
    setBusy(false);
    if (error) return toast.error(error);
    toast.success("Senha redefinida!");
    navigate("/admin");
  };

  return (
    <AuthPageShell
      eyebrow="Atualização de acesso"
      title="Nova senha"
      description="Escolha uma senha com pelo menos 6 caracteres para voltar ao painel."
    >
      <form onSubmit={onSubmit} className="space-y-5" aria-busy={busy}>
        <AuthPasswordField
          id="password"
          label="Nova senha"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          minLength={6}
        />
        <Button type="submit" disabled={busy} className={authSubmitClassName}>
          {busy ? "Salvando…" : "Salvar nova senha"}
        </Button>
      </form>
    </AuthPageShell>
  );
}
