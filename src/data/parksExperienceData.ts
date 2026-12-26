import { REAL_PHOTOS } from './editorialCatalog';

export const PARK_MEDIA = {
  heroFireworks: '/src/assets/images/park_hero_castle_fireworks_1798154597139.jpg',
  epcotSphere: '/src/assets/images/park_cinema_epcot_1798154596819.jpg',
  hollywoodStudios: '/src/assets/images/park_cinema_hollywood_studios_1798154864726.jpg',
  fantasyVillage: '/src/assets/images/park_cinema_fantasy_village_1798154597454.jpg',
  adventureCoaster: '/src/assets/images/park_cinema_adventure_coaster_1798154597971.jpg',
  tropicalWater: '/src/assets/images/park_cinema_tropical_water_1798154598117.jpg',
  thermalResort: '/src/assets/images/park_cinema_thermal_resort_1798154863618.jpg',
  brazilMagic: '/src/assets/images/park_cinema_brazil_magic_1798154598559.jpg',
  disneyCastleDay: REAL_PHOTOS.disney,
  universalArch: REAL_PHOTOS.universal,
  seaworldCoaster: REAL_PHOTOS.seaworld,
  betoCarreroCastle: REAL_PHOTOS.betoCarrero,
} as const;

export interface DisneyParkSpotlight {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  image: string;
  idealTime: string;
  profile: string;
  nightShow: string;
  highlights: string[];
  insiderTip: string;
}

export const DISNEY_FOUR_PARKS: DisneyParkSpotlight[] = [
  {
    id: 'magic-kingdom',
    name: 'Magic Kingdom',
    subtitle: 'O coração clássico da Disney',
    tagline: 'Castelo iluminado, paradas inesquecíveis e o grande espetáculo noturno de fogos.',
    image: PARK_MEDIA.heroFireworks,
    idealTime: '1 dia inteiro (ou 2 com crianças)',
    profile: 'Todas as idades · Primeira viagem',
    nightShow: 'Fogos e projeções no castelo ao anoitecer',
    highlights: [
      'Seven Dwarfs Mine Train e TRON Lightcycle / Run',
      'Haunted Mansion, Pirates of the Caribbean e Peter Pan’s Flight',
      'Parada diurna e encontro com personagens clássicos',
    ],
    insiderTip:
      'Reserve a chegada bem cedo para aproveitar as atrações mais concorridas logo na primeira hora e garanta seu ponto na Main Street com 40 minutos de antecedência para o show de fogos.',
  },
  {
    id: 'epcot',
    name: 'EPCOT',
    subtitle: 'Inovação e volta ao mundo',
    tagline: 'Tecnologia futurista durante o dia e 11 pavilhões de países iluminados à noite.',
    image: PARK_MEDIA.epcotSphere,
    idealTime: '1 dia inteiro',
    profile: 'Casais, adultos e famílias',
    nightShow: 'Espetáculo de luzes e fogos sobre o lago central',
    highlights: [
      'Guardians of the Galaxy: Cosmic Rewind',
      'Soarin’ Around the World e Test Track',
      'Gastronomia no World Showcase (França, Itália, Japão e México)',
    ],
    insiderTip:
      'Faça o passeio pelos pavilhões no fim da tarde quando o clima refresca e aproveite o jantar em um dos restaurantes temáticos do lago antes do encerramento.',
  },
  {
    id: 'hollywood-studios',
    name: 'Hollywood Studios',
    subtitle: 'Cinema, ação e mundos imersivos',
    tagline: 'Atrações cinematográficas de tirar o fôlego e o melhor parque para fãs de sagas.',
    image: PARK_MEDIA.hollywoodStudios,
    idealTime: '1 dia inteiro',
    profile: 'Jovens, fãs de cinema e aventura',
    nightShow: 'Show de água, projeções e fogos no anfiteatro',
    highlights: [
      'Star Wars: Galaxy’s Edge e Rise of the Resistance',
      'The Twilight Zone Tower of Terror e Rock ‘n’ Roller Coaster',
      'Toy Story Land e Mickey & Minnie’s Runaway Railway',
    ],
    insiderTip:
      'Comece pelas atrações com maior tempo de fila logo pela manhã e nunca deixe para o último dia sem verificar a disponibilidade dos shows noturnos ao vivo.',
  },
  {
    id: 'animal-kingdom',
    name: 'Animal Kingdom',
    subtitle: 'Natureza viva e adrenalina',
    tagline: 'Safáris reais, montanhas míticas e cenários exuberantes inspirados na floresta.',
    image: PARK_MEDIA.adventureCoaster,
    idealTime: 'Dia completo ou manhã até o fim da tarde',
    profile: 'Famílias e amantes da natureza',
    nightShow: 'Iluminação mágica na Árvore da Vida ao entardecer',
    highlights: [
      'Avatar Flight of Passage em Pandora',
      'Expedition Everest e Kilimanjaro Safaris',
      'Festival of the Lion King ao vivo',
    ],
    insiderTip:
      'Agende o safári logo nas primeiras horas da manhã, quando o clima é mais fresco e os animais estão muito mais ativos ao longo da savana.',
  },
];

export interface ParkVideoReel {
  id: string;
  title: string;
  parkLabel: string;
  duration: string;
  mood: string;
  caption: string;
  tip: string;
  image: string;
  videoUrl?: string;
}

export const PARK_VIDEO_REELS: ParkVideoReel[] = [
  {
    id: 'reel-castle-fireworks',
    title: 'A hora em que o céu se acende',
    parkLabel: 'Magic Kingdom · Orlando',
    duration: '0:48',
    mood: 'Emoção noturna',
    caption: 'O encerramento clássico no castelo com música orquestrada, projeções e fogos refletidos na água.',
    tip: 'Assista próximo ao jardim central para ver projeções e fogos perfeitamente enquadrados.',
    image: PARK_MEDIA.heroFireworks,
  },
  {
    id: 'reel-fantasy-village',
    title: 'Caminhando por um filme real',
    parkLabel: 'Universal Orlando · EUA',
    duration: '0:52',
    mood: 'Imersão total',
    caption: 'Vilas iluminadas por lampiões, efeitos práticos e atrações que transportam você para dentro das histórias.',
    tip: 'O ingresso Park-to-Park é essencial para cruzar entre os mundos temáticos no mesmo dia.',
    image: PARK_MEDIA.fantasyVillage,
  },
  {
    id: 'reel-epcot-lagoon',
    title: 'Noite de luzes no lago',
    parkLabel: 'EPCOT · Orlando',
    duration: '0:41',
    mood: 'Arquitetura e gastronomia',
    caption: 'Um fim de tarde que combina cultura de onze países, música ao vivo e a esfera iluminada.',
    tip: 'Programe o almoço mais tarde e curta o pôr do sol contornando os pavilhões europeus.',
    image: PARK_MEDIA.epcotSphere,
  },
  {
    id: 'reel-coaster-thrill',
    title: 'Adrenalina entre quedas e rochas',
    parkLabel: 'Montanhas-russas · Orlando & BR',
    duration: '0:39',
    mood: 'Aventura',
    caption: 'Quedas suaves, acelerações cinematográficas e cenários exuberantes para quem ama emoção.',
    tip: 'Para filas rápidas em dias cheios, utilize as opções de fila Single Rider quando disponíveis.',
    image: PARK_MEDIA.adventureCoaster,
  },
  {
    id: 'reel-tropical-water',
    title: 'Um dia inteiro de sol e águas claras',
    parkLabel: 'Parques Aquáticos · EUA & Brasil',
    duration: '0:45',
    mood: 'Descanso e família',
    caption: 'Rios lentos cristalinos, toboáguas radicais e áreas de sombra perfeitas para pausar entre maratonas.',
    tip: 'Intercale um parque aquático no meio da viagem para recarregar as energias de todo o grupo.',
    image: PARK_MEDIA.tropicalWater,
  },
  {
    id: 'reel-brazil-magic',
    title: 'Magia perto de casa',
    parkLabel: 'Parques no Brasil · SC & SP',
    duration: '0:44',
    mood: 'Escapada em família',
    caption: 'Shows ao vivo, cenários coloridos, águas termais e diversão garantida em roteiros mais curtos.',
    tip: 'Sair em baixa temporada fora dos feriados reduz filas e melhora muito a experiência no dia.',
    image: PARK_MEDIA.brazilMagic,
  },
];

export interface ParkTipItem {
  title: string;
  detail: string;
}

export interface ParkTipTab {
  key: 'antes' | 'estrategia' | 'familia' | 'brasil';
  label: string;
  headline: string;
  intro: string;
  tips: ParkTipItem[];
}

export const PARK_INSIDER_TABS: ParkTipTab[] = [
  {
    key: 'antes',
    label: 'Antes de ir',
    headline: 'A preparação certa economiza horas de fila e muito desgaste.',
    intro: 'Detalhes simples decidem se a viagem será uma maratona cansativa ou dias leves e memoráveis.',
    tips: [
      {
        title: 'Evite o parque mais cheio logo na chegada',
        detail: 'Segunda e terça costumam ter menos fluxo nos parques principais do que fins de semana e feriados americanos.',
      },
      {
        title: 'Baixe os aplicativos oficiais antes do embarque',
        detail: 'Cadastre ingressos, mapa de filas em tempo real, pedidos de refeição pelo celular e lista de atrações prioritárias.',
      },
      {
        title: 'Calçado testado vale mais que foto',
        detail: 'Um dia completo em Orlando passa facilmente de 15 mil passos — leve tênis já amaciado, capa leve de chuva e garrafa térmica.',
      },
      {
        title: 'Documentação e seguro em ordem',
        detail: 'Verifique validade de passaporte, visto americano e seguro viagem adequado para toda a família antes de fechar as datas.',
      },
    ],
  },
  {
    key: 'estrategia',
    label: 'Nos parques',
    headline: 'Ritmo inteligente para viver os melhores momentos sem correr.',
    intro: 'Pequenos ajustes na ordem das atrações multiplicam o que você aproveita em um único dia.',
    tips: [
      {
        title: 'Aproveite a primeira hora (Rope Drop)',
        detail: 'Chegar de 30 a 45 minutos antes da abertura libera as atrações mais disputadas com filas muito menores.',
      },
      {
        title: 'Use a pausa do almoço a seu favor',
        detail: 'Entre 13h e 16h, priorize shows internos com ar-condicionado, restaurantes tranquilos ou um descanso no hotel.',
      },
      {
        title: 'Mobile Order para refeições',
        detail: 'Peça o almoço pelo aplicativo do parque com antecedência e retire direto no balcão, evitando filas nos horários de pico.',
      },
      {
        title: 'Combine fila rápida onde faz sentido',
        detail: 'Em temporadas altas, avaliamos se vale investir em passes de fila expressa apenas nos parques mais concorridos do seu roteiro.',
      },
    ],
  },
  {
    key: 'familia',
    label: 'Em família',
    headline: 'Crianças felizes e adultos descansados do início ao fim.',
    intro: 'Planejamento pensado no ritmo de cada idade torna o dia mágico para todo mundo.',
    tips: [
      {
        title: 'Intercale um dia leve a cada dois de parque',
        detail: 'Combinar parques grandes com passeios calmos, compras ou piscina evita esgotamento físico no meio da viagem.',
      },
      {
        title: 'Conheça o recurso Rider Switch',
        detail: 'Quando a criança não tem altura mínima, os adultos se revezam na atração radical sem precisar enfrentar a fila inteira duas vezes.',
      },
      {
        title: 'Acompanhe a altura das crianças antes de sair',
        detail: 'Listamos previamente quais atrações cada criança já pode curtir para alinhar expectativas e evitar frustrações na porta.',
      },
      {
        title: 'Pausa estratégica para lanches e hidratação',
        detail: 'Pequenas paradas de sombra e água gelada ao longo do dia mantêm a energia lá em cima até os fogos da noite.',
      },
    ],
  },
  {
    key: 'brasil',
    label: 'Brasil & aquáticos',
    headline: 'Diversão o ano inteiro sem precisar cruzar o oceano.',
    intro: 'Dicas práticas para curtir Beto Carrero, Olímpia, Hopi Hari e complexos aquáticos com conforto.',
    tips: [
      {
        title: 'Chegue cedo para os grandes shows',
        detail: 'No Beto Carrero World, apresentações como Hot Wheels e Excalibur lotam rápido — chegue com antecedência para bons lugares.',
      },
      {
        title: 'Roteiro de águas termais sem pressa',
        detail: 'Em Olímpia e Andradina, hospedagem próxima ou excursões organizadas garantem mais horas dentro da água e zero estresse de trânsito.',
      },
      {
        title: 'Prefira dias de semana fora das férias escolares',
        detail: 'A diferença no tempo de fila entre terça-feira e sábado em parques nacionais costuma ser gigantesca.',
      },
      {
        title: 'Proteção solar e troca seca na mochila',
        detail: 'Em parques aquáticos e atrações que molham, sapatilha antiderrapante e bolsa estanque fazem toda a diferença.',
      },
    ],
  },
];

export interface ParkGalleryPhoto {
  id: string;
  src: string;
  title: string;
  location: string;
  note: string;
  span?: 'wide' | 'tall' | 'standard';
}

export const PARK_GALLERY_PHOTOS: ParkGalleryPhoto[] = [
  {
    id: 'gal-fireworks',
    src: PARK_MEDIA.heroFireworks,
    title: 'Fogos e reflexos no castelo',
    location: 'Walt Disney World · Orlando',
    note: 'O momento mais aguardado de qualquer viagem em família — luzes, música e emoção à beira da água.',
    span: 'wide',
  },
  {
    id: 'gal-disney-day',
    src: PARK_MEDIA.disneyCastleDay,
    title: 'Manhã iluminada no castelo',
    location: 'Magic Kingdom · Orlando',
    note: 'Torres azuis e douradas sob o céu aberto da Flórida logo na abertura do parque.',
    span: 'standard',
  },
  {
    id: 'gal-epcot',
    src: PARK_MEDIA.epcotSphere,
    title: 'A esfera ao anoitecer',
    location: 'EPCOT · Orlando',
    note: 'Arquitetura futurista iluminada em tons champanhe e safira refletindo na lagoa.',
    span: 'standard',
  },
  {
    id: 'gal-village',
    src: PARK_MEDIA.fantasyVillage,
    title: 'Vilas iluminadas de cinema',
    location: 'Universal Orlando · EUA',
    note: 'Ruas de pedra, vitrines cenográficas e lampiões quentes que transformam o fim de tarde em cena de filme.',
    span: 'wide',
  },
  {
    id: 'gal-water',
    src: PARK_MEDIA.tropicalWater,
    title: 'Oásis aquático tropical',
    location: 'Parques Aquáticos · EUA & Brasil',
    note: 'Rios lentos cristalinos, toboáguas radicais e áreas de descanso para intercalar com os parques temáticos.',
    span: 'standard',
  },
  {
    id: 'gal-coaster',
    src: PARK_MEDIA.adventureCoaster,
    title: 'Quedas e cachoeiras ao pôr do sol',
    location: 'Aventura Temática · Orlando',
    note: 'Adrenalina suave ou radical em cenários imersivos cercados por natureza exuberante.',
    span: 'standard',
  },
  {
    id: 'gal-hollywood',
    src: PARK_MEDIA.hollywoodStudios,
    title: 'Noite de cinema na avenida',
    location: 'Hollywood Studios · Orlando',
    note: 'Arquitetura Art Déco iluminada, palmeiras e holofotes dourados abrindo a programação noturna.',
    span: 'standard',
  },
  {
    id: 'gal-thermal',
    src: PARK_MEDIA.thermalResort,
    title: 'Águas termais ao sol dourado',
    location: 'Olímpia & Interior SP · Brasil',
    note: 'Lagoas cristalinas aquecidas naturalmente, cascatas de pedra e cabanas cercadas pelo verde.',
    span: 'standard',
  },
  {
    id: 'gal-beto',
    src: PARK_MEDIA.betoCarreroCastle,
    title: 'Castelo das Nações',
    location: 'Beto Carrero World · Santa Catarina',
    note: 'O maior parque multitemático da América Latina com fácil acesso a partir do litoral catarinense.',
    span: 'standard',
  },
  {
    id: 'gal-universal',
    src: PARK_MEDIA.universalArch,
    title: 'Pórtico de entrada dos estúdios',
    location: 'Universal Studios · Orlando',
    note: 'A contagem regressiva começa aqui antes de atravessar ruas icônicas do cinema mundial.',
    span: 'standard',
  },
];

export interface ParkExtraMeta {
  coverImage: string;
  duration: string;
  bestFor: string;
  insiderTip: string;
  keyAttractions: string[];
}

export const PARK_RICH_META: Record<string, ParkExtraMeta> = {
  disney: {
    coverImage: PARK_MEDIA.heroFireworks,
    duration: '4 a 5 dias recomendados',
    bestFor: 'Famílias, casais e primeira viagem',
    insiderTip: 'Separe ao menos um dia inteiro por parque e garanta boas posições para os shows noturnos.',
    keyAttractions: ['Magic Kingdom', 'EPCOT', 'Hollywood Studios', 'Animal Kingdom'],
  },
  universal: {
    coverImage: PARK_MEDIA.fantasyVillage,
    duration: '2 a 3 dias recomendados',
    bestFor: 'Fãs de cinema, jovens e famílias',
    insiderTip: 'Combine o ingresso Park-to-Park para circular livremente entre os mundos cinematográficos.',
    keyAttractions: ['Universal Studios', 'Islands of Adventure', 'Volcano Bay'],
  },
  seaworld: {
    coverImage: PARK_MEDIA.seaworldCoaster,
    duration: '1 dia inteiro',
    bestFor: 'Amantes de montanhas-russas e vida marinha',
    insiderTip: 'Excelente opção para equilibrar orçamento com algumas das melhores montanhas-russas de Orlando.',
    keyAttractions: ['Manta e Mako', 'Shows educativos', 'Áreas infantis'],
  },
  'beto-carrero': {
    coverImage: PARK_MEDIA.betoCarreroCastle,
    duration: '1 a 2 dias',
    bestFor: 'Famílias e excursões no Brasil',
    insiderTip: 'Programe chegar antes da abertura e priorize os horários dos shows de manobras e acrobacias.',
    keyAttractions: ['FireWhip', 'Show Hot Wheels', 'Castelo das Nações'],
  },
  'hopi-hari': {
    coverImage: PARK_MEDIA.adventureCoaster,
    duration: '1 dia inteiro',
    bestFor: 'Escapadas rápidas saindo de SP',
    insiderTip: 'Chegue na abertura para curtir as principais atrações radicais com menos tempo de fila.',
    keyAttractions: ['Montezum', 'Katapul', 'Regiões temáticas'],
  },
  'cacau-park': {
    coverImage: PARK_MEDIA.brazilMagic,
    duration: 'Consulte novidades',
    bestFor: 'Quem quer acompanhar estreias no Brasil',
    insiderTip: 'Entre na Comunidade VIP para receber em primeira mão atualizações oficiais de inauguração e ingressos.',
    keyAttractions: ['Novas áreas temáticas', 'Interior de São Paulo', 'Acesso facilitado'],
  },
  'thermas-laranjais': {
    coverImage: PARK_MEDIA.thermalResort,
    duration: '1 a 2 dias',
    bestFor: 'Viagens em família e águas quentes',
    insiderTip: 'Aproveite o fim de tarde nas piscinas termais quando as temperaturas ficam ainda mais agradáveis.',
    keyAttractions: ['Piscinas termais', 'Toboáguas radicais', 'Praias artificiais'],
  },
  acqualinda: {
    coverImage: PARK_MEDIA.tropicalWater,
    duration: '1 dia inteiro',
    bestFor: 'Lazer aquático no interior paulista',
    insiderTip: 'Ideal para combinar com hospedagem de fim de semana e passeios tranquilos em família.',
    keyAttractions: ['Águas quentes naturais', 'Complexo temático', 'Áreas de descanso'],
  },
};
