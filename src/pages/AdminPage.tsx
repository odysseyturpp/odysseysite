import React, { useEffect, useState } from 'react';
import {
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Check,
  Database,
  ShieldAlert,
  Lock,
  Copy,
  Users,
} from 'lucide-react';
import { useOdyssey } from '../context/OdysseyContext';
import {
  addAdminMember,
  deleteAdminMember,
  deleteEntity,
  fetchAdminMembers,
  fetchInquiries,
  saveCruise,
  saveDestination,
  saveExcursion,
  saveExperience,
  saveInstagramPost,
  savePark,
  saveResource,
  saveReview,
  saveSiteSettings,
  seedEditorialCatalogToFirestore,
  updateInquiryStatus,
} from '../services/firestoreService';
import {
  AdminMemberItem,
  CruiseItem,
  Destination,
  ExcursionAvailability,
  ExcursionItem,
  ExperienceItem,
  InquiryItem,
  InstagramPostItem,
  ParkItem,
  PlateTone,
  Region,
  ResourceItem,
  ReviewItem,
  SiteSettings,
} from '../types/odyssey';
import { ONLINE_STORE_CATEGORIES, REGIONS_ORDER } from '../data/editorialCatalog';
import { ADMIN_BOOTSTRAP_EMAILS, formatFirebaseAuthError } from '../utils/adminAuth';
import { slugify } from '../utils/whatsapp';
import { formatDateBR } from '../utils/calendar';

type AdminTab =
  | 'overview'
  | 'destinations'
  | 'experiences'
  | 'parks'
  | 'cruises'
  | 'excursions'
  | 'reviews'
  | 'instagram'
  | 'resources'
  | 'admins'
  | 'settings';

const TAB_LABELS: { id: AdminTab; label: string }[] = [
  { id: 'overview', label: 'Solicitações' },
  { id: 'destinations', label: 'Destinos' },
  { id: 'experiences', label: 'Experiências' },
  { id: 'parks', label: 'Parques' },
  { id: 'cruises', label: 'Cruzeiros' },
  { id: 'excursions', label: 'Excursões' },
  { id: 'reviews', label: 'Depoimentos' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'resources', label: 'PDFs' },
  { id: 'admins', label: 'Administradores' },
  { id: 'settings', label: 'Configurações' },
];

export const AdminPage: React.FC = () => {
  const {
    authReady,
    user,
    isAdmin,
    signInAdmin,
    signOutAdmin,
    settings,
    destinations,
    experiences,
    parks,
    cruises,
    excursions,
    instagramPosts,
    resources,
    reviews,
    refreshAdminData,
    usingEditorialFallback,
  } = useOdyssey();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [adminMembers, setAdminMembers] = useState<AdminMemberItem[]>([]);
  const [adminDraft, setAdminDraft] = useState({ uid: '', email: '', displayName: '' });
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [copiedUid, setCopiedUid] = useState(false);

  // Settings draft
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(settings);

  // Entity drafts
  const [destEditingId, setDestEditingId] = useState<string | null>(null);
  const [destDraft, setDestDraft] = useState({
    name: '',
    slug: '',
    country: '',
    region: 'Brasil' as Region,
    excerpt: '',
    description: '',
    coverImage: '',
    videoUrl: '',
    attractionsText: '',
    gastronomy: '',
    curiosities: '',
    bestTime: '',
    experiencesText: '',
    usefulInfo: '',
    coordinates: '',
    tone: 'deep' as PlateTone,
    seoTitle: '',
    seoDescription: '',
    featured: false,
    published: true,
  });

  const [expEditingId, setExpEditingId] = useState<string | null>(null);
  const [expDraft, setExpDraft] = useState({
    title: '',
    slug: '',
    subtitle: '',
    description: '',
    coverImage: '',
    filterRegion: 'Brasil',
    order: 0,
    published: true,
  });

  const [parkEditingId, setParkEditingId] = useState<string | null>(null);
  const [parkDraft, setParkDraft] = useState({
    name: '',
    slug: '',
    location: '',
    category: 'Temático' as ParkItem['category'],
    scope: 'Nacional' as ParkItem['scope'],
    description: '',
    coverImage: '',
    highlights: '',
    ticketUrl: '',
    published: true,
  });

  const [cruiseEditingId, setCruiseEditingId] = useState<string | null>(null);
  const [cruiseDraft, setCruiseDraft] = useState({
    company: '',
    shipName: '',
    route: '',
    duration: '',
    scope: 'Nacional' as CruiseItem['scope'],
    description: '',
    coverImage: '',
    videoUrl: '',
    experienceInfo: '',
    offersConditions: '',
    published: true,
  });

  const [excEditingId, setExcEditingId] = useState<string | null>(null);
  const [excDraft, setExcDraft] = useState({
    title: '',
    destination: '',
    date: '',
    time: '',
    boardingLocation: '',
    priceText: '',
    agePolicy: '',
    transportInfo: '',
    availability: 'Disponível' as ExcursionAvailability,
    description: '',
    coverImage: '',
    published: true,
  });

  const [igEditingId, setIgEditingId] = useState<string | null>(null);
  const [igDraft, setIgDraft] = useState({
    caption: '',
    imageUrl: '',
    postUrl: '',
    mediaType: 'image' as InstagramPostItem['mediaType'],
    published: true,
  });

  const [resEditingId, setResEditingId] = useState<string | null>(null);
  const [resDraft, setResDraft] = useState({
    title: '',
    description: '',
    fileUrl: '',
    category: '',
    published: true,
  });

  const [revEditingId, setRevEditingId] = useState<string | null>(null);
  const [revDraft, setRevDraft] = useState({
    authorName: '',
    city: '',
    tripLabel: '',
    tripDate: '',
    rating: 5,
    comment: '',
    isExample: false,
    published: true,
  });

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    if (!isAdmin) return;
    void refreshAdminData();
    void fetchInquiries()
      .then(setInquiries)
      .catch(() => setInquiries([]));
    void fetchAdminMembers()
      .then(setAdminMembers)
      .catch(() => setAdminMembers([]));
  }, [isAdmin, refreshAdminData]);

  const notify = (msg: string) => {
    setErrorMsg('');
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 4000);
  };

  const fail = (err: unknown) => {
    setFeedback('');
    setErrorMsg(
      err instanceof Error
        ? 'Operação não concluída. Verifique as permissões ou os campos preenchidos.'
        : 'Erro ao salvar dados.',
    );
  };

  const runAction = async (fn: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    setErrorMsg('');
    try {
      await fn();
      await refreshAdminData();
      notify(successMessage);
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setErrorMsg('');
    try {
      await signInAdmin();
    } catch (err) {
      setFeedback('');
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleCopyUid = async (uid: string) => {
    try {
      await navigator.clipboard.writeText(uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 2500);
    } catch {
      setCopiedUid(false);
    }
  };

  if (!authReady) {
    return (
      <div className="pt-32 pb-24 text-center text-sm text-[#788993]">
        Verificando autenticação...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-20 min-h-screen bg-[#F5F7F8] flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full bg-white border border-[#092B40]/12 p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 text-[#092B40]">
            <Lock size={22} className="text-[#B99A69]" />
            <p className="text-xs font-medium tracking-[0.14em] text-[#B99A69]">
              Painel administrativo
            </p>
          </div>
          <h1 className="font-display text-3xl text-[#092B40]">
            Acesso restrito Odyssey Tur
          </h1>
          <p className="text-sm text-[#788993] leading-relaxed">
            Entre com a conta Google autorizada no Firebase Authentication para
            gerenciar destinos, experiências, parques, cruzeiros, excursões,
            depoimentos, configurações e solicitações de clientes.
          </p>
          <button
            type="button"
            disabled={signingIn}
            onClick={() => void handleGoogleSignIn()}
            className="w-full py-3.5 bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] transition-colors disabled:opacity-60"
          >
            {signingIn ? 'Abrindo login Google...' : 'Entrar com Google'}
          </button>
          <p className="text-xs text-[#788993] leading-relaxed">
            O acesso é liberado apenas para e-mails verificados autorizados nas
            regras do Firebase ou cadastrados na coleção de administradores.
          </p>
          {errorMsg && (
            <div role="alert" className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">
              {errorMsg}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-20 min-h-screen bg-[#F5F7F8] flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full bg-white border border-[#092B40]/12 p-8 sm:p-10 space-y-5">
          <ShieldAlert size={28} className="text-amber-700" />
          <h1 className="font-display text-2xl text-[#092B40]">
            Conta sem permissão administrativa
          </h1>
          <p className="text-sm text-[#788993] leading-relaxed">
            Você entrou como <strong className="text-[#092B40]">{user.email}</strong>
            {!user.emailVerified && ' (e-mail ainda não verificado)'}, mas este
            acesso não está autorizado a gerenciar o portal da Odyssey Tur.
          </p>
          <div className="p-3.5 bg-[#F5F7F8] border border-[#092B40]/10 space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#788993]">
              Seu UID no Firebase
            </p>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs text-[#092B40] break-all">{user.uid}</code>
              <button
                type="button"
                onClick={() => void handleCopyUid(user.uid)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#092B40]/20 text-[#092B40] hover:bg-white shrink-0"
              >
                {copiedUid ? <Check size={13} /> : <Copy size={13} />}
                {copiedUid ? 'Copiado' : 'Copiar UID'}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={signingIn}
              onClick={() => void handleGoogleSignIn()}
              className="px-5 py-3 bg-[#092B40] text-white text-sm font-medium hover:bg-[#124B68] disabled:opacity-60"
            >
              {signingIn ? 'Abrindo...' : 'Trocar conta Google'}
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="px-5 py-3 border border-[#092B40]/20 text-sm font-medium text-[#092B40] hover:bg-[#F5F7F8]"
            >
              Sair
            </button>
          </div>
          {errorMsg && (
            <div role="alert" className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">
              {errorMsg}
            </div>
          )}
        </div>
      </div>
    );
  }

  const fieldCls =
    'w-full px-3.5 py-2.5 bg-white border border-[#092B40]/15 text-sm focus:border-[#246783] focus:outline-none';
  const labelCls = 'block text-xs font-medium text-[#092B40] mb-1';

  return (
    <div className="pt-20 min-h-screen bg-[#F5F7F8]">
      {/* Admin Top Header */}
      <div className="bg-[#092B40] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#B99A69]">
              Gestão de conteúdo
            </p>
            <h1 className="font-display text-3xl">Painel Odyssey Tur</h1>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#DCE8ED]">
            <span>{user.email}</span>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/30 text-white hover:bg-white/10"
            >
              <LogOut size={14} />
              Sair
            </button>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex overflow-x-auto gap-1">
          {TAB_LABELS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-[#B99A69] text-white'
                  : 'border-transparent text-[#DCE8ED]/75 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-10 space-y-6">
        {feedback && (
          <div className="p-4 bg-[#DCE8ED] text-[#092B40] text-sm flex items-center gap-2">
            <Check size={16} />
            {feedback}
          </div>
        )}
        {errorMsg && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-900 text-sm">
            {errorMsg}
          </div>
        )}

        {/* TAB: OVERVIEW & INQUIRIES */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white border border-[#092B40]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl text-[#092B40]">
                  Catálogo editorial no banco de dados
                </h2>
                <p className="text-xs text-[#788993]">
                  {usingEditorialFallback
                    ? 'Os 20 destinos, 8 experiências, 8 parques e 4 relatos ilustrativos estão sendo exibidos do catálogo inicial. Clique ao lado para gravá-los no Firestore e poder editá-los/removê-los.'
                    : `${destinations.length} destinos · ${experiences.length} experiências · ${parks.length} parques · ${cruises.length} cruzeiros · ${excursions.length} excursões · ${reviews.length} depoimentos`}
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void runAction(
                    seedEditorialCatalogToFirestore,
                    'Catálogo editorial gravado no Firestore com sucesso.',
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#124B68] text-white text-xs font-semibold hover:bg-[#092B40] disabled:opacity-60 shrink-0"
              >
                <Database size={14} />
                Importar catálogo editorial inicial
              </button>
            </div>

            <div className="bg-white border border-[#092B40]/10 p-6 space-y-5">
              <h2 className="font-display text-2xl text-[#092B40]">
                Solicitações recebidas ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#788993]">
                  Nenhuma solicitação de viagem ou contato recebida ainda.
                </p>
              ) : (
                <div className="divide-y divide-[#092B40]/10">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="py-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-[#788993]">
                          {inq.type === 'trip_plan' ? 'Planejamento' : 'Contato'} ·{' '}
                          {inq.email}
                          {inq.whatsapp ? ` · ${inq.whatsapp}` : ''}
                        </p>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status de ${inq.name}`}
                            value={inq.status}
                            onChange={(e) => {
                              const next = e.target.value as InquiryItem['status'];
                              if (!inq.id) return;
                              void runAction(async () => {
                                await updateInquiryStatus(inq.id!, next);
                                setInquiries(await fetchInquiries());
                              }, 'Status atualizado.');
                            }}
                            className="px-2.5 py-1 border border-[#092B40]/15 text-xs bg-white"
                          >
                            <option value="new">Novo</option>
                            <option value="in_progress">Em atendimento</option>
                            <option value="resolved">Concluído</option>
                          </select>
                          <button
                            type="button"
                            aria-label={`Excluir solicitação de ${inq.name}`}
                            onClick={() => {
                              if (!inq.id) return;
                              void runAction(async () => {
                                await deleteEntity('inquiries', inq.id!);
                                setInquiries(await fetchInquiries());
                              }, 'Solicitação excluída.');
                            }}
                            className="p-1.5 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                      <h3 className="font-display text-xl text-[#092B40]">{inq.name}</h3>
                      {inq.destination && (
                        <p className="text-xs text-[#124B68]">
                          Destino: {inq.destination}
                          {inq.origin ? ` · Origem: ${inq.origin}` : ''}
                          {inq.travelPeriod ? ` · Período: ${inq.travelPeriod}` : ''}
                          {typeof inq.adults === 'number' ? ` · ${inq.adults} adulto(s)` : ''}
                          {typeof inq.children === 'number' ? ` · ${inq.children} criança(s)` : ''}
                        </p>
                      )}
                      {inq.message && (
                        <p className="text-sm text-[#17232B]/80">{inq.message}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: DESTINATIONS */}
        {tab === 'destinations' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveDestination(
                    {
                      name: destDraft.name,
                      slug: destDraft.slug || slugify(destDraft.name),
                      country: destDraft.country,
                      region: destDraft.region,
                      excerpt: destDraft.excerpt,
                      description: destDraft.description,
                      coverImage: destDraft.coverImage,
                      videoUrl: destDraft.videoUrl,
                      attractions: destDraft.attractionsText
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                      gastronomy: destDraft.gastronomy,
                      curiosities: destDraft.curiosities,
                      bestTime: destDraft.bestTime,
                      experiences: destDraft.experiencesText
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                      usefulInfo: destDraft.usefulInfo,
                      coordinates: destDraft.coordinates,
                      tone: destDraft.tone,
                      seoTitle: destDraft.seoTitle,
                      seoDescription: destDraft.seoDescription,
                      featured: destDraft.featured,
                      published: destDraft.published,
                      isDemo: false,
                    },
                    destEditingId || undefined,
                  );
                  setDestEditingId(null);
                  setDestDraft({
                    name: '',
                    slug: '',
                    country: '',
                    region: 'Brasil',
                    excerpt: '',
                    description: '',
                    coverImage: '',
                    videoUrl: '',
                    attractionsText: '',
                    gastronomy: '',
                    curiosities: '',
                    bestTime: '',
                    experiencesText: '',
                    usefulInfo: '',
                    coordinates: '',
                    tone: 'deep',
                    seoTitle: '',
                    seoDescription: '',
                    featured: false,
                    published: true,
                  });
                }, 'Destino salvo.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {destEditingId ? 'Editar destino' : 'Novo destino'}
              </h2>
              <div>
                <label className={labelCls}>Nome *</label>
                <input required className={fieldCls} value={destDraft.name} onChange={(e) => setDestDraft({ ...destDraft, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>País *</label>
                  <input required className={fieldCls} value={destDraft.country} onChange={(e) => setDestDraft({ ...destDraft, country: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Região</label>
                  <select className={fieldCls} value={destDraft.region} onChange={(e) => setDestDraft({ ...destDraft, region: e.target.value as Region })}>
                    {REGIONS_ORDER.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelCls}>Resumo curto *</label>
                <input required className={fieldCls} value={destDraft.excerpt} onChange={(e) => setDestDraft({ ...destDraft, excerpt: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Descrição completa *</label>
                <textarea required rows={3} className={fieldCls} value={destDraft.description} onChange={(e) => setDestDraft({ ...destDraft, description: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL da imagem de capa</label>
                <input className={fieldCls} value={destDraft.coverImage} onChange={(e) => setDestDraft({ ...destDraft, coverImage: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Atrações (uma por linha)</label>
                <textarea rows={2} className={fieldCls} value={destDraft.attractionsText} onChange={(e) => setDestDraft({ ...destDraft, attractionsText: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Gastronomia</label>
                <input className={fieldCls} value={destDraft.gastronomy} onChange={(e) => setDestDraft({ ...destDraft, gastronomy: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Melhor época</label>
                <input className={fieldCls} value={destDraft.bestTime} onChange={(e) => setDestDraft({ ...destDraft, bestTime: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Experiências (vírgula)</label>
                  <input className={fieldCls} value={destDraft.experiencesText} onChange={(e) => setDestDraft({ ...destDraft, experiencesText: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Cor da placa</label>
                  <select className={fieldCls} value={destDraft.tone} onChange={(e) => setDestDraft({ ...destDraft, tone: e.target.value as PlateTone })}>
                    <option value="deep">Ocean Deep</option>
                    <option value="blue">Ocean Blue</option>
                    <option value="mid">Azul Intermediário</option>
                    <option value="ice">Azul Claro</option>
                    <option value="champagne">Champagne</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-5 text-xs">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={destDraft.featured} onChange={(e) => setDestDraft({ ...destDraft, featured: e.target.checked })} />
                  Destaque na home
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={destDraft.published} onChange={(e) => setDestDraft({ ...destDraft, published: e.target.checked })} />
                  Publicado
                </label>
              </div>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68]">
                <Plus size={14} className="inline mr-1" />
                {destEditingId ? 'Atualizar destino' : 'Salvar destino'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {destinations.map((d: Destination) => (
                <div key={d.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#788993]">
                      {d.region} · {d.country} · {d.published ? 'Publicado' : 'Rascunho'}
                      {d.featured ? ' · Destaque' : ''}
                    </p>
                    <p className="font-display text-xl text-[#092B40]">{d.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label={`Editar ${d.name}`}
                      onClick={() => {
                        setDestEditingId(d.id);
                        setDestDraft({
                          name: d.name,
                          slug: d.slug,
                          country: d.country,
                          region: d.region,
                          excerpt: d.excerpt,
                          description: d.description,
                          coverImage: d.coverImage || '',
                          videoUrl: d.videoUrl || '',
                          attractionsText: (d.attractions || []).join('\n'),
                          gastronomy: d.gastronomy || '',
                          curiosities: d.curiosities || '',
                          bestTime: d.bestTime || '',
                          experiencesText: (d.experiences || []).join(', '),
                          usefulInfo: d.usefulInfo || '',
                          coordinates: d.coordinates || '',
                          tone: d.tone || 'deep',
                          seoTitle: d.seoTitle || '',
                          seoDescription: d.seoDescription || '',
                          featured: d.featured,
                          published: d.published,
                        });
                      }}
                      className="p-2 text-[#124B68] hover:bg-[#DCE8ED]"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Excluir ${d.name}`}
                      onClick={() =>
                        void runAction(() => deleteEntity('destinations', d.id), 'Destino excluído.')
                      }
                      className="p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: EXPERIENCES */}
        {tab === 'experiences' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveExperience(
                    {
                      title: expDraft.title,
                      slug: expDraft.slug || slugify(expDraft.title),
                      subtitle: expDraft.subtitle,
                      description: expDraft.description,
                      coverImage: expDraft.coverImage,
                      filterRegion: expDraft.filterRegion,
                      order: expDraft.order,
                      published: expDraft.published,
                    },
                    expEditingId || undefined,
                  );
                  setExpEditingId(null);
                  setExpDraft({ title: '', slug: '', subtitle: '', description: '', coverImage: '', filterRegion: 'Brasil', order: 0, published: true });
                }, 'Experiência salva.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {expEditingId ? 'Editar experiência' : 'Nova experiência'}
              </h2>
              <div>
                <label className={labelCls}>Título *</label>
                <input required className={fieldCls} value={expDraft.title} onChange={(e) => setExpDraft({ ...expDraft, title: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Subtítulo</label>
                <input className={fieldCls} value={expDraft.subtitle} onChange={(e) => setExpDraft({ ...expDraft, subtitle: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Descrição *</label>
                <textarea required rows={3} className={fieldCls} value={expDraft.description} onChange={(e) => setExpDraft({ ...expDraft, description: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL da imagem</label>
                <input className={fieldCls} value={expDraft.coverImage} onChange={(e) => setExpDraft({ ...expDraft, coverImage: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={expDraft.published} onChange={(e) => setExpDraft({ ...expDraft, published: e.target.checked })} />
                Publicado
              </label>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar experiência
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {experiences.map((item: ExperienceItem) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#788993]">{item.published ? 'Publicado' : 'Rascunho'}</p>
                    <p className="font-display text-xl text-[#092B40]">{item.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setExpEditingId(item.id); setExpDraft({ title: item.title, slug: item.slug, subtitle: item.subtitle || '', description: item.description, coverImage: item.coverImage || '', filterRegion: item.filterRegion || 'Brasil', order: item.order || 0, published: item.published }); }} className="p-2 text-[#124B68] hover:bg-[#DCE8ED]"><Edit3 size={15} /></button>
                    <button type="button" onClick={() => void runAction(() => deleteEntity('experiences', item.id), 'Excluído.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PARKS */}
        {tab === 'parks' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await savePark(
                    {
                      name: parkDraft.name,
                      slug: parkDraft.slug || slugify(parkDraft.name),
                      location: parkDraft.location,
                      category: parkDraft.category,
                      scope: parkDraft.scope,
                      description: parkDraft.description,
                      coverImage: parkDraft.coverImage,
                      highlights: parkDraft.highlights,
                      ticketUrl: parkDraft.ticketUrl,
                      published: parkDraft.published,
                    },
                    parkEditingId || undefined,
                  );
                  setParkEditingId(null);
                  setParkDraft({ name: '', slug: '', location: '', category: 'Temático', scope: 'Nacional', description: '', coverImage: '', highlights: '', ticketUrl: '', published: true });
                }, 'Parque salvo.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {parkEditingId ? 'Editar parque' : 'Novo parque'}
              </h2>
              <div>
                <label className={labelCls}>Nome *</label>
                <input required className={fieldCls} value={parkDraft.name} onChange={(e) => setParkDraft({ ...parkDraft, name: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Localização *</label>
                <input required className={fieldCls} value={parkDraft.location} onChange={(e) => setParkDraft({ ...parkDraft, location: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select className={fieldCls} value={parkDraft.scope} onChange={(e) => setParkDraft({ ...parkDraft, scope: e.target.value as ParkItem['scope'] })}>
                  <option value="Nacional">Nacional</option>
                  <option value="Internacional">Internacional</option>
                </select>
                <select className={fieldCls} value={parkDraft.category} onChange={(e) => setParkDraft({ ...parkDraft, category: e.target.value as ParkItem['category'] })}>
                  <option value="Temático">Temático</option>
                  <option value="Aquático">Aquático</option>
                  <option value="Complexo">Complexo</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>Descrição *</label>
                <textarea required rows={3} className={fieldCls} value={parkDraft.description} onChange={(e) => setParkDraft({ ...parkDraft, description: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL de ingressos (opcional)</label>
                <input className={fieldCls} value={parkDraft.ticketUrl} onChange={(e) => setParkDraft({ ...parkDraft, ticketUrl: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={parkDraft.published} onChange={(e) => setParkDraft({ ...parkDraft, published: e.target.checked })} />
                Publicado
              </label>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar parque
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {parks.map((p: ParkItem) => (
                <div key={p.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#788993]">{p.scope} · {p.category}</p>
                    <p className="font-display text-xl text-[#092B40]">{p.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setParkEditingId(p.id); setParkDraft({ name: p.name, slug: p.slug, location: p.location, category: p.category, scope: p.scope, description: p.description, coverImage: p.coverImage || '', highlights: p.highlights || '', ticketUrl: p.ticketUrl || '', published: p.published }); }} className="p-2 text-[#124B68] hover:bg-[#DCE8ED]"><Edit3 size={15} /></button>
                    <button type="button" onClick={() => void runAction(() => deleteEntity('parks', p.id), 'Excluído.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CRUISES */}
        {tab === 'cruises' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveCruise(cruiseDraft, cruiseEditingId || undefined);
                  setCruiseEditingId(null);
                  setCruiseDraft({ company: '', shipName: '', route: '', duration: '', scope: 'Nacional', description: '', coverImage: '', videoUrl: '', experienceInfo: '', offersConditions: '', published: true });
                }, 'Cruzeiro salvo.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {cruiseEditingId ? 'Editar cruzeiro' : 'Novo cruzeiro / navio'}
              </h2>
              <input required placeholder="Companhia marítima *" className={fieldCls} value={cruiseDraft.company} onChange={(e) => setCruiseDraft({ ...cruiseDraft, company: e.target.value })} />
              <input required placeholder="Nome do navio *" className={fieldCls} value={cruiseDraft.shipName} onChange={(e) => setCruiseDraft({ ...cruiseDraft, shipName: e.target.value })} />
              <input required placeholder="Roteiro *" className={fieldCls} value={cruiseDraft.route} onChange={(e) => setCruiseDraft({ ...cruiseDraft, route: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Duração (ex.: 7 noites)" className={fieldCls} value={cruiseDraft.duration} onChange={(e) => setCruiseDraft({ ...cruiseDraft, duration: e.target.value })} />
                <select className={fieldCls} value={cruiseDraft.scope} onChange={(e) => setCruiseDraft({ ...cruiseDraft, scope: e.target.value as CruiseItem['scope'] })}>
                  <option value="Nacional">Nacional</option>
                  <option value="Internacional">Internacional</option>
                </select>
              </div>
              <textarea required rows={3} placeholder="Descrição *" className={fieldCls} value={cruiseDraft.description} onChange={(e) => setCruiseDraft({ ...cruiseDraft, description: e.target.value })} />
              <input placeholder="URL da imagem" className={fieldCls} value={cruiseDraft.coverImage} onChange={(e) => setCruiseDraft({ ...cruiseDraft, coverImage: e.target.value })} />
              <input placeholder="Ofertas e condições reais (opcional)" className={fieldCls} value={cruiseDraft.offersConditions} onChange={(e) => setCruiseDraft({ ...cruiseDraft, offersConditions: e.target.value })} />
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={cruiseDraft.published} onChange={(e) => setCruiseDraft({ ...cruiseDraft, published: e.target.checked })} />
                Publicado
              </label>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar cruzeiro
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {cruises.length === 0 && <p className="text-sm text-[#788993]">Nenhum cruzeiro cadastrado.</p>}
              {cruises.map((c: CruiseItem) => (
                <div key={c.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#788993]">{c.company} · {c.scope}</p>
                    <p className="font-display text-xl text-[#092B40]">{c.shipName} — {c.route}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setCruiseEditingId(c.id); setCruiseDraft({ company: c.company, shipName: c.shipName, route: c.route, duration: c.duration || '', scope: c.scope, description: c.description, coverImage: c.coverImage || '', videoUrl: c.videoUrl || '', experienceInfo: c.experienceInfo || '', offersConditions: c.offersConditions || '', published: c.published }); }} className="p-2 text-[#124B68] hover:bg-[#DCE8ED]"><Edit3 size={15} /></button>
                    <button type="button" onClick={() => void runAction(() => deleteEntity('cruises', c.id), 'Excluído.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: EXCURSIONS */}
        {tab === 'excursions' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveExcursion(excDraft, excEditingId || undefined);
                  setExcEditingId(null);
                  setExcDraft({ title: '', destination: '', date: '', time: '', boardingLocation: '', priceText: '', agePolicy: '', transportInfo: '', availability: 'Disponível', description: '', coverImage: '', published: true });
                }, 'Excursão salva no calendário.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {excEditingId ? 'Editar saída' : 'Nova saída de excursão'}
              </h2>
              <input required placeholder="Título da excursão *" className={fieldCls} value={excDraft.title} onChange={(e) => setExcDraft({ ...excDraft, title: e.target.value })} />
              <input required placeholder="Destino *" className={fieldCls} value={excDraft.destination} onChange={(e) => setExcDraft({ ...excDraft, destination: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Data *</label>
                  <input required type="date" className={fieldCls} value={excDraft.date} onChange={(e) => setExcDraft({ ...excDraft, date: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Horário</label>
                  <input placeholder="Ex.: 06:30" className={fieldCls} value={excDraft.time} onChange={(e) => setExcDraft({ ...excDraft, time: e.target.value })} />
                </div>
              </div>
              <input placeholder="Local de embarque" className={fieldCls} value={excDraft.boardingLocation} onChange={(e) => setExcDraft({ ...excDraft, boardingLocation: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Valor por pessoa</label>
                  <input placeholder="Ex.: 210 ou R$ 210,00" className={fieldCls} value={excDraft.priceText} onChange={(e) => setExcDraft({ ...excDraft, priceText: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Disponibilidade</label>
                  <select className={fieldCls} value={excDraft.availability} onChange={(e) => setExcDraft({ ...excDraft, availability: e.target.value as ExcursionAvailability })}>
                    <option value="Disponível">Disponível</option>
                    <option value="Últimas vagas">Últimas vagas</option>
                    <option value="Lista de espera">Lista de espera</option>
                    <option value="Esgotado">Esgotado</option>
                  </select>
                </div>
              </div>
              <input placeholder="Política de idade" className={fieldCls} value={excDraft.agePolicy} onChange={(e) => setExcDraft({ ...excDraft, agePolicy: e.target.value })} />
              <input placeholder="Informações de transporte" className={fieldCls} value={excDraft.transportInfo} onChange={(e) => setExcDraft({ ...excDraft, transportInfo: e.target.value })} />
              <textarea rows={2} placeholder="Descrição da saída" className={fieldCls} value={excDraft.description} onChange={(e) => setExcDraft({ ...excDraft, description: e.target.value })} />
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={excDraft.published} onChange={(e) => setExcDraft({ ...excDraft, published: e.target.checked })} />
                Publicada no calendário
              </label>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar excursão
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {excursions.length === 0 && <p className="text-sm text-[#788993]">Nenhuma saída cadastrada no calendário.</p>}
              {excursions.map((item: ExcursionItem) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#788993] tabular-nums">{formatDateBR(item.date)} · {item.destination} · {item.availability}</p>
                    <p className="font-display text-xl text-[#092B40]">{item.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setExcEditingId(item.id); setExcDraft({ title: item.title, destination: item.destination, date: item.date, time: item.time || '', boardingLocation: item.boardingLocation || '', priceText: item.priceText || '', agePolicy: item.agePolicy || '', transportInfo: item.transportInfo || '', availability: item.availability, description: item.description || '', coverImage: item.coverImage || '', published: item.published }); }} className="p-2 text-[#124B68] hover:bg-[#DCE8ED]"><Edit3 size={15} /></button>
                    <button type="button" onClick={() => void runAction(() => deleteEntity('excursions', item.id), 'Saída excluída.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: REVIEWS */}
        {tab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4 rounded-2xl"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveReview(revDraft, revEditingId || undefined);
                  setRevEditingId(null);
                  setRevDraft({
                    authorName: '',
                    city: '',
                    tripLabel: '',
                    tripDate: '',
                    rating: 5,
                    comment: '',
                    isExample: false,
                    published: true,
                  });
                }, 'Depoimento salvo.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">
                {revEditingId ? 'Editar depoimento' : 'Novo depoimento'}
              </h2>
              <div>
                <label className={labelCls}>Nome do viajante *</label>
                <input required className={fieldCls} value={revDraft.authorName} onChange={(e) => setRevDraft({ ...revDraft, authorName: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Cidade / UF</label>
                  <input className={fieldCls} value={revDraft.city} onChange={(e) => setRevDraft({ ...revDraft, city: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Nota (1 a 5)</label>
                  <select className={fieldCls} value={revDraft.rating} onChange={(e) => setRevDraft({ ...revDraft, rating: Number(e.target.value) })}>
                    <option value={5}>5 estrelas</option>
                    <option value={4}>4 estrelas</option>
                    <option value={3}>3 estrelas</option>
                    <option value={2}>2 estrelas</option>
                    <option value={1}>1 estrela</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Roteiro / Destino *</label>
                  <input required className={fieldCls} value={revDraft.tripLabel} onChange={(e) => setRevDraft({ ...revDraft, tripLabel: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Mês / Período</label>
                  <input className={fieldCls} value={revDraft.tripDate} onChange={(e) => setRevDraft({ ...revDraft, tripDate: e.target.value })} />
                </div>
              </div>
              <div>
                <label className={labelCls}>Relato (mín. 15 caracteres) *</label>
                <textarea required minLength={15} rows={4} className={fieldCls} value={revDraft.comment} onChange={(e) => setRevDraft({ ...revDraft, comment: e.target.value })} />
              </div>
              <div className="flex flex-wrap gap-5 text-xs">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={revDraft.published} onChange={(e) => setRevDraft({ ...revDraft, published: e.target.checked })} />
                  Publicado no site
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={revDraft.isExample} onChange={(e) => setRevDraft({ ...revDraft, isExample: e.target.checked })} />
                  Marcar como exemplo ilustrativo
                </label>
              </div>
              <button disabled={busy} type="submit" className="w-full py-3 rounded-full bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68]">
                {revEditingId ? 'Atualizar depoimento' : 'Salvar depoimento'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 rounded-2xl divide-y divide-[#092B40]/10">
              {reviews.length === 0 && (
                <p className="text-sm text-[#788993]">Nenhum depoimento cadastrado.</p>
              )}
              {reviews.map((rev: ReviewItem) => (
                <div key={rev.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#788993]">
                      {rev.tripLabel}
                      {rev.tripDate ? ` · ${rev.tripDate}` : ''} · {rev.rating}/5 ·{' '}
                      <span className={rev.published ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>
                        {rev.published ? 'Publicado' : 'Aguardando aprovação'}
                      </span>
                      {rev.isExample ? ' · Exemplo' : ''}
                    </p>
                    <p className="font-display text-lg text-[#092B40]">
                      {rev.authorName}
                      {rev.city ? ` (${rev.city})` : ''}
                    </p>
                    <p className="text-xs text-[#17232B]/80 leading-relaxed">{rev.comment}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        void runAction(
                          async () => {
                            await saveReview(
                              {
                                authorName: rev.authorName,
                                city: rev.city || '',
                                tripLabel: rev.tripLabel,
                                tripDate: rev.tripDate || '',
                                rating: rev.rating,
                                comment: rev.comment,
                                isExample: Boolean(rev.isExample),
                                published: !rev.published,
                              },
                              rev.id,
                            );
                          },
                          rev.published ? 'Depoimento ocultado.' : 'Depoimento aprovado e publicado.',
                        )
                      }
                      className="px-3 py-1.5 rounded-full border border-[#092B40]/15 text-[11px] font-medium text-[#092B40] hover:bg-[#DCE8ED]"
                    >
                      {rev.published ? 'Ocultar' : 'Aprovar'}
                    </button>
                    <button
                      type="button"
                      aria-label={`Editar depoimento de ${rev.authorName}`}
                      onClick={() => {
                        setRevEditingId(rev.id);
                        setRevDraft({
                          authorName: rev.authorName,
                          city: rev.city || '',
                          tripLabel: rev.tripLabel,
                          tripDate: rev.tripDate || '',
                          rating: rev.rating,
                          comment: rev.comment,
                          isExample: Boolean(rev.isExample),
                          published: rev.published,
                        });
                      }}
                      className="p-2 rounded-full text-[#124B68] hover:bg-[#DCE8ED]"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Excluir depoimento de ${rev.authorName}`}
                      onClick={() =>
                        void runAction(() => deleteEntity('reviews', rev.id), 'Depoimento excluído.')
                      }
                      className="p-2 rounded-full text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: INSTAGRAM */}
        {tab === 'instagram' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveInstagramPost(igDraft, igEditingId || undefined);
                  setIgEditingId(null);
                  setIgDraft({ caption: '', imageUrl: '', postUrl: '', mediaType: 'image', published: true });
                }, 'Publicação do Instagram salva.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">Publicação real @odysseytur.viagens</h2>
              <input required placeholder="URL da publicação no Instagram *" className={fieldCls} value={igDraft.postUrl} onChange={(e) => setIgDraft({ ...igDraft, postUrl: e.target.value })} />
              <input placeholder="URL da imagem de prévia" className={fieldCls} value={igDraft.imageUrl} onChange={(e) => setIgDraft({ ...igDraft, imageUrl: e.target.value })} />
              <input placeholder="Legenda curta" className={fieldCls} value={igDraft.caption} onChange={(e) => setIgDraft({ ...igDraft, caption: e.target.value })} />
              <select className={fieldCls} value={igDraft.mediaType} onChange={(e) => setIgDraft({ ...igDraft, mediaType: e.target.value as InstagramPostItem['mediaType'] })}>
                <option value="image">Foto</option>
                <option value="video">Vídeo / Reels</option>
              </select>
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar publicação
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {instagramPosts.length === 0 && <p className="text-sm text-[#788993]">Nenhuma publicação real cadastrada.</p>}
              {instagramPosts.map((post) => (
                <div key={post.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="truncate">
                    <p className="text-xs text-[#788993]">{post.mediaType}</p>
                    <p className="text-sm text-[#092B40] truncate">{post.caption || post.postUrl}</p>
                  </div>
                  <button type="button" onClick={() => void runAction(() => deleteEntity('instagramPosts', post.id), 'Excluído.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PDFS / RESOURCES */}
        {tab === 'resources' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void runAction(async () => {
                  await saveResource(resDraft, resEditingId || undefined);
                  setResEditingId(null);
                  setResDraft({ title: '', description: '', fileUrl: '', category: '', published: true });
                }, 'Material salvo.');
              }}
            >
              <h2 className="font-display text-2xl text-[#092B40]">PDF / Material</h2>
              <input required placeholder="Título *" className={fieldCls} value={resDraft.title} onChange={(e) => setResDraft({ ...resDraft, title: e.target.value })} />
              <input required placeholder="URL pública do PDF *" className={fieldCls} value={resDraft.fileUrl} onChange={(e) => setResDraft({ ...resDraft, fileUrl: e.target.value })} />
              <input placeholder="Descrição breve" className={fieldCls} value={resDraft.description} onChange={(e) => setResDraft({ ...resDraft, description: e.target.value })} />
              <button disabled={busy} type="submit" className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold">
                Salvar material
              </button>
            </form>
            <div className="lg:col-span-7 bg-white border border-[#092B40]/10 p-6 divide-y divide-[#092B40]/10">
              {resources.length === 0 && <p className="text-sm text-[#788993]">Nenhum PDF cadastrado.</p>}
              {resources.map((r: ResourceItem) => (
                <div key={r.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-[#092B40]">{r.title}</p>
                    <p className="text-xs text-[#788993] truncate max-w-md">{r.fileUrl}</p>
                  </div>
                  <button type="button" onClick={() => void runAction(() => deleteEntity('resources', r.id), 'Excluído.')} className="p-2 text-red-700 hover:bg-red-50"><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: ADMINS */}
        {tab === 'admins' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              className="lg:col-span-5 bg-white border border-[#092B40]/10 p-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                void (async () => {
                  setBusy(true);
                  setErrorMsg('');
                  try {
                    await addAdminMember(adminDraft);
                    const updated = await fetchAdminMembers();
                    setAdminMembers(updated);
                    setAdminDraft({ uid: '', email: '', displayName: '' });
                    notify('Administrador autorizado no Firebase.');
                  } catch (err) {
                    setFeedback('');
                    setErrorMsg(
                      err instanceof Error
                        ? err.message === 'already-exists'
                          ? 'Este UID já está cadastrado como administrador.'
                          : err.message.startsWith('UID ') || err.message.startsWith('Informe ') || err.message.startsWith('O nome ')
                            ? err.message
                            : 'Não foi possível autorizar o administrador. Verifique as permissões no Firebase.'
                        : 'Não foi possível autorizar o administrador.',
                    );
                  } finally {
                    setBusy(false);
                  }
                })();
              }}
            >
              <div className="flex items-center gap-2 text-[#092B40]">
                <Users size={18} className="text-[#B99A69]" />
                <h2 className="font-display text-2xl">Autorizar administrador</h2>
              </div>
              <p className="text-xs text-[#788993] leading-relaxed">
                Adicione o UID do Firebase Authentication de outra conta Google verificada para liberar acesso ao painel.
              </p>
              <div>
                <label htmlFor="admin-uid" className={labelCls}>UID do Firebase Authentication *</label>
                <input
                  id="admin-uid"
                  required
                  placeholder="Ex.: aB3dEf..."
                  className={fieldCls}
                  value={adminDraft.uid}
                  onChange={(e) => setAdminDraft({ ...adminDraft, uid: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="admin-email" className={labelCls}>E-mail da conta *</label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  placeholder="nome@exemplo.com"
                  className={fieldCls}
                  value={adminDraft.email}
                  onChange={(e) => setAdminDraft({ ...adminDraft, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="admin-name" className={labelCls}>Nome (opcional)</label>
                <input
                  id="admin-name"
                  placeholder="Nome do colaborador"
                  className={fieldCls}
                  value={adminDraft.displayName}
                  onChange={(e) => setAdminDraft({ ...adminDraft, displayName: e.target.value })}
                />
              </div>
              <button
                disabled={busy}
                type="submit"
                className="w-full py-3 bg-[#092B40] text-white text-xs font-semibold hover:bg-[#124B68] disabled:opacity-60"
              >
                Autorizar acesso
              </button>
            </form>

            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-[#092B40]/10 p-6 space-y-3">
                <h2 className="font-display text-2xl text-[#092B40]">
                  Contas principais (Firebase Rules)
                </h2>
                <p className="text-xs text-[#788993]">
                  Estes e-mails verificados possuem acesso permanente definido diretamente nas regras do Firestore.
                </p>
                <ul className="divide-y divide-[#092B40]/10 text-sm">
                  {ADMIN_BOOTSTRAP_EMAILS.map((email) => (
                    <li key={email} className="py-2.5 flex items-center justify-between gap-2">
                      <span className="text-[#092B40] break-all">{email}</span>
                      <span className="text-[11px] font-medium text-[#B99A69] shrink-0">Principal</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#092B40]/10 p-6 space-y-3">
                <h2 className="font-display text-2xl text-[#092B40]">
                  Administradores adicionados ({adminMembers.length})
                </h2>
                {adminMembers.length === 0 ? (
                  <p className="text-sm text-[#788993]">
                    Nenhum administrador adicional cadastrado na coleção /admins.
                  </p>
                ) : (
                  <div className="divide-y divide-[#092B40]/10">
                    {adminMembers.map((member) => (
                      <div key={member.uid} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#092B40] truncate">
                            {member.displayName || member.email}
                          </p>
                          <p className="text-xs text-[#788993] truncate">{member.email}</p>
                          <p className="text-[11px] text-[#788993]/80 font-mono truncate">
                            UID: {member.uid}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remover administrador ${member.email}`}
                          onClick={() =>
                            void (async () => {
                              setBusy(true);
                              setErrorMsg('');
                              try {
                                await deleteAdminMember(member.uid);
                                setAdminMembers((prev) => prev.filter((m) => m.uid !== member.uid));
                                notify('Acesso removido.');
                              } catch (err) {
                                fail(err);
                              } finally {
                                setBusy(false);
                              }
                            })()
                          }
                          className="p-2 text-red-700 hover:bg-red-50 shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: SITE SETTINGS */}
        {tab === 'settings' && (
          <form
            className="bg-white border border-[#092B40]/10 p-8 space-y-8"
            onSubmit={(e) => {
              e.preventDefault();
              void runAction(() => saveSiteSettings(settingsDraft), 'Configurações do site salvas.');
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelCls}>WhatsApp oficial (com DDD)</label>
                <input className={fieldCls} placeholder="Ex.: 5511999999999" value={settingsDraft.whatsappNumber || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Link do Grupo VIP</label>
                <input className={fieldCls} placeholder="https://..." value={settingsDraft.vipGroupUrl || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, vipGroupUrl: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Instagram (@)</label>
                <input className={fieldCls} value={settingsDraft.instagramHandle || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, instagramHandle: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL do perfil no Instagram</label>
                <input className={fieldCls} value={settingsDraft.instagramUrl || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, instagramUrl: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>E-mail de contato</label>
                <input className={fieldCls} value={settingsDraft.contactEmail || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, contactEmail: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL do logotipo original</label>
                <input className={fieldCls} placeholder="Deixe vazio para exibir o nome tipográfico" value={settingsDraft.logoUrl || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, logoUrl: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Título do Hero</label>
                <input className={fieldCls} value={settingsDraft.heroTitle || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, heroTitle: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Subtítulo do Hero</label>
                <textarea rows={2} className={fieldCls} value={settingsDraft.heroSubtitle || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, heroSubtitle: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL imagem do Hero</label>
                <input className={fieldCls} value={settingsDraft.heroImageUrl || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, heroImageUrl: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>URL vídeo MP4 do Hero (opcional)</label>
                <input className={fieldCls} value={settingsDraft.heroVideoUrl || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, heroVideoUrl: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Texto institucional (Sobre)</label>
                <textarea rows={3} className={fieldCls} value={settingsDraft.aboutText || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, aboutText: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>CNPJ da empresa</label>
                <input
                  className={fieldCls}
                  placeholder="70.922.137/0001-89"
                  value={settingsDraft.cnpj || ''}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, cnpj: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Número do Cadastur (Ministério do Turismo)</label>
                <input
                  className={fieldCls}
                  placeholder="Ex.: 00.000000.00.0000-0"
                  value={settingsDraft.cadasturNumber || ''}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, cadasturNumber: e.target.value })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Link de verificação ou certificado Cadastur (opcional)</label>
                <input
                  className={fieldCls}
                  placeholder="https://cadastur.turismo.gov.br/..."
                  value={settingsDraft.cadasturUrl || ''}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, cadasturUrl: e.target.value })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Informações legais adicionais no rodapé (endereço, razão social)</label>
                <input className={fieldCls} value={settingsDraft.legalInfo || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, legalInfo: e.target.value })} />
              </div>
            </div>

            <div className="pt-6 border-t border-[#092B40]/12 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl text-[#092B40]">
                  Site de Compras / Loja Online (estilo CVC)
                </h3>
                <p className="text-xs text-[#788993]">
                  Cole abaixo o endereço principal do seu site de compras (em &ldquo;Site principal de compras / Pacotes&rdquo;) para ativar todos os botões &ldquo;Acessar site de compras&rdquo; e &ldquo;Comprar este destino&rdquo;.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {ONLINE_STORE_CATEGORIES.map((cat) => (
                  <div key={cat.key}>
                    <label className={labelCls}>{cat.label}</label>
                    <input
                      className={fieldCls}
                      placeholder="https://..."
                      value={settingsDraft[cat.key] || ''}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, [cat.key]: e.target.value })
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              disabled={busy}
              type="submit"
              className="px-8 py-4 bg-[#092B40] text-white text-sm font-semibold hover:bg-[#124B68] disabled:opacity-60"
            >
              Salvar todas as configurações
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
