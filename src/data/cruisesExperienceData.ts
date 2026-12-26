export const CRUISE_MEDIA = {
  disneyShip: '/src/assets/images/cruise_disney_ship_1798197691174.jpg',
  costaMed: '/src/assets/images/cruise_costa_med_1798197691192.jpg',
  mscModern: '/src/assets/images/cruise_msc_modern_1798197691376.jpg',
  suiteBalcony: '/src/assets/images/cruise_suite_balcony_1798197692504.jpg',
  privateIsland: '/src/assets/images/cruise_private_island_1798197692710.jpg',
  diningAtrium: '/src/assets/images/cruise_dining_atrium_1798197692605.jpg',
  deckEvening: '/src/assets/images/exp_cruise_deck_1797968794033.jpg',
} as const;

export type CruiseLineId = 'disney' | 'costa' | 'msc';

export interface CruiseLineSpotlight {
  id: CruiseLineId;
  name: string;
  shortName: string;
  origin: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  profile: string;
  privateIsland: string;
  ships: string[];
  routes: string[];
  highlights: string[];
  insiderTip: string;
  officialUrl: string;
  officialVideoUrl: string;
}

export const CRUISE_LINES: CruiseLineSpotlight[] = [
  {
    id: 'disney',
    name: 'Disney Cruise Line',
    shortName: 'Disney',
    origin: 'Estados Unidos · Bahamas & Caribe',
    tagline: 'A magia da Disney em alto-mar, com fogos no convés, musicais estilo Broadway e ilhas privativas.',
    description:
      'Pensada nos mínimos detalhes para famílias e fãs de todas as idades, combina atendimento impecável, restaurantes temáticos com rodízio noturno, clubes infantis premiados e áreas exclusivas tranquilas para adultos.',
    image: CRUISE_MEDIA.disneyShip,
    accent: '#C94B4B',
    profile: 'Famílias, casais e fãs Disney',
    privateIsland: 'Castaway Cay e Lookout Cay (Bahamas)',
    ships: ['Disney Wish', 'Disney Treasure', 'Disney Dream', 'Disney Fantasy'],
    routes: ['Bahamas (3 a 5 noites)', 'Caribe (7 noites)', 'Mediterrâneo e Alasca'],
    highlights: [
      'Espetáculo de fogos em alto-mar na maioria das saídas do Caribe e Bahamas',
      'Jantar rotativo em restaurantes temáticos com os mesmos garçons todas as noites',
      'Encontros exclusivos com personagens e musicais ao vivo nível Broadway',
      'Piscinas, spa e restaurantes de alta gastronomia reservados só para adultos',
    ],
    insiderTip:
      'Reserve saídas de 3 ou 4 noites combinadas com os parques de Orlando: você desembarca do castelo direto para a praia privativa nas Bahamas.',
    officialUrl: 'https://disneycruise.disney.go.com/',
    officialVideoUrl: 'https://www.youtube.com/@DisneyCruiseLine',
  },
  {
    id: 'costa',
    name: 'Costa Cruzeiros',
    shortName: 'Costa',
    origin: 'Itália · Brasil, América do Sul & Europa',
    tagline: 'Hospitalidade italiana vibrante, gastronomia marcante e ótimas saídas direto do litoral brasileiro.',
    description:
      'Com o charme inconfundível da chaminé amarela, a Costa entrega dias ensolarados de piscina, festas temáticas no deck, massas artesanais e roteiros acessíveis saindo de Santos, Rio de Janeiro e Salvador — além do verão europeu.',
    image: CRUISE_MEDIA.costaMed,
    accent: '#E0B23A',
    profile: 'Grupos, casais e famílias brasileiras',
    privateIsland: 'Paradas selecionadas no Mediterrâneo e Caribe',
    ships: ['Costa Diadema', 'Costa Favolosa', 'Costa Smeralda', 'Costa Toscana'],
    routes: ['Costa Brasileira (Santos/Rio)', 'Buenos Aires e Montevidéu', 'Mediterrâneo'],
    highlights: [
      'Embarques facilitados no Brasil sem necessidade de visto americano',
      'Gastronomia italiana premiada, pizzas autênticas e jantares especiais',
      'Festas no deck (Noite do Branco), música ao vivo e entretenimento o dia todo',
      'Ótima relação entre custo, conforto de cabines com varanda e lazer',
    ],
    insiderTip:
      'Reserve com antecedência as saídas de novembro a março no Brasil para garantir cabines com varanda em andares intermediários e menores preços.',
    officialUrl: 'https://www.costacruzeiros.com/',
    officialVideoUrl: 'https://www.youtube.com/@costacruzeiros',
  },
  {
    id: 'msc',
    name: 'MSC Cruzeiros',
    shortName: 'MSC',
    origin: 'Europa · Brasil, Caribe, Dubai & Mundo',
    tagline: 'Navios ultramodernos, design europeu de cristal, ilha privativa sustentável e experiência Yacht Club.',
    description:
      'Uma das frotas mais modernas do planeta: escadarias cintilantes, promenades panorâmicas de vidro, parques aquáticos completos e a área exclusiva MSC Yacht Club — um “iate dentro do navio” com mordomo 24h e restaurante privativo.',
    image: CRUISE_MEDIA.mscModern,
    accent: '#6DB6CE',
    profile: 'Casais, famílias e viajantes modernos',
    privateIsland: 'Ocean Cay MSC Marine Reserve (Bahamas)',
    ships: ['MSC Grandiosa', 'MSC Seaview', 'MSC World Europa', 'MSC World America'],
    routes: ['Brasil e Prata', 'Caribe e Ocean Cay', 'Mediterrâneo e Emirados Árabes'],
    highlights: [
      'Navios amplos e contemporâneos com piscinas de borda infinita e parques aquáticos',
      'Escadarias de cristal e shows internacionais em teatros de grande porte',
      'Ilha exclusiva Ocean Cay com lagoa azul-turquesa e espetáculo noturno no farol',
      'Opção MSC Yacht Club para quem busca luxo, privacidade e embarque prioritário',
    ],
    insiderTip:
      'No Brasil, compare sempre o pacote com bebidas inclusas já na reserva: costuma sair bem mais em conta do que contratar avulso a bordo.',
    officialUrl: 'https://www.msccruzeiros.com.br/',
    officialVideoUrl: 'https://www.youtube.com/@MSCCruzeirosBrasil',
  },
];

export interface CruiseVideoReel {
  id: string;
  companyId: CruiseLineId | 'geral';
  companyLabel: string;
  title: string;
  duration: string;
  image: string;
  caption: string;
  tip: string;
  officialVideoUrl: string;
  videoUrl?: string;
}

export const CRUISE_VIDEO_REELS: CruiseVideoReel[] = [
  {
    id: 'reel-disney-fireworks',
    companyId: 'disney',
    companyLabel: 'Disney Cruise Line',
    title: 'Fogos em alto-mar',
    duration: '0:35',
    image: CRUISE_MEDIA.disneyShip,
    caption: 'A emoção de assistir a um espetáculo de fogos iluminando o oceano a partir do deck superior.',
    tip: 'Suba ao deck 20 minutos antes da festa pirata para garantir visão livre da proa à popa.',
    officialVideoUrl: 'https://www.youtube.com/@DisneyCruiseLine',
  },
  {
    id: 'reel-costa-med',
    companyId: 'costa',
    companyLabel: 'Costa Cruzeiros',
    title: 'Verão no Mediterrâneo',
    duration: '0:42',
    image: CRUISE_MEDIA.costaMed,
    caption: 'Acordar diante de vilarejos italianos, águas azuis e passeios costeiros sem trocar de mala.',
    tip: 'Desça cedo nos portos mediterrâneos para aproveitar as vilas históricas com menos movimento.',
    officialVideoUrl: 'https://www.youtube.com/@costacruzeiros',
  },
  {
    id: 'reel-msc-bluehour',
    companyId: 'msc',
    companyLabel: 'MSC Cruzeiros',
    title: 'Noite na promenade',
    duration: '0:38',
    image: CRUISE_MEDIA.mscModern,
    caption: 'Luzes refletidas no mar, piscinas panorâmicas e design europeu em cada andar do navio.',
    tip: 'Os roteiros do MSC Grandiosa e World Europa impressionam pela estrutura noturna ao ar livre.',
    officialVideoUrl: 'https://www.youtube.com/@MSCCruzeirosBrasil',
  },
  {
    id: 'reel-island',
    companyId: 'geral',
    companyLabel: 'Ilhas privativas',
    title: 'Um dia de paraíso exclusivo',
    duration: '0:30',
    image: CRUISE_MEDIA.privateIsland,
    caption: 'Areia branca, lagoa cristalina e cabanas reservadas apenas para quem está a bordo.',
    tip: 'Leve óculos de snorkel e chinelo: o mar costuma ser raso, calmo e cheio de peixinhos.',
    officialVideoUrl: 'https://www.youtube.com/@DisneyCruiseLine',
  },
  {
    id: 'reel-suite',
    companyId: 'geral',
    companyLabel: 'Cabines com varanda',
    title: 'Café da manhã diante do mar',
    duration: '0:26',
    image: CRUISE_MEDIA.suiteBalcony,
    caption: 'Abrir a cortina todos os dias em um novo horizonte sem desfazer a mala uma única vez.',
    tip: 'Andares intermediários sentem menos balanço e facilitam subir e descer entre piscina e restaurantes.',
    officialVideoUrl: 'https://www.youtube.com/@MSCCruzeirosBrasil',
  },
  {
    id: 'reel-atrium',
    companyId: 'geral',
    companyLabel: 'Gala e gastronomia',
    title: 'Brilho das noites a bordo',
    duration: '0:40',
    image: CRUISE_MEDIA.diningAtrium,
    caption: 'Escadarias iluminadas, jantares especiais e música ao vivo transformando cada noite em celebração.',
    tip: 'Reserve pelo menos uma roupa elegante leve para a noite de gala e jantares de especialidade.',
    officialVideoUrl: 'https://www.youtube.com/@costacruzeiros',
  },
];

export interface CruiseRouteCard {
  id: string;
  region: string;
  title: string;
  duration: string;
  season: string;
  companies: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const CRUISE_ROUTES: CruiseRouteCard[] = [
  {
    id: 'costa-brasileira',
    region: 'Brasil',
    title: 'Costa Brasileira e Nordeste',
    duration: '3 a 8 noites',
    season: 'Novembro a Abril',
    companies: 'Costa · MSC',
    description:
      'Saídas de Santos, Rio de Janeiro e Salvador rumo a Ilhabela, Búzios, Ilhéus e Maceió com praticidade e zero burocracia.',
    image: '/assets/destinations/maceio.jpg',
    imageAlt: 'Águas turquesa no litoral de Maceió, rota da Costa Brasileira',
  },
  {
    id: 'caribe-bahamas',
    region: 'América Central & Norte',
    title: 'Caribe, Bahamas e ilhas privativas',
    duration: '3 a 7 noites',
    season: 'Ano inteiro',
    companies: 'Disney · MSC',
    description:
      'Partidas de Miami e Porto Canaveral com paradas em Castaway Cay, Lookout Cay, Ocean Cay e praias de água cristalina.',
    image: '/assets/destinations/cancun.jpg',
    imageAlt: 'Mar azul-turquesa do Caribe nas rotas de cruzeiro',
  },
  {
    id: 'mediterraneo',
    region: 'Europa',
    title: 'Mediterrâneo e Ilhas Gregas',
    duration: '7 a 10 noites',
    season: 'Abril a Outubro',
    companies: 'Costa · MSC · Disney',
    description:
      'Combine Itália, Espanha, França e Grécia em uma só viagem, acordando cada manhã em uma cidade histórica diferente.',
    image: '/assets/destinations/santorini.jpg',
    imageAlt: 'Santorini nas Ilhas Gregas, destaque do Mediterrâneo',
  },
  {
    id: 'america-sul',
    region: 'América do Sul',
    title: 'Prata: Buenos Aires e Montevidéu',
    duration: '6 a 9 noites',
    season: 'Novembro a Março',
    companies: 'Costa · MSC',
    description:
      'Roteiro internacional com embarque no Brasil, perfeito para combinar boa gastronomia, cultura portenha e descanso no mar.',
    image: '/assets/destinations/buenos-aires.jpg',
    imageAlt: 'Buenos Aires, parada clássica dos cruzeiros do Prata',
  },
];

export interface CruiseComparisonRow {
  label: string;
  disney: string;
  costa: string;
  msc: string;
}

export const CRUISE_COMPARISON_ROWS: CruiseComparisonRow[] = [
  {
    label: 'Perfil ideal',
    disney: 'Famílias, casais e fãs de magia e musicais',
    costa: 'Grupos animados, casais e viagens no Brasil',
    msc: 'Viajantes que buscam navios modernos e variedade',
  },
  {
    label: 'Ilha privativa',
    disney: 'Castaway Cay e Lookout Cay (Bahamas)',
    costa: 'Roteiros com praias e vilas mediterrâneas',
    msc: 'Ocean Cay MSC Marine Reserve (Bahamas)',
  },
  {
    label: 'Entretenimento',
    disney: 'Fogos em alto-mar e shows estilo Broadway',
    costa: 'Festas temáticas, música italiana e piscina',
    msc: 'Teatros amplos, parques aquáticos e lounges',
  },
  {
    label: 'Embarques do Brasil',
    disney: 'Saídas internacionais (EUA e Europa)',
    costa: 'Temporada completa em Santos, Rio e Salvador',
    msc: 'Temporada completa em Santos, Rio, Salvador e Maceió',
  },
  {
    label: 'Diferencial de conforto',
    disney: 'Jantar rotativo e atendimento de referência',
    costa: 'Gastronomia italiana e excelente custo-benefício',
    msc: 'Área exclusiva MSC Yacht Club (serviço 24h)',
  },
];

export const CRUISE_BOARDING_TIPS = [
  {
    index: '01',
    title: 'Escolha da cabine',
    detail:
      'Para a primeira viagem, cabines com varanda em andares intermediários reduzem a sensação de balanço e rendem vistas inesquecíveis.',
  },
  {
    index: '02',
    title: 'Chegue um dia antes ao porto',
    detail:
      'Em embarques internacionais (como Miami ou Barcelona), chegue na véspera para não correr risco de atraso de voo perder a saída do navio.',
  },
  {
    index: '03',
    title: 'Pacotes antecipados',
    detail:
      'Bebidas, internet e passeios em terra quase sempre saem mais baratos quando incluídos ainda no Brasil antes do embarque.',
  },
  {
    index: '04',
    title: 'Documentação e seguro',
    detail:
      'Confira RG recente (América do Sul) ou passaporte e vistos (Caribe/EUA). Recomendamos sempre seguro viagem com cobertura marítima.',
  },
];
