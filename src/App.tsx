import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router-dom";

const HomePage = lazy(() => import("./routes/index"));
const SobrePage = lazy(() => import("./routes/sobre"));
const LiderancaPage = lazy(() => import("./routes/lideranca"));
const CultosPage = lazy(() => import("./routes/cultos"));
const MinisteriosPage = lazy(() => import("./routes/ministerios"));
const DoacoesPage = lazy(() => import("./routes/doacoes"));
const ContatoPage = lazy(() => import("./routes/contato"));
const MembrosCadastroPage = lazy(() => import("./routes/membros-cadastro"));
const AdminPage = lazy(() => import("./routes/admin.index"));
const AdminLoginPage = lazy(() => import("./routes/admin.login"));
const AdminSetupPage = lazy(() => import("./routes/admin.setup"));
const AdminForgotPage = lazy(() => import("./routes/admin.forgot-password"));
const AdminResetPage = lazy(() => import("./routes/admin.reset-password"));

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-primary-dark">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary-dark transition"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-sm font-medium text-muted-foreground">Carregando...</div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/lideranca" element={<LiderancaPage />} />
        <Route path="/cultos" element={<CultosPage />} />
        <Route path="/ministerios" element={<MinisteriosPage />} />
        <Route path="/doacoes" element={<DoacoesPage />} />
        <Route path="/contato" element={<ContatoPage />} />
        <Route path="/membros-cadastro" element={<MembrosCadastroPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/setup" element={<AdminSetupPage />} />
        <Route path="/admin/forgot-password" element={<AdminForgotPage />} />
        <Route path="/admin/reset-password" element={<AdminResetPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
