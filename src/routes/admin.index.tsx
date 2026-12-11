import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Activity,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Church,
  CircleUserRound,
  ClipboardList,
  Contact,
  CreditCard,
  Images,
  LogOut,
  Menu,
  Music2,
  PanelsTopLeft,
  Settings2,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  Upload,
  Image as ImageIcon,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { usePageTitle } from "@/hooks/usePageTitle";

function formatIsoDateToPtBr(value: string) {
  const match = value.match(/^\s*(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return value;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export default function AdminPage() {
  usePageTitle("Painel Administrativo");
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) navigate("/admin/login");
  }, [user, loading, navigate]);

  if (loading || !user) {
    return (
      <main className="admin-shell grid min-h-screen place-items-center px-6 text-sm text-slate-500">
        Carregando painel…
      </main>
    );
  }

  const navGroups = [
    {
      label: "Visão geral",
      items: [{ value: "overview", label: "Visão geral", icon: PanelsTopLeft }],
    },
    {
      label: "Conteúdo institucional",
      items: [
        { value: "about", label: "Sobre", icon: BookOpen },
        { value: "contact", label: "Contato", icon: Contact },
        { value: "donations", label: "Doações", icon: CreditCard },
      ],
    },
    {
      label: "Programação e mídia",
      items: [
        { value: "services", label: "Cultos", icon: CalendarDays },
        { value: "videos", label: "Vídeos", icon: Music2 },
        { value: "albums", label: "Álbuns", icon: Images },
      ],
    },
    {
      label: "Comunidade",
      items: [
        { value: "leaders", label: "Liderança", icon: Church },
        { value: "ministries", label: "Ministérios", icon: Users },
        { value: "members", label: "Membros", icon: CircleUserRound },
      ],
    },
    {
      label: "Gestão",
      items: [{ value: "reports", label: "Relatórios", icon: ClipboardList }],
    },
  ];

  const pageMeta: Record<string, { title: string; description: string }> = {
    overview: {
      title: "Visão geral",
      description: "Acesse rapidamente as áreas de gestão da comunidade.",
    },
    about: { title: "Sobre", description: "Gerencie as informações institucionais da comunidade." },
    contact: {
      title: "Contato",
      description: "Mantenha atualizados os canais oficiais de contato.",
    },
    donations: {
      title: "Doações",
      description: "Edite as informações de contribuição exibidas no site.",
    },
    services: { title: "Cultos", description: "Organize os horários e informações das reuniões." },
    videos: { title: "Vídeos", description: "Gerencie as mensagens e vídeos publicados." },
    albums: { title: "Álbuns", description: "Organize os álbuns e fotografias da comunidade." },
    leaders: { title: "Liderança", description: "Gerencie a apresentação da equipe de liderança." },
    ministries: { title: "Ministérios", description: "Edite as áreas de serviço da comunidade." },
    members: { title: "Membros", description: "Consulte e atualize os cadastros de membros." },
    reports: {
      title: "Relatórios de atividade",
      description: "Acompanhe quem realizou alterações e em qual área do painel.",
    },
  };

  const selectTab = (value: string) => {
    setActiveTab(value);
    setMobileNavOpen(false);
  };

  const Navigation = ({ mobile = false }: { mobile?: boolean }) => (
    <nav aria-label="Navegação administrativa" className="space-y-7">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="admin-nav-label">{group.label}</p>
          <div className="mt-2 space-y-1">
            {group.items.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => selectTab(value)}
                aria-current={activeTab === value ? "page" : undefined}
                className={`admin-nav-item ${activeTab === value ? "is-active" : ""}`}
              >
                <Icon size={16} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      {mobile && (
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="admin-mobile-close"
        >
          <X size={16} /> Fechar navegação
        </button>
      )}
    </nav>
  );

  return (
    <main className="admin-shell min-h-screen">
      <aside className="admin-sidebar hidden lg:flex">
        <div className="admin-brand">
          <Logo className="h-11 w-auto max-w-[152px] object-contain object-left brightness-0 invert" />
          <span className="admin-brand-caption">PAINEL ADMINISTRATIVO</span>
        </div>
        <div className="admin-sidebar-scroll">
          <Navigation />
        </div>
        <div className="admin-user">
          <div className="admin-user-avatar">{user.email?.slice(0, 1).toUpperCase() ?? "A"}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">Administrador</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
          <button
            type="button"
            title="Sair da conta"
            aria-label="Sair da conta"
            className="admin-signout"
            onClick={async () => {
              await signOut();
              navigate("/");
            }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {mobileNavOpen && (
        <div className="admin-mobile-backdrop lg:hidden" onClick={() => setMobileNavOpen(false)}>
          <aside className="admin-mobile-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="admin-brand">
              <Logo className="h-10 w-auto max-w-[144px] object-contain object-left brightness-0 invert" />
              <span className="admin-brand-caption">PAINEL ADMINISTRATIVO</span>
            </div>
            <div className="admin-sidebar-scroll">
              <Navigation mobile />
            </div>
            <div className="admin-user">
              <div className="admin-user-avatar">
                {user.email?.slice(0, 1).toUpperCase() ?? "A"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{user.email}</p>
              </div>
              <button
                type="button"
                title="Sair da conta"
                aria-label="Sair da conta"
                className="admin-signout"
                onClick={async () => {
                  await signOut();
                  navigate("/");
                }}
              >
                <LogOut size={16} />
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-button lg:hidden"
            aria-label="Abrir navegação"
            onClick={() => setMobileNavOpen(true)}
          >
            <Menu size={19} />
          </button>
          <div className="admin-breadcrumb">
            <span>DOULOS</span>
            <span className="text-slate-300">/</span>
            <span>Administração</span>
          </div>
          <div className="admin-topbar-user">
            <span className="admin-user-avatar">
              {user.email?.slice(0, 1).toUpperCase() ?? "A"}
            </span>
            <span className="hidden sm:block max-w-56 truncate">{user.email}</span>
            <ChevronDown size={14} className="text-slate-400" />
          </div>
        </header>
        <section className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">ESPAÇO DE GESTÃO</p>
              <h1>{pageMeta[activeTab].title}</h1>
              <p className="admin-page-description">{pageMeta[activeTab].description}</p>
            </div>
            <a href="/" target="_blank" rel="noreferrer" className="admin-view-site">
              <ExternalLink size={15} /> Ver site
            </a>
          </div>

          <Tabs
            value={activeTab === "overview" ? "about" : activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="sr-only">
              <TabsTrigger value="about">Sobre</TabsTrigger>
              <TabsTrigger value="contact">Contato</TabsTrigger>
              <TabsTrigger value="donations">Doações</TabsTrigger>
              <TabsTrigger value="services">Cultos</TabsTrigger>
              <TabsTrigger value="videos">Vídeos</TabsTrigger>
              <TabsTrigger value="ministries">Ministérios</TabsTrigger>
              <TabsTrigger value="leaders">Liderança</TabsTrigger>
              <TabsTrigger value="members">Membros</TabsTrigger>
              <TabsTrigger value="albums">Álbuns</TabsTrigger>
              <TabsTrigger value="reports">Relatórios</TabsTrigger>
            </TabsList>

            {activeTab === "overview" ? (
              <TabsContent value="about" forceMount className="mt-0">
                <AdminOverview onSelect={selectTab} />
              </TabsContent>
            ) : null}

            {activeTab === "about" && (
              <TabsContent value="about" className="mt-0">
                <ContentEditor
                  keyName="about"
                  fields={[
                    { name: "history", label: "História", textarea: true },
                    { name: "mission", label: "Missão", textarea: true },
                    { name: "vision", label: "Visão", textarea: true },
                    { name: "values", label: "Valores", textarea: true },
                  ]}
                />
              </TabsContent>
            )}

            <TabsContent value="contact" className="mt-0">
              <ContentEditor
                keyName="contact"
                fields={[
                  { name: "address", label: "Endereço" },
                  { name: "phone", label: "Telefone" },
                  { name: "email", label: "E-mail" },
                  {
                    name: "whatsapp",
                    label: "WhatsApp (apenas números, com DDI ex: 5541999999999)",
                  },
                  { name: "instagram", label: "URL Instagram" },
                  { name: "facebook", label: "URL Facebook" },
                  { name: "youtube", label: "URL YouTube" },
                  { name: "map_embed", label: "URL embed do Google Maps", textarea: true },
                ]}
              />
            </TabsContent>

            <TabsContent value="donations" className="mt-0">
              <ContentEditor
                keyName="donations"
                fields={[
                  { name: "pix_key", label: "Chave Pix" },
                  { name: "bank_info", label: "Dados bancários", textarea: true },
                  { name: "message", label: "Mensagem", textarea: true },
                ]}
              />
            </TabsContent>

            <TabsContent value="services" className="mt-0">
              <ServiceTimesEditor />
            </TabsContent>
            <TabsContent value="videos" className="mt-0">
              <VideosEditor />
            </TabsContent>
            <TabsContent value="ministries" className="mt-0">
              <MinistriesEditor />
            </TabsContent>
            <TabsContent value="leaders" className="mt-0">
              <LeadersEditor />
            </TabsContent>
            <TabsContent value="members" className="mt-0">
              <MembersEditor />
            </TabsContent>
            <TabsContent value="albums" className="mt-0">
              <AlbumsEditor />
            </TabsContent>
            <TabsContent value="reports" className="mt-0">
              <AdminActivityReports />
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </main>
  );
}

function AdminOverview({ onSelect }: { onSelect: (value: string) => void }) {
  const links = [
    {
      value: "about",
      label: "Conteúdo institucional",
      detail: "História, missão, visão e valores",
      icon: BookOpen,
    },
    {
      value: "services",
      label: "Horários dos cultos",
      detail: "Programação e informações das reuniões",
      icon: CalendarDays,
    },
    {
      value: "videos",
      label: "Vídeos e mensagens",
      detail: "Publicações do canal da comunidade",
      icon: Music2,
    },
    {
      value: "ministries",
      label: "Ministérios",
      detail: "Áreas de serviço e participação",
      icon: Users,
    },
    {
      value: "leaders",
      label: "Liderança",
      detail: "Apresentação da equipe pastoral",
      icon: Church,
    },
    {
      value: "albums",
      label: "Álbuns de fotos",
      detail: "Galerias e registros da comunidade",
      icon: Images,
    },
  ];
  return (
    <div className="admin-overview">
      <div className="admin-overview-intro">
        <span className="admin-overview-mark">
          <Settings2 size={19} />
        </span>
        <div>
          <h2>Bem-vindo à administração</h2>
          <p>Escolha uma área para atualizar o conteúdo do site.</p>
        </div>
      </div>
      <div className="admin-quick-links">
        {links.map(({ value, label, detail, icon: Icon }, index) => (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            className="admin-quick-link"
          >
            <span className="admin-quick-number">0{index + 1}</span>
            <span className="admin-quick-icon">
              <Icon size={18} strokeWidth={1.7} />
            </span>
            <span className="admin-quick-copy">
              <strong>{label}</strong>
              <small>{detail}</small>
            </span>
            <ExternalLink size={15} className="admin-quick-arrow" />
          </button>
        ))}
      </div>
      <p className="admin-overview-note">
        O conteúdo publicado aqui é exibido nas páginas públicas da Comunidade Batista Doulos.
      </p>
    </div>
  );
}

type ActivityRow = {
  id: number;
  actor_email: string | null;
  action: string;
  entity_table: string;
  entity_id: string | null;
  entity_label: string;
  created_at: string;
};

function AdminActivityReports() {
  const {
    data: events,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["admin_activity_log"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("admin_activity_log")
        .select("id, actor_email, action, entity_table, entity_id, entity_label, created_at")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return data as ActivityRow[];
    },
  });

  const actionLabel: Record<string, string> = {
    INSERT: "Criou",
    UPDATE: "Atualizou",
    DELETE: "Removeu",
  };

  return (
    <Section title="Atividade recente">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Activity size={15} className="text-sky-800" />
          <span>Mostrando as 100 ações mais recentes</span>
        </div>
        <Button variant="outline" size="sm" onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "Atualizando…" : "Atualizar relatório"}
        </Button>
      </div>

      {isLoading ? (
        <div className="admin-report-state">Carregando atividades…</div>
      ) : isError ? (
        <div className="admin-report-state admin-report-state--setup">
          <ClipboardList size={20} />
          <div>
            <strong>O registro de atividades ainda não está ativado.</strong>
            <p>
              Aplique a migration <code>20261210120000_admin_activity_log.sql</code> no Supabase. O
              relatório começará a registrar as próximas ações; ele não recupera eventos anteriores.
            </p>
          </div>
        </div>
      ) : events?.length ? (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-xs">
              <thead>
                <tr>
                  <th className="admin-report-th">Usuário</th>
                  <th className="admin-report-th">Ação</th>
                  <th className="admin-report-th">Registro</th>
                  <th className="admin-report-th">Data e horário</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td className="admin-report-td">
                      {event.actor_email ?? "Usuário autenticado"}
                    </td>
                    <td className="admin-report-td">{actionLabel[event.action] ?? event.action}</td>
                    <td className="admin-report-td">
                      <span className="font-medium text-slate-700">{event.entity_label}</span>
                      <span className="ml-2 text-[10px] text-slate-400">{event.entity_table}</span>
                    </td>
                    <td className="admin-report-td whitespace-nowrap">
                      {new Date(event.created_at).toLocaleString("pt-BR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-2 md:hidden">
            {events.map((event) => (
              <article key={event.id} className="admin-report-mobile-row">
                <div className="flex items-start justify-between gap-3">
                  <strong>{event.entity_label}</strong>
                  <time>{new Date(event.created_at).toLocaleString("pt-BR")}</time>
                </div>
                <p>
                  {event.actor_email ?? "Usuário autenticado"} ·{" "}
                  {actionLabel[event.action] ?? event.action}
                </p>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="admin-report-state">
          Nenhuma atividade registrada ainda. As ações futuras aparecerão aqui.
        </div>
      )}
      <p className="mt-4 text-[10px] leading-relaxed text-slate-400">
        O histórico guarda autor, tipo de ação, área, identificação do registro e horário. Valores
        alterados e dados pessoais não são armazenados no relatório.
      </p>
    </Section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="admin-editor-section mt-5">
      <div className="admin-section-heading">
        <h2>{title}</h2>
        <span>DOULOS · CONTEÚDO</span>
      </div>
      {children}
    </div>
  );
}

function ContentEditor({
  keyName,
  fields,
}: {
  keyName: string;
  fields: { name: string; label: string; textarea?: boolean }[];
}) {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["site_content_admin", keyName],
    queryFn: async () => {
      const { data } = await supabase
        .from("site_content")
        .select("value")
        .eq("key", keyName)
        .maybeSingle();
      return (data?.value as Record<string, string>) ?? {};
    },
  });
  const [values, setValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (data) setValues(data);
  }, [data]);

  const save = async () => {
    setBusy(true);
    const { error } = await supabase
      .from("site_content")
      .upsert({ key: keyName, value: values, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Salvo!");
    qc.invalidateQueries({ queryKey: ["site_content", keyName] });
    qc.invalidateQueries({ queryKey: ["site_content_admin", keyName] });
  };

  if (isLoading)
    return (
      <Section title="Editando">
        <p className="text-muted-foreground">Carregando...</p>
      </Section>
    );

  return (
    <Section title="Editando conteúdo">
      <div className="space-y-5">
        {fields.map((f) => (
          <div key={f.name}>
            <Label htmlFor={f.name}>{f.label}</Label>
            {f.textarea ? (
              <Textarea
                id={f.name}
                rows={4}
                value={values[f.name] ?? ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
              />
            ) : (
              <Input
                id={f.name}
                value={values[f.name] ?? ""}
                onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
              />
            )}
          </div>
        ))}
        <Button
          onClick={save}
          disabled={busy}
          className="bg-primary hover:bg-primary-dark text-primary-foreground rounded-full"
        >
          <Save size={16} className="mr-2" /> {busy ? "Salvando..." : "Salvar"}
        </Button>
      </div>
    </Section>
  );
}

type Row = Record<string, any>;

function ListEditor<T extends Row>({
  table,
  title,
  queryKey,
  emptyRow,
  columns,
}: {
  table: string;
  title: string;
  queryKey: string;
  emptyRow: Partial<T>;
  columns: { name: keyof T & string; label: string; textarea?: boolean; type?: string }[];
}) {
  const qc = useQueryClient();
  const db = supabase.from(table as never) as any;
  const { data: items, refetch } = useQuery({
    queryKey: [queryKey, "admin"],
    queryFn: async () => ((await db.select("*").order("sort_order")).data as T[]) ?? [],
  });
  const [drafts, setDrafts] = useState<Record<string, T>>({});
  const [newItem, setNewItem] = useState<Partial<T>>(emptyRow);

  useEffect(() => {
    if (items) setDrafts(Object.fromEntries(items.map((i) => [i.id, i])));
  }, [items]);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: [queryKey] });
    refetch();
  };

  const update = async (id: string) => {
    const { id: _id, created_at: _c, ...rest } = drafts[id] as any;
    const { error } = await db.update(rest).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Atualizado!");
    invalidate();
  };
  const remove = async (id: string) => {
    if (!confirm("Tem certeza?")) return;
    const { error } = await db.delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removido!");
    invalidate();
  };
  const add = async () => {
    const { error } = await db.insert(newItem as Row);
    if (error) return toast.error(error.message);
    toast.success("Adicionado!");
    setNewItem(emptyRow);
    invalidate();
  };

  return (
    <Section title={title}>
      <div className="space-y-5">
        {items?.map((it) => (
          <div
            key={it.id}
            className="border border-border rounded-xl p-4 grid gap-3 md:grid-cols-2"
          >
            {columns.map((c) => (
              <div key={c.name} className={c.textarea ? "md:col-span-2" : ""}>
                <Label>{c.label}</Label>
                {c.textarea ? (
                  <Textarea
                    rows={3}
                    value={drafts[it.id]?.[c.name] ?? ""}
                    onChange={(e) =>
                      setDrafts({
                        ...drafts,
                        [it.id]: { ...drafts[it.id], [c.name]: e.target.value },
                      })
                    }
                  />
                ) : (
                  <Input
                    type={c.type ?? "text"}
                    value={drafts[it.id]?.[c.name] ?? ""}
                    onChange={(e) =>
                      setDrafts({
                        ...drafts,
                        [it.id]: {
                          ...drafts[it.id],
                          [c.name]: c.type === "number" ? Number(e.target.value) : e.target.value,
                        },
                      })
                    }
                  />
                )}
              </div>
            ))}
            <div className="md:col-span-2 flex gap-2">
              <Button
                size="sm"
                onClick={() => update(it.id)}
                className="rounded-full bg-primary text-primary-foreground"
              >
                <Save size={14} className="mr-1" /> Salvar
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => remove(it.id)}
                className="rounded-full"
              >
                <Trash2 size={14} className="mr-1" /> Remover
              </Button>
            </div>
          </div>
        ))}

        <div className="border-2 border-dashed border-primary/30 rounded-xl p-4 grid gap-3 md:grid-cols-2 bg-accent/20">
          <h3 className="md:col-span-2 font-semibold text-primary-dark">Adicionar novo</h3>
          {columns.map((c) => (
            <div key={c.name} className={c.textarea ? "md:col-span-2" : ""}>
              <Label>{c.label}</Label>
              {c.textarea ? (
                <Textarea
                  rows={2}
                  value={(newItem[c.name] as string) ?? ""}
                  onChange={(e) => setNewItem({ ...newItem, [c.name]: e.target.value })}
                />
              ) : (
                <Input
                  type={c.type ?? "text"}
                  value={(newItem[c.name] as any) ?? ""}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      [c.name]: c.type === "number" ? Number(e.target.value) : e.target.value,
                    } as Partial<T>)
                  }
                />
              )}
            </div>
          ))}
          <div className="md:col-span-2">
            <Button onClick={add} className="rounded-full bg-primary-dark text-primary-foreground">
              <Plus size={14} className="mr-1" /> Adicionar
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

function ServiceTimesEditor() {
  return (
    <ListEditor
      table="service_times"
      title="Horários dos cultos"
      queryKey="service_times"
      emptyRow={{ name: "", day: "", time: "", description: "", sort_order: 0 }}
      columns={[
        { name: "name", label: "Nome" },
        { name: "day", label: "Dia" },
        { name: "time", label: "Horário" },
        { name: "description", label: "Descrição (opcional)", textarea: true },
        { name: "sort_order", label: "Ordem", type: "number" },
      ]}
    />
  );
}

function VideosEditor() {
  return (
    <ListEditor
      table="videos"
      title="Vídeos do YouTube"
      queryKey="videos"
      emptyRow={{ title: "", youtube_url: "", featured: false, sort_order: 0 }}
      columns={[
        { name: "title", label: "Título" },
        { name: "youtube_url", label: "URL do YouTube" },
        { name: "featured", label: "Destacar na home? (true/false)" },
        { name: "sort_order", label: "Ordem", type: "number" },
      ]}
    />
  );
}

function MinistriesEditor() {
  return (
    <ListEditor
      table="ministries"
      title="Ministérios"
      queryKey="ministries"
      emptyRow={{ name: "", description: "", icon: "Users", image_url: "", sort_order: 0 }}
      columns={[
        { name: "name", label: "Nome" },
        { name: "description", label: "Descrição", textarea: true },
        {
          name: "icon",
          label: "Ícone (lucide: Users, Heart, Music, Baby, Flame, HandHeart, Flower2...)",
        },
        { name: "image_url", label: "URL da imagem (opcional)" },
        { name: "sort_order", label: "Ordem", type: "number" },
      ]}
    />
  );
}

function LeadersEditor() {
  return (
    <ListEditor
      table="leaders"
      title="Pastores & Liderança"
      queryKey="leaders"
      emptyRow={{ name: "", role: "", bio: "", image_url: "", sort_order: 0 }}
      columns={[
        { name: "name", label: "Nome" },
        { name: "role", label: "Função" },
        { name: "bio", label: "Bio", textarea: true },
        { name: "image_url", label: "URL da foto" },
        { name: "sort_order", label: "Ordem", type: "number" },
      ]}
    />
  );
}

function MembersEditor() {
  const qc = useQueryClient();
  const db = supabase.from("members" as never) as any;
  const photoInputRef = useRef<HTMLInputElement>(null);
  const { data: members } = useQuery({
    queryKey: ["members", "admin"],
    queryFn: async () =>
      ((await db.select("*").order("display_id", { ascending: true })).data as any[]) ?? [],
  });
  const [view, setView] = useState<any | null>(null);
  const [edit, setEdit] = useState<any | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const remove = async (id: number) => {
    if (!confirm("Excluir este membro?")) return;
    const { error } = await db.delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removido!");
    qc.invalidateQueries({ queryKey: ["members"] });
  };
  const save = async () => {
    const { id, created_at, updated_at, display_id, ...rest } = edit;
    const { error } = await db.update(rest).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Atualizado!");
    setEdit(null);
    qc.invalidateQueries({ queryKey: ["members"] });
  };

  const onEditPhoto = async (file: File | undefined) => {
    if (!file || !edit) return;
    const { compressImage, ACCEPTED_IMAGE_TYPES } = await import("@/lib/image");
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) return toast.error("Use JPG, PNG ou WEBP.");
    setUploadingPhoto(true);
    try {
      const blob = await compressImage(file, { maxSize: 500, quality: 0.85 });
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
      const { error: upErr } = await supabase.storage
        .from("member-photos")
        .upload(path, blob, { contentType: "image/jpeg" });
      if (upErr) {
        toast.error("Falha no upload");
        return;
      }
      const url = supabase.storage.from("member-photos").getPublicUrl(path).data.publicUrl;
      setEdit({ ...edit, photo_url: url });
      toast.success("Foto pronta. Clique em Salvar.");
    } finally {
      setUploadingPhoto(false);
    }
  };

  return (
    <Section title="Membros cadastrados">
      <div className="flex items-center gap-2 mb-4 text-sm">
        <Users size={16} className="text-primary" />
        <span className="font-semibold text-primary-dark">
          Total: {members?.length ?? 0} membro(s)
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-accent/40 text-left">
            <tr>
              <th className="p-3 w-14">ID</th>
              <th className="p-3 w-16">Foto</th>
              <th className="p-3">Nome</th>
              <th className="p-3 hidden md:table-cell">Telefone</th>
              <th className="p-3 hidden md:table-cell">E-mail</th>
              <th className="p-3 w-44">Ações</th>
            </tr>
          </thead>
          <tbody>
            {members?.map((m) => (
              <tr key={m.id} className="border-t border-border/60">
                <td className="p-3 font-mono text-xs">{m.display_id ?? "—"}</td>
                <td className="p-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-accent/40 border border-border/60 flex items-center justify-center">
                    {m.photo_url ? (
                      <img src={m.photo_url} alt={m.name} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={14} className="text-muted-foreground" />
                    )}
                  </div>
                </td>
                <td className="p-3">{m.name}</td>
                <td className="p-3 hidden md:table-cell">{m.phone}</td>
                <td className="p-3 hidden md:table-cell">{m.email}</td>
                <td className="p-3 flex flex-wrap gap-1">
                  <Button size="sm" variant="outline" onClick={() => setView(m)}>
                    Ver
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEdit({ ...m })}>
                    Editar
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => remove(m.id)}>
                    <Trash2 size={14} />
                  </Button>
                </td>
              </tr>
            ))}
            {(!members || members.length === 0) && (
              <tr>
                <td colSpan={6} className="p-6 text-center text-muted-foreground">
                  Nenhum membro cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!view} onOpenChange={(o) => !o && setView(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogTitle>Detalhes do membro</DialogTitle>
          {view && (
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-accent/40 border border-border/60 flex items-center justify-center shrink-0">
                  {view.photo_url ? (
                    <img
                      src={view.photo_url}
                      alt={view.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon size={24} className="text-muted-foreground" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-primary-dark text-lg">{view.name}</p>
                  <p className="text-xs text-muted-foreground">ID #{view.display_id ?? "—"}</p>
                </div>
              </div>
              <p>
                <strong>Telefone:</strong> {view.phone}
              </p>
              <p>
                <strong>E-mail:</strong> {view.email}
              </p>
              <p>
                <strong>Estado civil:</strong> {view.marital_status}
              </p>
              <p>
                <strong>Aniversário:</strong> {formatIsoDateToPtBr(view.birthday)}
              </p>
              <p>
                <strong>Nacionalidade:</strong> {view.nationality}
              </p>
              <p>
                <strong>Endereço:</strong> {view.address}
              </p>
              <p className="text-xs text-muted-foreground">
                Cadastrado em {new Date(view.created_at).toLocaleString("pt-BR")}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogTitle>Editar membro</DialogTitle>
          {edit && (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden bg-accent/40 border border-border/60 flex items-center justify-center shrink-0">
                  {edit.photo_url ? (
                    <img src={edit.photo_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={24} className="text-muted-foreground" />
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    hidden
                    onChange={(e) => onEditPhoto(e.target.files?.[0])}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    type="button"
                    disabled={uploadingPhoto}
                    onClick={() => photoInputRef.current?.click()}
                  >
                    <Upload size={14} className="mr-1" />{" "}
                    {uploadingPhoto
                      ? "Enviando..."
                      : edit.photo_url
                        ? "Trocar foto"
                        : "Adicionar foto"}
                  </Button>
                  {edit.photo_url && (
                    <Button
                      size="sm"
                      variant="ghost"
                      type="button"
                      onClick={() => setEdit({ ...edit, photo_url: null })}
                    >
                      Remover foto
                    </Button>
                  )}
                </div>
              </div>
              {[
                { name: "name", label: "Nome" },
                { name: "phone", label: "Telefone" },
                { name: "email", label: "E-mail" },
                { name: "marital_status", label: "Estado civil" },
                { name: "nationality", label: "Nacionalidade" },
                { name: "birthday", label: "Aniversário" },
                { name: "address", label: "Endereço" },
              ].map((field) => (
                <div key={field.name}>
                  <Label>{field.label}</Label>
                  <Input
                    value={edit[field.name] ?? ""}
                    onChange={(e) => setEdit({ ...edit, [field.name]: e.target.value })}
                  />
                </div>
              ))}
              <Button onClick={save} className="bg-primary text-primary-foreground rounded-full">
                <Save size={14} className="mr-1" /> Salvar
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function AlbumsEditor() {
  const qc = useQueryClient();
  const db = supabase.from("photo_albums" as never) as any;
  const photosDb = supabase.from("album_photos" as never) as any;
  const { data: albums } = useQuery({
    queryKey: ["photo_albums", "admin"],
    queryFn: async () =>
      ((await db.select("*").order("album_date", { ascending: false })).data as any[]) ?? [],
  });
  const [form, setForm] = useState({
    title: "",
    description: "",
    album_date: new Date().toISOString().slice(0, 10),
  });
  const [openId, setOpenId] = useState<string | null>(null);

  const create = async () => {
    if (!form.title) return toast.error("Informe o título");
    const { error } = await db.insert(form);
    if (error) return toast.error(error.message);
    toast.success("Álbum criado!");
    setForm({ title: "", description: "", album_date: new Date().toISOString().slice(0, 10) });
    qc.invalidateQueries({ queryKey: ["photo_albums"] });
  };
  const removeAlbum = async (id: string) => {
    if (!confirm("Excluir álbum e todas as fotos?")) return;
    const { error } = await db.delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Removido!");
    qc.invalidateQueries({ queryKey: ["photo_albums"] });
  };

  return (
    <Section title="Álbuns de fotos">
      <div className="border-2 border-dashed border-primary/30 rounded-xl p-4 bg-accent/20 grid md:grid-cols-3 gap-3 mb-6">
        <div>
          <Label>Título</Label>
          <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div>
          <Label>Data</Label>
          <Input
            type="date"
            value={form.album_date}
            onChange={(e) => setForm({ ...form, album_date: e.target.value })}
          />
        </div>
        <div>
          <Label>Descrição</Label>
          <Input
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="md:col-span-3">
          <Button onClick={create} className="rounded-full bg-primary-dark text-primary-foreground">
            <Plus size={14} className="mr-1" /> Criar álbum
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {albums?.map((a) => (
          <AlbumRow
            key={a.id}
            album={a}
            onOpen={() => setOpenId(a.id)}
            onDelete={() => removeAlbum(a.id)}
          />
        ))}
        {(!albums || albums.length === 0) && (
          <p className="text-center text-muted-foreground py-6">Nenhum álbum ainda.</p>
        )}
      </div>

      {openId && <AlbumManager albumId={openId} onClose={() => setOpenId(null)} />}
    </Section>
  );
}

function AlbumRow({
  album,
  onOpen,
  onDelete,
}: {
  album: any;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const qc = useQueryClient();
  const db = supabase.from("photo_albums" as never) as any;
  const [draft, setDraft] = useState(album);
  useEffect(() => setDraft(album), [album]);

  const save = async () => {
    const { id, created_at, updated_at, ...rest } = draft;
    const { error } = await db.update(rest).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Salvo!");
    qc.invalidateQueries({ queryKey: ["photo_albums"] });
  };

  return (
    <div className="border border-border rounded-xl p-4 grid gap-3 md:grid-cols-12 items-start">
      <div className="md:col-span-2 aspect-square bg-accent/30 rounded-lg overflow-hidden flex items-center justify-center">
        {draft.cover_url ? (
          <img src={draft.cover_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <ImageIcon className="text-muted-foreground" />
        )}
      </div>
      <div className="md:col-span-10 grid gap-3 md:grid-cols-2">
        <div>
          <Label>Título</Label>
          <Input
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>
        <div>
          <Label>Data</Label>
          <Input
            type="date"
            value={draft.album_date}
            onChange={(e) => setDraft({ ...draft, album_date: e.target.value })}
          />
        </div>
        <div className="md:col-span-2">
          <Label>Descrição</Label>
          <Textarea
            rows={2}
            value={draft.description ?? ""}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </div>
        <div className="md:col-span-2 flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={save}
            className="rounded-full bg-primary text-primary-foreground"
          >
            <Save size={14} className="mr-1" /> Salvar
          </Button>
          <Button size="sm" variant="outline" onClick={onOpen} className="rounded-full">
            <ImageIcon size={14} className="mr-1" /> Gerenciar fotos
          </Button>
          <Button size="sm" variant="destructive" onClick={onDelete} className="rounded-full">
            <Trash2 size={14} className="mr-1" /> Excluir álbum
          </Button>
        </div>
      </div>
    </div>
  );
}

function AlbumManager({ albumId, onClose }: { albumId: string; onClose: () => void }) {
  const qc = useQueryClient();
  const photosDb = supabase.from("album_photos" as never) as any;
  const albumDb = supabase.from("photo_albums" as never) as any;
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const { data: photos } = useQuery({
    queryKey: ["album_photos", albumId, "admin"],
    queryFn: async () =>
      ((await photosDb.select("*").eq("album_id", albumId).order("sort_order")).data as any[]) ??
      [],
  });

  const upload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    let firstUrl: string | null = null;
    for (const file of Array.from(files)) {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name}: não é imagem`);
        continue;
      }
      if (file.size > 8 * 1024 * 1024) {
        toast.error(`${file.name}: maior que 8MB`);
        continue;
      }
      const path = `${albumId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
      const { error: upErr } = await supabase.storage
        .from("album-photos")
        .upload(path, file, { cacheControl: "3600" });
      if (upErr) {
        toast.error(upErr.message);
        continue;
      }
      const {
        data: { publicUrl },
      } = supabase.storage.from("album-photos").getPublicUrl(path);
      if (!firstUrl) firstUrl = publicUrl;
      await photosDb.insert({ album_id: albumId, image_url: publicUrl, storage_path: path });
    }
    // Set cover if not set
    const { data: album } = await albumDb.select("cover_url").eq("id", albumId).maybeSingle();
    if (album && !album.cover_url && firstUrl) {
      await albumDb.update({ cover_url: firstUrl }).eq("id", albumId);
      qc.invalidateQueries({ queryKey: ["photo_albums"] });
    }
    setBusy(false);
    qc.invalidateQueries({ queryKey: ["album_photos"] });
    toast.success("Upload concluído!");
  };

  const removePhoto = async (p: any) => {
    if (!confirm("Excluir esta foto?")) return;
    if (p.storage_path) await supabase.storage.from("album-photos").remove([p.storage_path]);
    await photosDb.delete().eq("id", p.id);
    qc.invalidateQueries({ queryKey: ["album_photos"] });
    toast.success("Foto removida");
  };

  const setCover = async (url: string) => {
    await albumDb.update({ cover_url: url }).eq("id", albumId);
    qc.invalidateQueries({ queryKey: ["photo_albums"] });
    toast.success("Capa atualizada");
  };

  return (
    <Dialog open={true} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogTitle>Fotos do álbum</DialogTitle>
        <div className="flex gap-2 items-center">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => upload(e.target.files)}
          />
          <Button
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="bg-primary text-primary-foreground rounded-full"
          >
            <Upload size={14} className="mr-1" /> {busy ? "Enviando..." : "Enviar fotos"}
          </Button>
          <span className="text-xs text-muted-foreground">JPG/PNG até 8MB</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {photos?.map((p) => (
            <div
              key={p.id}
              className="relative group rounded-lg overflow-hidden bg-accent/30 aspect-square"
            >
              <img src={p.image_url} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-2 p-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setCover(p.image_url)}
                  className="text-xs"
                >
                  Definir capa
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => removePhoto(p)}
                  className="text-xs"
                >
                  <Trash2 size={12} /> Excluir
                </Button>
              </div>
            </div>
          ))}
          {(!photos || photos.length === 0) && (
            <p className="col-span-full text-center text-muted-foreground py-6">
              Nenhuma foto. Envie agora.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
