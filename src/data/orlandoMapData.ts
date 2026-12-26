import { PARK_MEDIA } from './parksExperienceData';

export type OrlandoVibe =
  | 'montanhas-russas'
  | 'shows'
  | 'familia'
  | 'cinema'
  | 'agua-relax'
  | 'compras';

export interface OrlandoVibeOption {
  id: OrlandoVibe;
  label: string;
  shortLabel: string;
  description: string;
}

export const ORLANDO_VIBES: OrlandoVibeOption[] = [
  {
    id: 'montanhas-russas',
    label: 'Montanhas-russas',
    shortLabel: 'Radicais',
    description: 'Quedas, lançamentos e adrenalina máxima',
  },
  {
    id: 'shows',
    label: 'Shows e magia',
    shortLabel: 'Shows',
    description: 'Fogos, paradas, música e espetáculos ao vivo',
  },
  {
    id: 'familia',
    label: 'Família e crianças',
    shortLabel: 'Família',
    description: 'Atrações leves, personagens e ritmo tranquilo',
  },
  {
    id: 'cinema',
    label: 'Cinema e imersão',
    shortLabel: 'Imersão',
    description: 'Mundos de filmes, simuladores e cenários épicos',
  },
  {
    id: 'agua-relax',
    label: 'Água e relax',
    shortLabel: 'Água',
    description: 'Toboáguas, rios lentos e contato com animais',
  },
  {
    id: 'compras',
    label: 'Compras e gastronomia',
    shortLabel: 'Compras',
    description: 'Outlets, restaurantes temáticos e passeios noturnos',
  },
];

export type OrlandoZoneId =
  | 'disney-world'
  | 'universal-resort'
  | 'seaworld'
  | 'discovery-cove'
  | 'legoland'
  | 'disney-springs'
  | 'icon-park'
  | 'outlets'
  | 'mco-airport';

export interface OrlandoZone {
  id: OrlandoZoneId;
  name: string;
  shortName: string;
  region: 'Lake Buena Vista' | 'Corredor Universal' | 'Eixo International Drive' | 'Winter Haven (Sul)' | 'Aeroporto';
  x: number; // SVG viewBox 0..1000
  y: number; // SVG viewBox 0..640
  haloRx: number;
  haloRy: number;
  color: string; // signature glow hex matching reference map palette
  labelAlign?: 'left' | 'right' | 'top' | 'bottom';
  summary: string;
  idealTime: string;
  driveFromMco: string;
  driveFromDisney: string;
  driveFromIDrive: string;
  ticketNote: string;
  profile: string;
  image: string;
  vibes: OrlandoVibe[];
  highlights: string[];
  insiderTip: string;
  defaultParkMapId?: ParkMapId;
  itineraryOrder: number; // geographic corridor grouping
}

export type OrlandoOriginId = 'mco' | 'disney' | 'idrive' | 'kissimmee';

export interface OrlandoOriginHub {
  id: OrlandoOriginId;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
}

export const ORLANDO_ORIGIN_HUBS: OrlandoOriginHub[] = [
  { id: 'disney', label: 'Hotéis Disney / Lake Buena Vista', shortLabel: 'Disney / LBV', x: 300, y: 318 },
  { id: 'idrive', label: 'International Drive', shortLabel: 'I-Drive', x: 678, y: 262 },
  { id: 'kissimmee', label: 'Kissimmee / US-192', shortLabel: 'Kissimmee', x: 360, y: 525 },
  { id: 'mco', label: 'Aeroporto MCO', shortLabel: 'MCO', x: 874, y: 492 },
];

export const ORLANDO_DRIVE_MATRIX: Record<
  OrlandoOriginId,
  Record<OrlandoZoneId, { time: string; km: string; via: string }>
> = {
  disney: {
    'disney-world': { time: '5–15 min', km: '6 km', via: 'World Drive' },
    'disney-springs': { time: '8–12 min', km: '5 km', via: 'Buena Vista Dr' },
    seaworld: { time: '16 min', km: '14 km', via: 'I-4 Leste' },
    'discovery-cove': { time: '18 min', km: '15 km', via: 'I-4 Leste / Central Pkwy' },
    'universal-resort': { time: '22 min', km: '21 km', via: 'I-4 Leste' },
    'icon-park': { time: '20 min', km: '18 km', via: 'I-4 Leste / Sand Lake Rd' },
    outlets: { time: '15 min', km: '12 km', via: 'Vineland Ave (SR-535)' },
    legoland: { time: '45 min', km: '58 km', via: 'I-4 Oeste / US-27' },
    'mco-airport': { time: '30 min', km: '33 km', via: 'SR-417 Norte' },
  },
  idrive: {
    'disney-world': { time: '20 min', km: '20 km', via: 'I-4 Oeste' },
    'disney-springs': { time: '16 min', km: '14 km', via: 'I-4 Oeste' },
    seaworld: { time: '8 min', km: '5 km', via: 'International Dr' },
    'discovery-cove': { time: '9 min', km: '6 km', via: 'International Dr' },
    'universal-resort': { time: '10 min', km: '6 km', via: 'Universal Blvd' },
    'icon-park': { time: '3 min', km: '1 km', via: 'International Dr' },
    outlets: { time: '8 min', km: '4 km', via: 'International Dr' },
    legoland: { time: '55 min', km: '69 km', via: 'I-4 Oeste' },
    'mco-airport': { time: '20 min', km: '22 km', via: 'SR-528 Leste' },
  },
  kissimmee: {
    'disney-world': { time: '15 min', km: '11 km', via: 'US-192 / World Dr' },
    'disney-springs': { time: '18 min', km: '14 km', via: 'SR-535 / I-4' },
    seaworld: { time: '22 min', km: '20 km', via: 'I-4 Leste' },
    'discovery-cove': { time: '23 min', km: '21 km', via: 'I-4 Leste' },
    'universal-resort': { time: '28 min', km: '28 km', via: 'I-4 Leste' },
    'icon-park': { time: '26 min', km: '24 km', via: 'I-4 Leste' },
    outlets: { time: '20 min', km: '17 km', via: 'SR-535 (Vineland)' },
    legoland: { time: '42 min', km: '52 km', via: 'US-27 Sul' },
    'mco-airport': { time: '32 min', km: '34 km', via: 'SR-417 Norte' },
  },
  mco: {
    'disney-world': { time: '30 min', km: '33 km', via: 'SR-417 Sul' },
    'disney-springs': { time: '28 min', km: '29 km', via: 'SR-417 Sul' },
    seaworld: { time: '20 min', km: '21 km', via: 'SR-528 Oeste' },
    'discovery-cove': { time: '21 min', km: '22 km', via: 'SR-528 Oeste' },
    'universal-resort': { time: '22 min', km: '25 km', via: 'SR-528 Oeste / I-4' },
    'icon-park': { time: '20 min', km: '21 km', via: 'SR-528 Oeste' },
    outlets: { time: '22 min', km: '24 km', via: 'SR-528 / I-Drive' },
    legoland: { time: '55 min', km: '74 km', via: 'SR-417 / I-4 Oeste' },
    'mco-airport': { time: '0 min', km: '0 km', via: 'Terminal MCO' },
  },
};

export const ORLANDO_ZONES: OrlandoZone[] = [
  {
    id: 'disney-world',
    name: 'Walt Disney World',
    shortName: 'Disney World',
    region: 'Lake Buena Vista',
    x: 265,
    y: 235,
    haloRx: 112,
    haloRy: 68,
    color: '#A855F7',
    labelAlign: 'bottom',
    summary:
      'Quatro parques temáticos gigantes e dois aquáticos conectados por ônibus, monotrilho e teleférico próprio.',
    idealTime: '4 a 5 dias',
    driveFromMco: '~30 min',
    driveFromDisney: 'Base local',
    driveFromIDrive: '~20 min',
    ticketNote: '1 parque por dia ou Park Hopper',
    profile: 'Primeira viagem, famílias e fãs de magia',
    image: PARK_MEDIA.heroFireworks,
    vibes: ['shows', 'familia', 'cinema', 'montanhas-russas'],
    highlights: [
      'Magic Kingdom (castelo e fogos)',
      'EPCOT (11 países e tecnologia)',
      'Hollywood Studios (cinema e sagas)',
      'Animal Kingdom (safári e Pandora)',
    ],
    insiderTip:
      'Hospede-se na região de Lake Buena Vista ou Kissimmee nos dias de Disney para evitar o trânsito da I-4 logo cedo.',
    defaultParkMapId: 'magic-kingdom',
    itineraryOrder: 1,
  },
  {
    id: 'disney-springs',
    name: 'Disney Springs',
    shortName: 'Disney Springs',
    region: 'Lake Buena Vista',
    x: 345,
    y: 418,
    haloRx: 78,
    haloRy: 44,
    color: '#22C55E',
    labelAlign: 'bottom',
    summary:
      'Complexo à beira do lago com gastronomia assinada, lojas exclusivas Disney, música ao vivo e entrada gratuita.',
    idealTime: '1 fim de tarde / noite',
    driveFromMco: '~28 min',
    driveFromDisney: '~10 min',
    driveFromIDrive: '~18 min',
    ticketNote: 'Entrada gratuita',
    profile: 'Casais, famílias e dias de descanso',
    image: PARK_MEDIA.brazilMagic,
    vibes: ['compras', 'shows', 'familia'],
    highlights: [
      'World of Disney (maior loja do mundo)',
      'Restaurantes premiados e bares à beira d’água',
      'Shows ao vivo e balão panorâmico',
    ],
    insiderTip:
      'Perfeito para o dia de chegada ou logo após o Animal Kingdom, que fecha mais cedo — estacionamento gratuito e zero fila de ingresso.',
    defaultParkMapId: 'disney-springs',
    itineraryOrder: 2,
  },
  {
    id: 'seaworld',
    name: 'SeaWorld Orlando',
    shortName: 'SeaWorld',
    region: 'Eixo International Drive',
    x: 472,
    y: 315,
    haloRx: 72,
    haloRy: 44,
    color: '#38BDF8',
    labelAlign: 'top',
    summary:
      'O melhor equilíbrio de Orlando entre montanhas-russas de calibre mundial, shows marinhos e áreas infantis.',
    idealTime: '1 dia inteiro',
    driveFromMco: '~20 min',
    driveFromDisney: '~18 min',
    driveFromIDrive: '~8 min',
    ticketNote: 'Combos vantajosos com Busch Gardens',
    profile: 'Fãs de montanhas-russas e famílias',
    image: PARK_MEDIA.seaworldCoaster,
    vibes: ['montanhas-russas', 'shows', 'familia', 'agua-relax'],
    highlights: [
      'Mako, Manta e Pipeline (montanhas-russas)',
      'Apresentações educativas de orcas e golfinhos',
      'Sesame Street Land para crianças pequenas',
    ],
    insiderTip:
      'Ótima opção para encaixar em um dia de meio período combinado com compras nos Outlets ou jantar na International Drive.',
    defaultParkMapId: 'seaworld',
    itineraryOrder: 3,
  },
  {
    id: 'discovery-cove',
    name: 'Discovery Cove',
    shortName: 'Discovery Cove',
    region: 'Eixo International Drive',
    x: 565,
    y: 378,
    haloRx: 66,
    haloRy: 40,
    color: '#F59E0B',
    labelAlign: 'right',
    summary:
      'Resort all-inclusive com capacidade limitada por dia: nado com golfinhos, recife de corais, rio quente e descanso absoluto.',
    idealTime: '1 dia inteiro de pausa',
    driveFromMco: '~22 min',
    driveFromDisney: '~18 min',
    driveFromIDrive: '~8 min',
    ticketNote: 'All-inclusive (inclui SeaWorld em pacotes)',
    profile: 'Casais e famílias em busca de conforto',
    image: PARK_MEDIA.tropicalWater,
    vibes: ['agua-relax', 'familia'],
    highlights: [
      'Lagoa dos golfinhos e Grand Reef com snorkel',
      'Café da manhã, almoço e bebidas liberados',
      'Wind-Away River e praia artificial tranquila',
    ],
    insiderTip:
      'Coloque no meio da viagem (ex.: dia 4 ou 5) para descansar os pés entre as maratonas de parques temáticos.',
    defaultParkMapId: 'discovery-cove',
    itineraryOrder: 4,
  },
  {
    id: 'universal-resort',
    name: 'Universal Orlando',
    shortName: 'Universal',
    region: 'Corredor Universal',
    x: 615,
    y: 162,
    haloRx: 94,
    haloRy: 56,
    color: '#10B981',
    labelAlign: 'bottom',
    summary:
      'Universos de cinema imersivos, montanhas-russas intensas, parque aquático vulcânico e vida noturna no CityWalk.',
    idealTime: '2 a 3 dias',
    driveFromMco: '~22 min',
    driveFromDisney: '~22 min',
    driveFromIDrive: '~10 min',
    ticketNote: 'Park-to-Park essencial para cruzar os mundos',
    profile: 'Jovens, fãs de cinema e adrenalina',
    image: PARK_MEDIA.fantasyVillage,
    vibes: ['montanhas-russas', 'cinema', 'shows', 'agua-relax'],
    highlights: [
      'Universal Studios Florida e Islands of Adventure',
      'Volcano Bay (parque aquático temático)',
      'CityWalk (restaurantes e música à noite)',
    ],
    insiderTip:
      'As áreas da Universal ficam próximas entre si — caminhe entre Studios, Islands e CityWalk sem precisar mover o carro.',
    defaultParkMapId: 'islands-of-adventure',
    itineraryOrder: 5,
  },
  {
    id: 'icon-park',
    name: 'ICON Park',
    shortName: 'ICON Park',
    region: 'Eixo International Drive',
    x: 720,
    y: 280,
    haloRx: 62,
    haloRy: 38,
    color: '#EC4899',
    labelAlign: 'right',
    summary:
      'O coração luminoso da International Drive: roda-gigante The Wheel, aquário SEA LIFE, museu de cera e restaurantes.',
    idealTime: '1 fim de tarde / noite',
    driveFromMco: '~20 min',
    driveFromDisney: '~22 min',
    driveFromIDrive: 'Base local',
    ticketNote: 'Acesso livre + ingressos por atração',
    profile: 'Famílias, casais e passeios noturnos',
    image: PARK_MEDIA.epcotSphere,
    vibes: ['compras', 'shows', 'familia'],
    highlights: [
      'The Wheel (vista panorâmica no pôr do sol)',
      'SEA LIFE Aquarium e Madame Tussauds',
      'Polo gastronômico da International Drive',
    ],
    insiderTip:
      'Suba na roda-gigante 20 minutos antes do pôr do sol para ver Orlando iluminada de dia e acesa à noite na mesma volta.',
    defaultParkMapId: 'icon-park',
    itineraryOrder: 6,
  },
  {
    id: 'outlets',
    name: 'Orlando Premium Outlets',
    shortName: 'Premium Outlets',
    region: 'Eixo International Drive',
    x: 760,
    y: 382,
    haloRx: 62,
    haloRy: 36,
    color: '#EAB308',
    labelAlign: 'bottom',
    summary:
      'Os dois grandes polos de compras da cidade (Vineland e International Dr) com descontos diretos de grandes marcas.',
    idealTime: 'Meio dia a 1 dia',
    driveFromMco: '~22 min',
    driveFromDisney: '~15 min (Vineland)',
    driveFromIDrive: '~10 min (I-Drive)',
    ticketNote: 'Acesso gratuito',
    profile: 'Quem quer renovar o guarda-roupa e enxoval',
    image: PARK_MEDIA.hollywoodStudios,
    vibes: ['compras'],
    highlights: [
      'Outlet Vineland (mais perto da Disney)',
      'Outlet International Drive (mais perto da Universal)',
      'Marcas esportivas, tecnologia e infantil',
    ],
    insiderTip:
      'Combine o Outlet Vineland no fim da tarde de Disney e o Outlet International Drive no dia de Universal para evitar deslocamentos extras.',
    itineraryOrder: 7,
  },
  {
    id: 'legoland',
    name: 'LEGOLAND Florida',
    shortName: 'LEGOLAND',
    region: 'Winter Haven (Sul)',
    x: 170,
    y: 472,
    haloRx: 72,
    haloRy: 42,
    color: '#EF4444',
    labelAlign: 'right',
    summary:
      'Mais ao sul via I-4, um paraíso criativo feito especialmente para crianças de 2 a 12 anos, com parque aquático e hotéis temáticos.',
    idealTime: '1 dia inteiro',
    driveFromMco: '~55 min',
    driveFromDisney: '~45 min',
    driveFromIDrive: '~55 min',
    ticketNote: 'Fica fora do eixo central — planeje o trajeto',
    profile: 'Famílias com crianças de 2 a 12 anos',
    image: PARK_MEDIA.betoCarreroCastle,
    vibes: ['familia', 'agua-relax'],
    highlights: [
      'Mais de 50 atrações feitas para crianças',
      'Miniland USA com cidades em milhões de peças',
      'LEGOLAND Water Park ao lado do parque',
    ],
    insiderTip:
      'Por ficar a cerca de 45–55 min de carro ao sul, reserve um dia inteiro exclusivo e saia cedo pela I-4 para fugir do fluxo.',
    defaultParkMapId: 'legoland',
    itineraryOrder: 8,
  },
  {
    id: 'mco-airport',
    name: 'Aeroporto MCO',
    shortName: 'MCO Aeroporto',
    region: 'Aeroporto',
    x: 874,
    y: 492,
    haloRx: 58,
    haloRy: 34,
    color: '#60A5FA',
    labelAlign: 'left',
    summary:
      'Principal porta de entrada internacional da Flórida Central, conectado diretamente aos parques pela rodovia SR-528.',
    idealTime: 'Chegada e retorno',
    driveFromMco: 'Ponto zero',
    driveFromDisney: '~30 min via SR-417',
    driveFromIDrive: '~20 min via SR-528',
    ticketNote: 'Transfer, carro alugado ou apps',
    profile: 'Logística de chegada e partida',
    image: PARK_MEDIA.universalArch,
    vibes: ['compras'],
    highlights: [
      'Conexão rápida pela SR-528 (I-Drive / Universal)',
      'Acesso direto pela SR-417 (Disney / Lake Buena Vista)',
      'Retirada fácil de carro dentro do próprio terminal',
    ],
    insiderTip:
      'Se pousar no fim da tarde, jante no Disney Springs ou na International Drive — ambos ficam no caminho e não exigem ingresso.',
    itineraryOrder: 9,
  },
];

export interface ItineraryDay {
  dayLabel: string;
  corridor: string;
  title: string;
  zoneIds: OrlandoZoneId[];
  driveEstimate: string;
  focus: string;
  tip: string;
}

export function buildOrlandoItinerary(selectedVibes: OrlandoVibe[]): ItineraryDay[] {
  const has = (v: OrlandoVibe) => selectedVibes.length === 0 || selectedVibes.includes(v);

  const days: ItineraryDay[] = [];

  if (has('shows') || has('familia') || has('cinema')) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Corredor Lake Buena Vista',
      title: 'Magic Kingdom + Fogos no Castelo',
      zoneIds: ['disney-world'],
      driveEstimate: '10–20 min (base Disney)',
      focus: 'Atrações clássicas, parada e espetáculo noturno',
      tip: 'Chegue antes da abertura para as atrações mais concorridas e fique até os fogos.',
    });
  }

  if (has('cinema') || has('montanhas-russas') || has('shows')) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Corredor Lake Buena Vista',
      title: 'Hollywood Studios ou EPCOT',
      zoneIds: ['disney-world'],
      driveEstimate: '10–15 min (mesma região da Disney)',
      focus: 'Star Wars, Tower of Terror ou volta ao mundo no EPCOT',
      tip: 'Use o transporte interno da Disney (Skyliner ou barco) para evitar estacionar duas vezes.',
    });
  }

  if (has('familia') && !has('montanhas-russas')) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Corredor Lake Buena Vista',
      title: 'Animal Kingdom + Fim de tarde no Disney Springs',
      zoneIds: ['disney-world', 'disney-springs'],
      driveEstimate: '12 min entre Animal Kingdom e Springs',
      focus: 'Safári pela manhã, Pandora e jantar sem ingresso à noite',
      tip: 'Como o Animal Kingdom fecha mais cedo, combinar com Disney Springs otimiza o dia.',
    });
  }

  if (has('montanhas-russas') || has('cinema') || (selectedVibes.length === 0)) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Corredor Universal / I-Drive Norte',
      title: 'Universal Studios + Islands of Adventure',
      zoneIds: ['universal-resort'],
      driveEstimate: '20 min da Disney pela I-4',
      focus: 'Imersão cinematográfica e montanhas-russas intensas',
      tip: 'Com Park-to-Park você cruza entre os dois parques a pé ou de trem sem tirar o carro da garagem.',
    });
  }

  if (has('montanhas-russas') || has('agua-relax') || has('shows') || selectedVibes.length === 0) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Eixo Central SeaWorld',
      title: has('agua-relax') ? 'Discovery Cove (All-Inclusive)' : 'SeaWorld Orlando',
      zoneIds: has('agua-relax') ? ['discovery-cove'] : ['seaworld'],
      driveEstimate: '15–18 min via I-4 / I-Drive',
      focus: has('agua-relax')
        ? 'Dia de pausa real com golfinhos, snorkel e tudo incluso'
        : 'Mako, Pipeline, shows marinhos e menos fila',
      tip: 'Os parques ficam lado a lado no meio do caminho entre Disney e Universal — ótimo para quebrar a rotina.',
    });
  }

  if (has('familia') && (selectedVibes.includes('familia') || selectedVibes.length === 0)) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Sul via I-4 (Winter Haven)',
      title: 'LEGOLAND Florida (Opcional em família)',
      zoneIds: ['legoland'],
      driveEstimate: '45–55 min ao sul da Disney',
      focus: 'Ideal para crianças de 2 a 12 anos em ritmo leve',
      tip: 'Por ficar mais afastado, reserve um dia inteiro exclusivo e saia cedo.',
    });
  }

  if (has('compras') || selectedVibes.length === 0) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'International Drive & Outlets',
      title: 'Outlets + Pôr do sol no ICON Park',
      zoneIds: ['outlets', 'icon-park'],
      driveEstimate: '10 min entre Outlet I-Drive e ICON Park',
      focus: 'Compras inteligentes de manhã e roda-gigante + jantar à noite',
      tip: 'Agrupe compras e ICON Park no mesmo dia para cruzar a I-4 uma única vez.',
    });
  }

  if (has('agua-relax') && !days.some((d) => d.zoneIds.includes('disney-springs'))) {
    days.push({
      dayLabel: `Dia ${days.length + 1}`,
      corridor: 'Lake Buena Vista',
      title: 'Noite tranquila no Disney Springs',
      zoneIds: ['disney-springs'],
      driveEstimate: '10–18 min dos hotéis centrais',
      focus: 'Gastronomia, passeio à beira do lago e compras leves',
      tip: 'Zero ingresso necessário e ideal para fechar a viagem com calma.',
    });
  }

  return days.slice(0, 6);
}

/* ============================================================================
 * PER-PARK INTERACTIVE ATTRACTION MAPS
 * ========================================================================== */

export type ParkMapId =
  | 'magic-kingdom'
  | 'epcot'
  | 'hollywood-studios'
  | 'animal-kingdom'
  | 'islands-of-adventure'
  | 'universal-studios'
  | 'seaworld'
  | 'discovery-cove'
  | 'legoland'
  | 'disney-springs'
  | 'icon-park';

export type AttractionCategory = 'radical' | 'familia' | 'show' | 'imersivo' | 'gastronomia';

export interface ParkMapLand {
  name: string;
  x: number;
  y: number;
  rx: number;
  ry: number;
  color: string;
  labelX: number;
  labelY: number;
}

export interface ParkAttractionPin {
  number: number;
  name: string;
  land: string;
  category: AttractionCategory;
  x: number; // 0..640 SVG
  y: number; // 0..420 SVG
  thrill: 1 | 2 | 3 | 4 | 5;
  mustDo: boolean;
  waitHint: string;
  tip: string;
}

export interface ParkAttractionMapData {
  id: ParkMapId;
  name: string;
  group: 'Disney' | 'Universal' | 'Outros em Orlando';
  accent: string;
  subtitle: string;
  image: string;
  hubLabel: string;
  hubX: number;
  hubY: number;
  entranceX: number;
  entranceY: number;
  hasLagoon?: boolean;
  lagoonRx?: number;
  lagoonRy?: number;
  lands: ParkMapLand[];
  attractions: ParkAttractionPin[];
}

export const ATTRACTION_CATEGORY_META: Record<
  AttractionCategory,
  { label: string; color: string }
> = {
  radical: { label: 'Radical', color: '#F97316' },
  imersivo: { label: 'Imersivo', color: '#A855F7' },
  show: { label: 'Show', color: '#EAB308' },
  familia: { label: 'Família', color: '#38BDF8' },
  gastronomia: { label: 'Gastronomia', color: '#22C55E' },
};

export const PARK_ATTRACTION_MAPS: ParkAttractionMapData[] = [
  {
    id: 'magic-kingdom',
    name: 'Magic Kingdom',
    group: 'Disney',
    accent: '#A855F7',
    subtitle: 'O parque clássico dividido em 6 terras ao redor do Castelo',
    image: PARK_MEDIA.heroFireworks,
    hubLabel: 'Castelo',
    hubX: 320,
    hubY: 222,
    entranceX: 320,
    entranceY: 388,
    lands: [
      { name: 'Adventureland', x: 165, y: 270, rx: 95, ry: 58, color: '#10B981', labelX: 132, labelY: 315 },
      { name: 'Frontierland', x: 120, y: 175, rx: 88, ry: 60, color: '#F97316', labelX: 98, labelY: 140 },
      { name: 'Liberty Square', x: 222, y: 175, rx: 64, ry: 48, color: '#60A5FA', labelX: 220, labelY: 205 },
      { name: 'Fantasyland', x: 320, y: 112, rx: 140, ry: 66, color: '#EC4899', labelX: 320, labelY: 66 },
      { name: 'Tomorrowland', x: 496, y: 220, rx: 114, ry: 78, color: '#38BDF8', labelX: 506, labelY: 292 },
      { name: 'Main Street', x: 320, y: 315, rx: 52, ry: 52, color: '#EAB308', labelX: 320, labelY: 358 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Seven Dwarfs Mine Train',
        land: 'Fantasyland',
        category: 'familia',
        x: 318,
        y: 120,
        thrill: 3,
        mustDo: true,
        waitHint: 'Fila longa o dia todo',
        tip: 'Vá logo na abertura (Rope Drop) ou no final da noite durante os fogos para filas bem menores.',
      },
      {
        number: 2,
        name: 'TRON Lightcycle / Run',
        land: 'Tomorrowland',
        category: 'radical',
        x: 526,
        y: 192,
        thrill: 5,
        mustDo: true,
        waitHint: 'Mais bonita à noite',
        tip: 'O visual iluminado de neon após o pôr do sol transforma completamente a experiência.',
      },
      {
        number: 3,
        name: 'Space Mountain',
        land: 'Tomorrowland',
        category: 'radical',
        x: 490,
        y: 235,
        thrill: 4,
        mustDo: true,
        waitHint: 'Moderada pela manhã',
        tip: 'Montanha-russa clássica no escuro total — excelente segunda parada depois da TRON.',
      },
      {
        number: 4,
        name: 'Haunted Mansion',
        land: 'Liberty Square',
        category: 'imersivo',
        x: 225,
        y: 162,
        thrill: 2,
        mustDo: true,
        waitHint: 'Fluxo constante',
        tip: 'Ótima opção para o meio da tarde no ar-condicionado quando o sol está mais forte.',
      },
      {
        number: 5,
        name: 'Tiana’s Bayou / Big Thunder',
        land: 'Frontierland',
        category: 'radical',
        x: 112,
        y: 185,
        thrill: 4,
        mustDo: true,
        waitHint: 'Leve capa se não quiser molhar',
        tip: 'Faça as duas atrações da Frontierland em sequência para economizar caminhada.',
      },
      {
        number: 6,
        name: 'Pirates of the Caribbean',
        land: 'Adventureland',
        category: 'imersivo',
        x: 158,
        y: 274,
        thrill: 2,
        mustDo: false,
        waitHint: 'Geralmente rápida',
        tip: 'Barco clássico com cenários incríveis e temperatura fresca — perfeito após o almoço.',
      },
      {
        number: 7,
        name: 'Fogos no Castelo (Happily Ever After)',
        land: 'Main Street',
        category: 'show',
        x: 320,
        y: 268,
        thrill: 1,
        mustDo: true,
        waitHint: 'Chegue 35–45 min antes',
        tip: 'Posicione-se na altura do meio da Main Street para enxergar tanto as projeções quanto os fogos altos.',
      },
    ],
  },
  {
    id: 'epcot',
    name: 'EPCOT',
    group: 'Disney',
    accent: '#38BDF8',
    subtitle: 'Inovação na frente e 11 pavilhões de países ao redor da lagoa',
    image: PARK_MEDIA.epcotSphere,
    hubLabel: 'Lagoa Central',
    hubX: 320,
    hubY: 165,
    entranceX: 320,
    entranceY: 388,
    hasLagoon: true,
    lagoonRx: 145,
    lagoonRy: 78,
    lands: [
      { name: 'World Discovery', x: 472, y: 310, rx: 98, ry: 55, color: '#38BDF8', labelX: 486, labelY: 358 },
      { name: 'World Nature', x: 170, y: 310, rx: 98, ry: 55, color: '#22C55E', labelX: 152, labelY: 358 },
      { name: 'World Celebration', x: 320, y: 318, rx: 72, ry: 48, color: '#A855F7', labelX: 320, labelY: 365 },
      { name: 'World Showcase (11 Países)', x: 320, y: 155, rx: 225, ry: 108, color: '#EAB308', labelX: 320, labelY: 54 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Guardians of the Galaxy: Cosmic Rewind',
        land: 'World Discovery',
        category: 'radical',
        x: 478,
        y: 298,
        thrill: 5,
        mustDo: true,
        waitHint: 'Top 1 de Orlando',
        tip: 'Montanha-russa giratória com trilha sonora surpresa — não saia do EPCOT sem ir.',
      },
      {
        number: 2,
        name: 'Test Track',
        land: 'World Discovery',
        category: 'radical',
        x: 525,
        y: 332,
        thrill: 4,
        mustDo: false,
        waitHint: 'Tem fila Single Rider',
        tip: 'Excelente escolha logo após Guardians para já completar todo o lado leste.',
      },
      {
        number: 3,
        name: 'Soarin’ Around the World',
        land: 'World Nature',
        category: 'imersivo',
        x: 162,
        y: 300,
        thrill: 2,
        mustDo: true,
        waitHint: 'Peça a fila B1 se puder',
        tip: 'Simulador de asa-delta pelos cartões-postais do planeta com cheiros reais e vento no rosto.',
      },
      {
        number: 4,
        name: 'Frozen Ever After',
        land: 'World Showcase',
        category: 'familia',
        x: 468,
        y: 192,
        thrill: 2,
        mustDo: true,
        waitHint: 'Noruega — cheia de manhã',
        tip: 'Vá cedo ou durante o jantar nos países para filas mais tranquilas.',
      },
      {
        number: 5,
        name: 'Remy’s Ratatouille Adventure',
        land: 'World Showcase',
        category: 'imersivo',
        x: 155,
        y: 145,
        thrill: 2,
        mustDo: true,
        waitHint: 'Pavilhão da França',
        tip: 'Aproveite para tomar um café ou experimentar uma crêpe no pavilhão francês logo na saída.',
      },
      {
        number: 6,
        name: 'Jantar no World Showcase',
        land: 'World Showcase',
        category: 'gastronomia',
        x: 320,
        y: 82,
        thrill: 1,
        mustDo: true,
        waitHint: 'Japão, Itália, México e França',
        tip: 'Deixe o passeio pelos 11 países para o fim da tarde, quando as luzes se acendem e o clima refresca.',
      },
      {
        number: 7,
        name: 'Show Noturno Luminous',
        land: 'Lagoa Central',
        category: 'show',
        x: 320,
        y: 168,
        thrill: 1,
        mustDo: true,
        waitHint: 'Visão 360° da lagoa',
        tip: 'Diferente do Magic Kingdom, dá para ver bem de quase qualquer pavilhão ao redor da água.',
      },
    ],
  },
  {
    id: 'hollywood-studios',
    name: 'Hollywood Studios',
    group: 'Disney',
    accent: '#F59E0B',
    subtitle: 'O parque favorito de quem ama cinema, ação e sagas famosas',
    image: PARK_MEDIA.hollywoodStudios,
    hubLabel: 'Teatro Chinês',
    hubX: 320,
    hubY: 245,
    entranceX: 320,
    entranceY: 390,
    lands: [
      { name: 'Galaxy’s Edge', x: 145, y: 155, rx: 108, ry: 72, color: '#38BDF8', labelX: 140, labelY: 88 },
      { name: 'Toy Story Land', x: 342, y: 112, rx: 105, ry: 55, color: '#EF4444', labelX: 345, labelY: 58 },
      { name: 'Sunset Blvd', x: 515, y: 270, rx: 95, ry: 68, color: '#F97316', labelX: 520, labelY: 342 },
      { name: 'Echo Lake', x: 205, y: 295, rx: 85, ry: 52, color: '#22C55E', labelX: 185, labelY: 348 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Star Wars: Rise of the Resistance',
        land: 'Galaxy’s Edge',
        category: 'imersivo',
        x: 115,
        y: 175,
        thrill: 4,
        mustDo: true,
        waitHint: 'Uma das mais imersivas do mundo',
        tip: 'Combine com a área Millennium Falcon sem sair do universo Star Wars.',
      },
      {
        number: 2,
        name: 'Slinky Dog Dash',
        land: 'Toy Story Land',
        category: 'familia',
        x: 345,
        y: 118,
        thrill: 3,
        mustDo: true,
        waitHint: 'Montanha-russa familiar mais disputada',
        tip: 'Excelente escolha para a primeira hora do dia ou à noite com as luzes coloridas.',
      },
      {
        number: 3,
        name: 'Tower of Terror',
        land: 'Sunset Blvd',
        category: 'radical',
        x: 505,
        y: 255,
        thrill: 5,
        mustDo: true,
        waitHint: 'Quedas aleatórias a cada viagem',
        tip: 'Mesmo quem tem receio de altura costuma se encantar com a cenografia impecável do hotel.',
      },
      {
        number: 4,
        name: 'Rock ‘n’ Roller Coaster',
        land: 'Sunset Blvd',
        category: 'radical',
        x: 545,
        y: 296,
        thrill: 5,
        mustDo: false,
        waitHint: 'Lançamento de alta velocidade',
        tip: 'Fica exatamente ao lado da Tower of Terror — aproveite as duas juntas.',
      },
      {
        number: 5,
        name: 'Mickey & Minnie’s Runaway Railway',
        land: 'Teatro Chinês',
        category: 'familia',
        x: 320,
        y: 245,
        thrill: 2,
        mustDo: true,
        waitHint: 'Dentro do prédio central',
        tip: 'Sem restrição de altura e divertida para crianças e adultos igualmente.',
      },
      {
        number: 6,
        name: 'Fantasmic! (Show Noturno)',
        land: 'Sunset Blvd',
        category: 'show',
        x: 545,
        y: 205,
        thrill: 1,
        mustDo: true,
        waitHint: 'Anfiteatro lota rápido',
        tip: 'Chegue 45 minutos antes do show — em dias com duas sessões, a segunda costuma ser bem mais tranquila.',
      },
    ],
  },
  {
    id: 'animal-kingdom',
    name: 'Animal Kingdom',
    group: 'Disney',
    accent: '#22C55E',
    subtitle: 'Natureza real, savana africana e o mundo luminoso de Pandora',
    image: PARK_MEDIA.adventureCoaster,
    hubLabel: 'Árvore da Vida',
    hubX: 320,
    hubY: 245,
    entranceX: 320,
    entranceY: 388,
    lands: [
      { name: 'Pandora', x: 145, y: 245, rx: 95, ry: 72, color: '#38BDF8', labelX: 112, labelY: 315 },
      { name: 'África', x: 205, y: 120, rx: 105, ry: 62, color: '#EAB308', labelX: 185, labelY: 62 },
      { name: 'Ásia', x: 455, y: 140, rx: 115, ry: 70, color: '#F97316', labelX: 485, labelY: 75 },
      { name: 'Discovery Island', x: 320, y: 245, rx: 72, ry: 55, color: '#22C55E', labelX: 320, labelY: 310 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Avatar Flight of Passage',
        land: 'Pandora',
        category: 'imersivo',
        x: 132,
        y: 235,
        thrill: 4,
        mustDo: true,
        waitHint: 'Simulador mais amado da Disney',
        tip: 'Chegue cedo e vá direto para Pandora — a fila costuma ser a maior do parque.',
      },
      {
        number: 2,
        name: 'Kilimanjaro Safaris',
        land: 'África',
        category: 'familia',
        x: 200,
        y: 112,
        thrill: 1,
        mustDo: true,
        waitHint: 'Animais mais ativos cedo',
        tip: 'Faça pela manhã ou logo após uma chuvinha passageira, quando leões e girafas ficam em pé.',
      },
      {
        number: 3,
        name: 'Expedition Everest',
        land: 'Ásia',
        category: 'radical',
        x: 482,
        y: 142,
        thrill: 5,
        mustDo: true,
        waitHint: 'Possui fila Single Rider',
        tip: 'A montanha-russa com trecho de ré mais icônica da Disney — vista incrível do alto.',
      },
      {
        number: 4,
        name: 'Festival of the Lion King',
        land: 'África',
        category: 'show',
        x: 170,
        y: 158,
        thrill: 1,
        mustDo: true,
        waitHint: 'Show estilo Broadway',
        tip: 'Teatro refrigerado perfeito para descansar entre meio-dia e 15h.',
      },
      {
        number: 5,
        name: 'Na’vi River Journey',
        land: 'Pandora',
        category: 'familia',
        x: 168,
        y: 274,
        thrill: 1,
        mustDo: false,
        waitHint: 'Passeio de barco bioluminescente',
        tip: 'Calmo e encantador para todas as idades, sem limite de altura.',
      },
      {
        number: 6,
        name: 'Almoço no Satu’li Canteen',
        land: 'Pandora',
        category: 'gastronomia',
        x: 112,
        y: 280,
        thrill: 1,
        mustDo: false,
        waitHint: 'Peça pelo Mobile Order',
        tip: 'Considerado um dos melhores restaurantes rápidos de toda a Disney.',
      },
    ],
  },
  {
    id: 'islands-of-adventure',
    name: 'Islands of Adventure',
    group: 'Universal',
    accent: '#10B981',
    subtitle: 'O parque mais intenso de Orlando: VelociCoaster, Hagrid’s e ilhas épicas',
    image: PARK_MEDIA.fantasyVillage,
    hubLabel: 'Lagoa Central',
    hubX: 320,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    hasLagoon: true,
    lagoonRx: 132,
    lagoonRy: 75,
    lands: [
      { name: 'Marvel Super Hero', x: 145, y: 275, rx: 95, ry: 55, color: '#EF4444', labelX: 120, labelY: 335 },
      { name: 'Jurassic Park', x: 195, y: 125, rx: 105, ry: 58, color: '#22C55E', labelX: 175, labelY: 66 },
      { name: 'Wizarding World', x: 420, y: 125, rx: 115, ry: 62, color: '#A855F7', labelX: 445, labelY: 66 },
      { name: 'Seuss Landing', x: 495, y: 275, rx: 92, ry: 54, color: '#EC4899', labelX: 520, labelY: 335 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Hagrid’s Motorbike Adventure',
        land: 'Wizarding World',
        category: 'radical',
        x: 438,
        y: 122,
        thrill: 4,
        mustDo: true,
        waitHint: 'Maior fila da Universal',
        tip: 'Prioridade absoluta logo na abertura ou na última hora da noite.',
      },
      {
        number: 2,
        name: 'Jurassic World VelociCoaster',
        land: 'Jurassic Park',
        category: 'radical',
        x: 225,
        y: 132,
        thrill: 5,
        mustDo: true,
        waitHint: 'Melhor montanha-russa radical de Orlando',
        tip: 'Dois lançamentos insanos sobre a lagoa — à noite fica ainda mais espetacular.',
      },
      {
        number: 3,
        name: 'Incredible Hulk Coaster',
        land: 'Marvel Super Hero',
        category: 'radical',
        x: 135,
        y: 270,
        thrill: 5,
        mustDo: true,
        waitHint: 'Fila Single Rider rápida',
        tip: 'Atenção: não é permitido entrar com objetos soltos nos bolsos — use os armários gratuitos.',
      },
      {
        number: 4,
        name: 'Forbidden Journey (Castelo)',
        land: 'Wizarding World',
        category: 'imersivo',
        x: 382,
        y: 108,
        thrill: 4,
        mustDo: true,
        waitHint: 'Fila cheia de detalhes do castelo',
        tip: 'O passeio dentro do castelo vale tanto quanto a própria atração.',
      },
      {
        number: 5,
        name: 'Spider-Man',
        land: 'Marvel Super Hero',
        category: 'imersivo',
        x: 175,
        y: 295,
        thrill: 3,
        mustDo: false,
        waitHint: 'Simulador 3D clássico',
        tip: 'Excelente opção para todos os perfis sem ser tão radical quanto Hulk.',
      },
      {
        number: 6,
        name: 'Expresso (Park-to-Park)',
        land: 'Wizarding World',
        category: 'familia',
        x: 492,
        y: 158,
        thrill: 1,
        mustDo: true,
        waitHint: 'Liga diretamente ao Universal Studios',
        tip: 'Requer ingresso Park-to-Park — a viagem tem efeitos diferentes em cada direção.',
      },
    ],
  },
  {
    id: 'universal-studios',
    name: 'Universal Studios',
    group: 'Universal',
    accent: '#22C55E',
    subtitle: 'Estúdios reais, Beco Diagonal, simuladores e shows ao vivo',
    image: PARK_MEDIA.universalArch,
    hubLabel: 'Lagoa',
    hubX: 335,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    hasLagoon: true,
    lagoonRx: 118,
    lagoonRy: 68,
    lands: [
      { name: 'Diagon Alley', x: 465, y: 120, rx: 108, ry: 58, color: '#A855F7', labelX: 480, labelY: 64 },
      { name: 'Minion Land', x: 205, y: 310, rx: 88, ry: 48, color: '#EAB308', labelX: 185, labelY: 360 },
      { name: 'World Expo / SF', x: 165, y: 168, rx: 95, ry: 60, color: '#38BDF8', labelX: 132, labelY: 110 },
      { name: 'Hollywood', x: 465, y: 295, rx: 88, ry: 52, color: '#F97316', labelX: 495, labelY: 348 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Escape from Gringotts',
        land: 'Diagon Alley',
        category: 'imersivo',
        x: 468,
        y: 115,
        thrill: 4,
        mustDo: true,
        waitHint: 'Dragão solta fogo de 15 em 15 min',
        tip: 'Pare na frente do banco para fotografar o dragão cuspindo fogo real.',
      },
      {
        number: 2,
        name: 'Revenge of the Mummy',
        land: 'New York',
        category: 'radical',
        x: 245,
        y: 235,
        thrill: 4,
        mustDo: true,
        waitHint: 'Favorita dos fãs antigos',
        tip: 'Montanha-russa indoor com fogo e efeitos práticos — sempre com fila rápida no Single Rider.',
      },
      {
        number: 3,
        name: 'The Bourne Stuntacular',
        land: 'Hollywood',
        category: 'show',
        x: 468,
        y: 290,
        thrill: 1,
        mustDo: true,
        waitHint: 'Efeitos ao vivo impressionantes',
        tip: 'Teatro com ar-condicionado e um dos shows de ação mais tecnológicos do mundo.',
      },
      {
        number: 4,
        name: 'Transformers 3D',
        land: 'Production Central',
        category: 'imersivo',
        x: 215,
        y: 298,
        thrill: 3,
        mustDo: false,
        waitHint: 'Ótimo no calor do meio-dia',
        tip: 'Simulador dinâmico logo próximo à entrada do parque.',
      },
      {
        number: 5,
        name: 'Men in Black & Simpsons',
        land: 'World Expo',
        category: 'familia',
        x: 158,
        y: 170,
        thrill: 2,
        mustDo: false,
        waitHint: 'Filas menores',
        tip: 'Excelente área para fotos divertidas e pausa para lanche.',
      },
      {
        number: 6,
        name: 'Sorveteria Florean Fortescue',
        land: 'Diagon Alley',
        category: 'gastronomia',
        x: 425,
        y: 138,
        thrill: 1,
        mustDo: false,
        waitHint: 'Experimente Butterbeer gelada',
        tip: 'Um dos cantinhos mais fotogênicos do parque inteiro.',
      },
    ],
  },
  {
    id: 'seaworld',
    name: 'SeaWorld Orlando',
    group: 'Outros em Orlando',
    accent: '#38BDF8',
    subtitle: 'Montanhas-russas velozes ao redor do lago central e encontros marinhos',
    image: PARK_MEDIA.seaworldCoaster,
    hubLabel: 'Lagoa Central',
    hubX: 320,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    hasLagoon: true,
    lagoonRx: 138,
    lagoonRy: 70,
    lands: [
      { name: 'Thrill Zone (Mako)', x: 485, y: 185, rx: 105, ry: 68, color: '#F97316', labelX: 505, labelY: 112 },
      { name: 'Manta & Entrada', x: 215, y: 315, rx: 95, ry: 50, color: '#38BDF8', labelX: 190, labelY: 368 },
      { name: 'Orca & Antártica', x: 145, y: 165, rx: 98, ry: 64, color: '#60A5FA', labelX: 135, labelY: 96 },
      { name: 'Sesame Street', x: 475, y: 315, rx: 88, ry: 48, color: '#EAB308', labelX: 495, labelY: 368 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Mako',
        land: 'Thrill Zone',
        category: 'radical',
        x: 505,
        y: 175,
        thrill: 5,
        mustDo: true,
        waitHint: 'Mais alta e rápida de Orlando',
        tip: 'Sensação de airtime incrível sobre a água — se puder, sente nas fileiras de trás.',
      },
      {
        number: 2,
        name: 'Manta',
        land: 'Entrada',
        category: 'radical',
        x: 205,
        y: 310,
        thrill: 5,
        mustDo: true,
        waitHint: 'Voe de barriga para baixo',
        tip: 'A experiência flying coaster mais famosa da Flórida — passe no início do dia.',
      },
      {
        number: 3,
        name: 'Pipeline: The Surf Coaster',
        land: 'Lagoa',
        category: 'radical',
        x: 345,
        y: 292,
        thrill: 4,
        mustDo: true,
        waitHint: 'Montanha-russa em pé',
        tip: 'Simula movimentos de surfe em uma prancha sobre os trilhos.',
      },
      {
        number: 4,
        name: 'Orca Encounter',
        land: 'Orca Stadium',
        category: 'show',
        x: 138,
        y: 142,
        thrill: 1,
        mustDo: true,
        waitHint: 'Confira horários logo na chegada',
        tip: 'Sentar nas fileiras mais baixas significa molhar de verdade — prefira o meio se quiser sair seco.',
      },
      {
        number: 5,
        name: 'Penguin Trek / Antártica',
        land: 'Antártica',
        category: 'familia',
        x: 195,
        y: 215,
        thrill: 3,
        mustDo: false,
        waitHint: 'Habitat real dos pinguins na saída',
        tip: 'A temperatura lá dentro é bem fria — ótima pausa nos dias quentes de verão.',
      },
      {
        number: 6,
        name: 'Sesame Street Land',
        land: 'Sesame Street',
        category: 'familia',
        x: 478,
        y: 312,
        thrill: 1,
        mustDo: false,
        waitHint: 'Perfeita para crianças pequenas',
        tip: 'Área lúdica com brinquedos leves, encontros com personagens e parada diurna.',
      },
    ],
  },
  {
    id: 'discovery-cove',
    name: 'Discovery Cove',
    group: 'Outros em Orlando',
    accent: '#F59E0B',
    subtitle: 'All-inclusive sereno: recifes, rio tropical e nado com golfinhos',
    image: PARK_MEDIA.tropicalWater,
    hubLabel: 'Praia Central',
    hubX: 320,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    lands: [
      { name: 'Dolphin Lagoon', x: 185, y: 185, rx: 105, ry: 68, color: '#38BDF8', labelX: 165, labelY: 112 },
      { name: 'Grand Reef', x: 465, y: 195, rx: 112, ry: 72, color: '#10B981', labelX: 485, labelY: 115 },
      { name: 'Freshwater Oasis', x: 320, y: 315, rx: 95, ry: 48, color: '#F59E0B', labelX: 320, labelY: 365 },
    ],
    attractions: [
      {
        number: 1,
        name: 'Interação com Golfinhos',
        land: 'Dolphin Lagoon',
        category: 'imersivo',
        x: 175,
        y: 185,
        thrill: 2,
        mustDo: true,
        waitHint: 'Horário marcado no check-in',
        tip: 'Chegue cedo para conseguir horários da manhã, quando o clima costuma ser mais estável.',
      },
      {
        number: 2,
        name: 'Grand Reef (Snorkel)',
        land: 'Grand Reef',
        category: 'familia',
        x: 472,
        y: 188,
        thrill: 2,
        mustDo: true,
        waitHint: 'Máscara e colete inclusos',
        tip: 'Nade entre arraias mansas e milhares de peixes tropicais coloridos.',
      },
      {
        number: 3,
        name: 'Wind-Away River',
        land: 'Circuito Tropical',
        category: 'familia',
        x: 320,
        y: 145,
        thrill: 1,
        mustDo: true,
        waitHint: 'Água morna e relaxante',
        tip: 'Cruza cavernas, cachoeiras e o aviário em um ritmo completamente tranquilo.',
      },
      {
        number: 4,
        name: 'Explorer’s Aviary',
        land: 'Freshwater Oasis',
        category: 'familia',
        x: 445,
        y: 288,
        thrill: 1,
        mustDo: false,
        waitHint: 'Aves exóticas pousam na sua mão',
        tip: 'Não deixe de levar a comida gratuita fornecida na entrada do aviário.',
      },
      {
        number: 5,
        name: 'Restaurante All-Inclusive',
        land: 'Praia Central',
        category: 'gastronomia',
        x: 245,
        y: 308,
        thrill: 1,
        mustDo: true,
        waitHint: 'Café, almoço e bebidas inclusos',
        tip: 'Tudo está incluído no valor do dia — zero preocupação com carteira durante o passeio.',
      },
    ],
  },
  {
    id: 'legoland',
    name: 'LEGOLAND Florida',
    group: 'Outros em Orlando',
    accent: '#EF4444',
    subtitle: 'Um mundo colorido de peças LEGO feito sob medida para os pequenos',
    image: PARK_MEDIA.betoCarreroCastle,
    hubLabel: 'Miniland USA',
    hubX: 320,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    lands: [
      { name: 'LEGO Kingdoms', x: 165, y: 185, rx: 95, ry: 60, color: '#EF4444', labelX: 155, labelY: 118 },
      { name: 'LEGO Movie World', x: 475, y: 185, rx: 98, ry: 60, color: '#38BDF8', labelX: 485, labelY: 118 },
      { name: 'Miniland & Lago', x: 320, y: 265, rx: 95, ry: 55, color: '#EAB308', labelX: 320, labelY: 328 },
    ],
    attractions: [
      {
        number: 1,
        name: 'The Dragon Coaster',
        land: 'LEGO Kingdoms',
        category: 'familia',
        x: 165,
        y: 182,
        thrill: 3,
        mustDo: true,
        waitHint: 'Primeira montanha-russa das crianças',
        tip: 'Perfeita para apresentar emoção leve em um castelo medieval inteiro em peças.',
      },
      {
        number: 2,
        name: 'Miniland USA',
        land: 'Miniland',
        category: 'imersivo',
        x: 320,
        y: 235,
        thrill: 1,
        mustDo: true,
        waitHint: 'Milhões de peças LEGO',
        tip: 'Reserve tempo para observar os detalhes das cidades americanas em miniatura.',
      },
      {
        number: 3,
        name: 'Masters of Flight',
        land: 'LEGO Movie World',
        category: 'imersivo',
        x: 475,
        y: 175,
        thrill: 2,
        mustDo: true,
        waitHint: 'Simulador divertido em família',
        tip: 'Excelente opção no calor por ser totalmente interno.',
      },
      {
        number: 4,
        name: 'Show Aquático Pirate’s Cove',
        land: 'Lago Eloise',
        category: 'show',
        x: 425,
        y: 300,
        thrill: 1,
        mustDo: true,
        waitHint: 'Acrobacias de jet-ski',
        tip: 'Chegue 15 minutos antes para pegar lugares na sombra.',
      },
    ],
  },
  {
    id: 'disney-springs',
    name: 'Disney Springs',
    group: 'Outros em Orlando',
    accent: '#22C55E',
    subtitle: '4 áreas à beira do lago para comer bem, passear e comprar sem ingresso',
    image: PARK_MEDIA.brazilMagic,
    hubLabel: 'Lago Springs',
    hubX: 320,
    hubY: 215,
    entranceX: 320,
    entranceY: 388,
    hasLagoon: true,
    lagoonRx: 148,
    lagoonRy: 58,
    lands: [
      { name: 'Marketplace', x: 145, y: 215, rx: 92, ry: 60, color: '#22C55E', labelX: 132, labelY: 142 },
      { name: 'Town Center', x: 320, y: 315, rx: 112, ry: 52, color: '#38BDF8', labelX: 320, labelY: 368 },
      { name: 'West Side', x: 495, y: 215, rx: 95, ry: 60, color: '#F59E0B', labelX: 505, labelY: 142 },
    ],
    attractions: [
      {
        number: 1,
        name: 'World of Disney',
        land: 'Marketplace',
        category: 'gastronomia',
        x: 145,
        y: 215,
        thrill: 1,
        mustDo: true,
        waitHint: 'Maior loja Disney do planeta',
        tip: 'Deixe as compras de lembrancinhas para cá para não carregar sacolas nos parques.',
      },
      {
        number: 2,
        name: 'Aerophile (Balão Panorâmico)',
        land: 'West Side',
        category: 'show',
        x: 495,
        y: 192,
        thrill: 2,
        mustDo: true,
        waitHint: 'Depende do vento',
        tip: 'Vista linda de toda Lake Buena Vista especialmente no fim da tarde.',
      },
      {
        number: 3,
        name: 'Jantar no The Boathouse / Gideon’s',
        land: 'Town Center',
        category: 'gastronomia',
        x: 320,
        y: 300,
        thrill: 1,
        mustDo: true,
        waitHint: 'Reserve restaurantes concorridos',
        tip: 'Os famosos cookies do Gideon’s costumam ter fila virtual — vá cedo!',
      },
      {
        number: 4,
        name: 'Drawn to Life (Cirque du Soleil)',
        land: 'West Side',
        category: 'show',
        x: 525,
        y: 255,
        thrill: 1,
        mustDo: false,
        waitHint: 'Espetáculo noturno',
        tip: 'Parceria única entre Disney e Cirque du Soleil em um teatro exclusivo.',
      },
    ],
  },
  {
    id: 'icon-park',
    name: 'ICON Park',
    group: 'Outros em Orlando',
    accent: '#EC4899',
    subtitle: 'O calçadão vibrante da International Drive com vista panorâmica da cidade',
    image: PARK_MEDIA.epcotSphere,
    hubLabel: 'Praça Central',
    hubX: 320,
    hubY: 225,
    entranceX: 320,
    entranceY: 388,
    lands: [
      { name: 'The Wheel', x: 320, y: 165, rx: 112, ry: 72, color: '#EC4899', labelX: 320, labelY: 82 },
      { name: 'Atrações Internas', x: 180, y: 275, rx: 95, ry: 56, color: '#38BDF8', labelX: 160, labelY: 335 },
      { name: 'Gastronomia I-Drive', x: 465, y: 275, rx: 98, ry: 56, color: '#F59E0B', labelX: 485, labelY: 335 },
    ],
    attractions: [
      {
        number: 1,
        name: 'The Wheel (Roda-Gigante)',
        land: 'The Wheel',
        category: 'show',
        x: 320,
        y: 165,
        thrill: 2,
        mustDo: true,
        waitHint: 'Melhor horário: pôr do sol',
        tip: 'Cabines climatizadas com vista de 360° para os parques de Orlando.',
      },
      {
        number: 2,
        name: 'SEA LIFE Aquarium',
        land: 'Atrações Internas',
        category: 'familia',
        x: 165,
        y: 265,
        thrill: 1,
        mustDo: false,
        waitHint: 'Túnel subaquático 360°',
        tip: 'Ótimo passeio indoor se chover no fim da tarde em Orlando.',
      },
      {
        number: 3,
        name: 'Madame Tussauds',
        land: 'Atrações Internas',
        category: 'familia',
        x: 215,
        y: 295,
        thrill: 1,
        mustDo: false,
        waitHint: 'Compre combo com The Wheel',
        tip: 'Diversas fotos divertidas com figuras de cinema, música e esportes.',
      },
      {
        number: 4,
        name: 'Jantar no Calçadão',
        land: 'Gastronomia I-Drive',
        category: 'gastronomia',
        x: 468,
        y: 272,
        thrill: 1,
        mustDo: true,
        waitHint: 'Estacionamento gratuito no prédio',
        tip: 'Perfeito para fechar o dia de compras no Outlet sem precisar pegar trânsito.',
      },
    ],
  },
];
