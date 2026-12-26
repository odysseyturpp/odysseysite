export type ExperienceCategory =
  | 'todas'
  | 'ar'
  | 'agua'
  | 'neve'
  | 'terra'
  | 'familia';

export interface ExperienceSpot {
  place: string;
  country: string;
  note: string;
  slug?: string;
}

export interface ExperienceGuideItem {
  id: string;
  index: string;
  category: Exclude<ExperienceCategory, 'todas'>;
  categoryLabel: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageCaption: string;
  bestSeason: string;
  duration: string;
  minAge: string;
  intensity: 1 | 2 | 3 | 4 | 5;
  intensityLabel: string;
  familyNote: string;
  spots: ExperienceSpot[];
  whatToBring: string[];
  safetyRules: string[];
  insiderTip: string;
  featured?: boolean;
}

export const EXPERIENCE_CATEGORIES: Array<{ id: ExperienceCategory; label: string }> = [
  { id: 'todas', label: 'Todos' },
  { id: 'ar', label: 'Ar e céu' },
  { id: 'agua', label: 'Água' },
  { id: 'neve', label: 'Neve e gelo' },
  { id: 'terra', label: 'Terra e 4x4' },
  { id: 'familia', label: 'Em família' },
];

export const EXPERIENCE_GUIDES: ExperienceGuideItem[] = [
  {
    id: 'balao',
    index: '01',
    category: 'ar',
    categoryLabel: 'Ar e céu',
    title: 'Passeio de balão ao nascer do sol',
    tagline: 'Flutuar em silêncio sobre vales esculpidos, cânions ou savanas na primeira luz do dia.',
    description:
      'Uma das experiências mais memoráveis da vida. A decolagem ocorre ainda de madrugada, quando o vento está calmo, oferecendo vistas de 360 graus sobre paisagens que parecem de outro planeta.',
    image: '/src/assets/images/exp_guide_balloon_1798157730949.jpg',
    imageCaption: 'Fig. 01 — Balonismo sobre os vales vulcânicos da Capadócia ao amanhecer.',
    bestSeason: 'Abril a Outubro',
    duration: '3h a 4h (voo de ~60 min)',
    minAge: 'A partir de 6 anos',
    intensity: 2,
    intensityLabel: 'Leve',
    familyNote: 'Ótimo para crianças acima de 6 anos que já alcançam a borda do cesto sem medo de altura.',
    spots: [
      {
        place: 'Capadócia (Göreme)',
        country: 'Turquia',
        note: 'Mais de 100 balões simultâneos sobre as chaminés de fada.',
      },
      {
        place: 'Luxor',
        country: 'Egito',
        note: 'Sobrevoo ao nascer do sol sobre o Rio Nilo e templos milenares.',
      },
      {
        place: 'Serengeti',
        country: 'Tanzânia',
        note: 'Voo silencioso observando grandes manadas na savana africana.',
        slug: 'serengeti',
      },
      {
        place: 'Boituva',
        country: 'Brasil',
        note: 'Principal polo de balonismo nacional, perto de São Paulo.',
      },
    ],
    whatToBring: [
      'Casaco corta-vento em camadas (faz frio antes do sol nascer)',
      'Tênis fechado com boa aderência para o pouso no campo',
      'Óculos de sol e alça de segurança para celular ou câmera',
      'Documento oficial com foto e voucher da operadora licenciada',
    ],
    safetyRules: [
      'Os voos só acontecem com autorização oficial de clima e vento da aviação local.',
      'Proibido saltar, sentar na borda do cesto ou levar mochilas grandes para dentro.',
      'Obedeça à posição de pouso orientada pelo piloto (joelhos dobrados e costas apoiadas).',
      'Não recomendado para gestantes nem pessoas com cirurgia recente ou mobilidade severa reduzida.',
    ],
    insiderTip:
      'Marque o voo logo no primeiro dia útil no destino. Caso o vento cancele a saída, você ainda terá outras manhãs para reagendar sem perder o passeio.',
    featured: true,
  },
  {
    id: 'rali-4x4',
    index: '02',
    category: 'terra',
    categoryLabel: 'Terra e 4x4',
    title: 'Rali e expedição 4x4 nas dunas',
    tagline: 'Subidas inclinadas, dunas douradas e travessias por desertos com motoristas certificados.',
    description:
      'Conduzido por guias especializados em terrenos de areia, cascalho ou salares, o passeio em veículos 4x4 mistura emoção nas dunas com paradas fotográficas, sandboard e pôr do sol em acampamentos beduínos.',
    image: '/src/assets/images/exp_guide_rally_1798157730581.jpg',
    imageCaption: 'Fig. 02 — Expedição em veículo 4x4 cruzando dunas no fim da tarde.',
    bestSeason: 'Maio a Outubro',
    duration: '4h a dia inteiro',
    minAge: 'A partir de 4 anos (versão leve)',
    intensity: 4,
    intensityLabel: 'Alta emoção',
    familyNote: 'Com crianças pequenas ou idosos, solicite a rota panorâmica ("soft drive") sem manobras bruscas.',
    spots: [
      {
        place: 'Dunas de Dubai',
        country: 'Emirados Árabes',
        note: 'Dune bashing em 4x4, sandboard e jantar tradicional sob as estrelas.',
        slug: 'dubai',
      },
      {
        place: 'Lençóis Maranhenses',
        country: 'Brasil',
        note: 'Acesso por trilhas de areia até lagoas cristalinas sazonais.',
        slug: 'lencois-maranhenses',
      },
      {
        place: 'Deserto do Atacama',
        country: 'Chile',
        note: 'Travessia por lagoas altiplânicas, salares e gêiseres.',
        slug: 'deserto-do-atacama',
      },
      {
        place: 'Deserto do Namibe',
        country: 'Namíbia',
        note: 'Dunas alaranjadas monumentais encontrando o Oceano Atlântico.',
        slug: 'deserto-do-namibe',
      },
    ],
    whatToBring: [
      'Lenço ou bandana para proteger rosto e câmera da areia fina',
      'Roupa leve durante o dia e agasalho para a queda brusca de temperatura à noite',
      'Protetor solar de alto fator, lip balm e óculos com boa vedação',
      'Água e remédio para enjoo se for sensível a curvas em dunas',
    ],
    safetyRules: [
      'Cinto de segurança obrigatório em todos os assentos durante toda a travessia.',
      'Confirme se a frota possui gaiola de proteção (roll cage) e seguro de aventura.',
      'Evite refeições pesadas nas duas horas anteriores ao passeio nas dunas.',
      'Nunca saia da trilha demarcada em áreas protegidas de dunas ou salares.',
    ],
    insiderTip:
      'Para fotos mais dramáticas e areia mais firme, prefira o turno da tarde até o pôr do sol — a luz lateral revela o desenho das ondas de areia.',
  },
  {
    id: 'esqui-neve',
    index: '03',
    category: 'neve',
    categoryLabel: 'Neve e gelo',
    title: 'Esqui e snowboard na neve',
    tagline: 'Pistas preparadas para iniciantes e descidas panorâmicas em montanhas alpinas.',
    description:
      'Seja na primeira aula para ficar em pé sobre os esquis ou encarando pistas vermelhas e pretas, as estações de esqui combinam esporte, vilas alpinas aconchegantes, teleféricos panorâmicos e chocolate quente após a descida.',
    image: '/src/assets/images/exp_guide_ski_1798157730617.jpg',
    imageCaption: 'Fig. 03 — Descida alpina em neve recém-caída sob céu aberto de inverno.',
    bestSeason: 'Junho a Setembro (Sul) · Dezembro a Março (Norte)',
    duration: '1 dia a 1 semana',
    minAge: 'A partir de 4 anos (escolinha)',
    intensity: 3,
    intensityLabel: 'Moderada a alta',
    familyNote: 'Estações como Bariloche e Banff têm escolas infantis e pistas verdes exclusivas para quem nunca esquiou.',
    spots: [
      {
        place: 'Bariloche (Cerro Catedral)',
        country: 'Argentina',
        note: 'Clássico dos brasileiros, com aulas em português e ótima estrutura.',
        slug: 'bariloche',
      },
      {
        place: 'Valle Nevado e Santiago',
        country: 'Chile',
        note: 'Fácil bate-volta ou hospedagem em alta montanha nos Andes.',
        slug: 'santiago',
      },
      {
        place: 'Banff e Lago Louise',
        country: 'Canadá',
        note: 'Neve seca ("powder") e parques nacionais cinematográficos.',
        slug: 'banff-e-lago-louise',
      },
    ],
    whatToBring: [
      'Três camadas: segunda pele térmica, fleece e jaqueta impermeável',
      'Luvas impermeáveis, touca, meias térmicas longas e protetor solar labial',
      'Óculos de neve (goggles) — a luz refletida na neve é muito intensa',
      'Protetor solar facial mesmo em dias nublados de montanha',
    ],
    safetyRules: [
      'Uso de capacete altamente recomendado e obrigatório em várias pistas infantis.',
      'Respeite a cor das pistas: verde (iniciante), azul (intermediário), vermelha/preta (avançado).',
      'Quem está à frente na descida sempre tem a preferência de passagem.',
      'Contrate seguro viagem com cobertura explícita para esportes de inverno.',
    ],
    insiderTip:
      'Para quem vai pela primeira vez, faça duas horas de aula coletiva ou particular na manhã do primeiro dia — isso evita quedas desnecessárias e multiplica o aproveitamento da viagem.',
  },
  {
    id: 'mergulho',
    index: '04',
    category: 'agua',
    categoryLabel: 'Água',
    title: 'Mergulho em recifes e águas claras',
    tagline: 'Cardumes coloridos, paredões de coral e silêncio absoluto sob a superfície.',
    description:
      'Do snorkeling acessível na superfície ao batismo de cilindro com instrutor individual, o mergulho revela jardins subaquáticos, tartarugas e visibilidade que pode ultrapassar 30 metros.',
    image: '/src/assets/images/exp_guide_diving_1798157731570.jpg',
    imageCaption: 'Fig. 04 — Mergulho recreativo junto a recife de corais preservado.',
    bestSeason: 'Ano inteiro (conforme o mar local)',
    duration: 'Meio período (30 a 45 min submerso)',
    minAge: 'A partir de 10 anos (cilindro)',
    intensity: 2,
    intensityLabel: 'Leve a moderada',
    familyNote: 'Crianças menores podem aproveitar flutuação e snorkeling com colete junto aos pais em águas rasas.',
    spots: [
      {
        place: 'Grande Barreira de Corais',
        country: 'Austrália',
        note: 'O maior sistema de recifes do mundo com barcos diários de Cairns.',
        slug: 'grande-barreira-de-corais',
      },
      {
        place: 'Fernando de Noronha',
        country: 'Brasil',
        note: 'Águas mornas, golfinhos, tartarugas e excelente visibilidade.',
        slug: 'fernando-de-noronha',
      },
      {
        place: 'Maldivas',
        country: 'Oceano Índico',
        note: 'Canais de água azul-turquesa com raias manta e recifes preservados.',
        slug: 'maldivas',
      },
      {
        place: 'Zanzibar',
        country: 'Tanzânia',
        note: 'Atol de Mnemba com corais intactos e águas calmas.',
        slug: 'zanzibar',
      },
    ],
    whatToBring: [
      'Protetor solar biodegradável ("reef-safe") para não agredir os corais',
      'Camiseta UV de manga longa para evitar atrito do colete e queimaduras',
      'Troca seca de roupa e toalha de secagem rápida',
      'Carteira de certificação (PADI/SSI) caso já seja mergulhador credenciado',
    ],
    safetyRules: [
      'Regra de ouro: respeite o intervalo mínimo de 18h a 24h entre o mergulho com cilindro e o voo de avião.',
      'Nunca toque em corais, tartarugas ou qualquer animal marinho.',
      'Jamais prenda a respiração durante a subida com cilindro — respire continuamente.',
      'Realize o check-up básico de saúde exigido pela operadora (ouvidos, pressão e asma).',
    ],
    insiderTip:
      'Agende o mergulho no início da estadia, nunca na véspera do embarque de volta, por causa da regra obrigatória de descompressão antes de voar.',
  },
  {
    id: 'rafting-bote',
    index: '05',
    category: 'agua',
    categoryLabel: 'Água',
    title: 'Rafting e passeio de bote em rios',
    tagline: 'Trabalho em equipe, corredeiras em meio a cânions e muita água refrescante.',
    description:
      'Embarque em um bote inflável guiado por um instrutor certificado para descer rios de águas esmeralda. Os percursos variam de flutuação contemplativa em família até corredeiras classe IV para quem busca adrenalina.',
    image: '/src/assets/images/exp_guide_rafting_1798157732587.jpg',
    imageCaption: 'Fig. 05 — Equipe remando em bote inflável por corredeiras em cânion.',
    bestSeason: 'Outubro a Maio (cheias moderadas)',
    duration: '2h a 4h',
    minAge: 'A partir de 6 anos (classe I–II)',
    intensity: 3,
    intensityLabel: 'Moderada',
    familyNote: 'Escolha trechos classe I e II para ir com crianças e priorize botes com guia no comando traseiro.',
    spots: [
      {
        place: 'Foz do Iguaçu',
        country: 'Brasil',
        note: 'Passeios de bote até a base das quedas e trechos de corredeira.',
        slug: 'foz-do-iguacu',
      },
      {
        place: 'Queenstown',
        country: 'Nova Zelândia',
        note: 'Rios glaciais cristalinos e cânions estreitos famosos no mundo todo.',
        slug: 'queenstown',
      },
      {
        place: 'Cataratas Vitória (Rio Zambeze)',
        country: 'Zâmbia / Zimbábue',
        note: 'Considerado um dos melhores raftings radicais do planeta.',
        slug: 'cataratas-vitoria',
      },
    ],
    whatToBring: [
      'Roupa de banho e camiseta de tecido sintético que seque rápido',
      'Sandália papete presa ao tornozelo ou tênis velho (não use chinelo solto)',
      'Saco estanque para documentos e roupa seca para deixar na base',
      'Corda de segurança caso use óculos de grau',
    ],
    safetyRules: [
      'Capacete e colete salva-vidas afivelados são obrigatórios durante todo o trajeto.',
      'Mantenha atenção total ao briefing de comandos ("frente", "trás", "segura") antes de entrar na água.',
      'Nunca tente ficar em pé dentro de corredeiras em movimento — boie com os pés para a frente.',
      'Informe ao guia antes da saída se não souber nadar.',
    ],
    insiderTip:
      'Verifique a classificação da corredeira: classes I e II são ideais para famílias; classes III e IV entregam quedas mais emocionantes para jovens e adultos.',
  },
  {
    id: 'parapente',
    index: '06',
    category: 'ar',
    categoryLabel: 'Ar e céu',
    title: 'Voo duplo de parapente',
    tagline: 'Decolar da encosta com um piloto experiente e planar sobre o mar ou a montanha.',
    description:
      'Sem motor e sem barulho: apenas o vento e a vista panorâmica de praias, serras ou lagos alpinos. O piloto controla todo o voo e a decolagem acontece após alguns passos firmes na rampa.',
    image: '/src/assets/images/exp_guide_paragliding_1798157732114.jpg',
    imageCaption: 'Fig. 06 — Voo duplo de parapente ao pôr do sol sobre a costa montanhosa.',
    bestSeason: 'Meses secos com brisa estável',
    duration: '15 a 30 min no ar (1h30 total)',
    minAge: 'A partir de 12–14 anos (autorização)',
    intensity: 3,
    intensityLabel: 'Moderada',
    familyNote: 'Adolescentes costumam amar o voo duplo; verifique o limite mínimo de peso e autorização assinada pelos pais.',
    spots: [
      {
        place: 'Costa Amalfitana e Alpes',
        country: 'Itália',
        note: 'Falésias verdes, vilas costeiras e mar azul-turquesa sob os pés.',
      },
      {
        place: 'Queenstown',
        country: 'Nova Zelândia',
        note: 'Decolagem de montanha sobre o Lago Wakatipu.',
        slug: 'queenstown',
      },
      {
        place: 'Ölüdeniz',
        country: 'Turquia',
        note: 'Um dos voos mais famosos do mundo descendo até a Lagoa Azul.',
      },
      {
        place: 'Pedra Bonita (Rio de Janeiro)',
        country: 'Brasil',
        note: 'Vista direta para a Praia de São Conrado e Floresta da Tijuca.',
      },
    ],
    whatToBring: [
      'Tênis esportivo bem amarrado e confortável para correr na rampa',
      'Calça leve ou bermuda firme e corta-vento (esfria lá em cima)',
      'Óculos de sol presos com cordinha',
      'Evite levar objetos soltos nos bolsos sem zíper',
    ],
    safetyRules: [
      'Voe somente com piloto habilitado pela federação nacional e seguro de terceiro ativo.',
      'Respeite os limites de peso mínimo e máximo do equipamento.',
      'Não insista em decolar se o piloto cancelar por rajada ou virada de vento.',
      'Não consuma álcool antes do voo.',
    ],
    insiderTip:
      'Reserve para o período da manhã ou fim da tarde, quando a luz fica mais suave e o vento costuma oferecer um pouso ainda mais tranquilo.',
  },
  {
    id: 'paraquedas',
    index: '07',
    category: 'ar',
    categoryLabel: 'Ar e céu',
    title: 'Salto de paraquedas (Skydive)',
    tagline: 'Queda livre a 200 km/h sobre lagos alpinos, litorais ou ilhas icônicas.',
    description:
      'Conectado a um instrutor experiente em salto duplo (tandem), você salta de cerca de 3.000 a 4.500 metros de altitude. Após cerca de um minuto de pura adrenalina em queda livre, o velame abre e o retorno é panorâmico.',
    image: '/assets/destinations/queenstown.jpg',
    imageCaption: 'Fig. 07 — Queenstown, um dos cenários mais icônicos do mundo para skydive.',
    bestSeason: 'Ano inteiro (dias sem chuva e baixa nebulosidade)',
    duration: '2h a 3h no aeroporto de salto',
    minAge: 'A partir de 16 ou 18 anos (varia por país)',
    intensity: 5,
    intensityLabel: 'Extrema',
    familyNote: 'Recomendado apenas para adultos e jovens que atinjam idade e peso exigidos pela aviação local.',
    spots: [
      {
        place: 'Queenstown',
        country: 'Nova Zelândia',
        note: 'Queda livre com vista para montanhas nevadas e lagos glaciais.',
        slug: 'queenstown',
      },
      {
        place: 'Palm Jumeirah (Dubai)',
        country: 'Emirados Árabes',
        note: 'Vista aérea inconfundível sobre a ilha artificial em forma de palmeira.',
        slug: 'dubai',
      },
      {
        place: 'Boituva',
        country: 'Brasil',
        note: 'O maior centro de paraquedismo da América Latina.',
      },
    ],
    whatToBring: [
      'Roupa esportiva justa e tênis fechado sem ganchos metálicos',
      'Passaporte ou documento oficial com foto para o check-in aéreo',
      'Cabelo preso se for longo e nada de joias, relógios ou brincos soltos',
      'Energia: faça um café da manhã leve antes de sair',
    ],
    safetyRules: [
      'A maioria dos centros aplica limite de peso (geralmente entre 95 kg e 105 kg).',
      'Proibido mergulhar com cilindro nas 24h anteriores ao salto de paraquedas.',
      'Mantenha a postura "banana" (quadril para a frente) na saída do avião conforme treino.',
      'Câmeras próprias são proibidas em saltos tandem por risco de enrosco nas linhas.',
    ],
    insiderTip:
      'Escolha o pacote de vídeo com câmera no pulso do instrutor ou câmera externa apenas em dias de céu limpo — a emoção do rosto na saída do avião vale o registro.',
  },
  {
    id: 'trilhas',
    index: '08',
    category: 'terra',
    categoryLabel: 'Terra e 4x4',
    title: 'Trilhas e expedições de montanha',
    tagline: 'Caminhadas por lagos turquesa, florestas antigas e mirantes de tirar o fôlego.',
    description:
      'Desde trilhas autoguiadas de 1 hora com passarelas até travessias de vários dias por parques nacionais, caminhar é a forma mais autêntica de absorver a geografia, o silêncio e a fauna de cada país.',
    image: '/assets/destinations/banff-e-lago-louise.jpg',
    imageCaption: 'Fig. 08 — Lagos glaciais e trilhas alpinas em Banff, Canadá.',
    bestSeason: 'Primavera e outono local (climas amenos)',
    duration: '1h30 a travessias multi-dia',
    minAge: 'Todas as idades (trilhas leves)',
    intensity: 2,
    intensityLabel: 'Leve a intensa',
    familyNote: 'Parques nacionais costumam sinalizar claramente rotas acessíveis para carrinhos de bebê e crianças.',
    spots: [
      {
        place: 'Banff e Lago Louise',
        country: 'Canadá',
        note: 'Trilhas muito bem demarcadas ao redor de lagos de cor esmeralda.',
        slug: 'banff-e-lago-louise',
      },
      {
        place: 'Milford Sound',
        country: 'Nova Zelândia',
        note: 'Fiordes cercados por paredões verticais e cachoeiras permanentes.',
        slug: 'milford-sound',
      },
      {
        place: 'Santiago e Cajón del Maipo',
        country: 'Chile',
        note: 'Caminhadas curtas e reservatórios turquesa na Cordilheira dos Andes.',
        slug: 'santiago',
      },
    ],
    whatToBring: [
      'Bota ou tênis de trilha já amaciado (evite calçado novo na viagem)',
      'Mochila de ataque com no mínimo 1,5L de água, lanche leve e capa de chuva',
      'Mapas offline baixados antes de perder sinal de celular',
      'Lanterna pequena, apito e curativos para bolhas',
    ],
    safetyRules: [
      'Siga sempre o princípio "Leave No Trace": leve de volta todo o lixo produzido.',
      'Permaneça exclusivamente nas trilhas oficiais para não destruir vegetação frágil.',
      'Informe alguém do hotel ou recepção do parque sobre a rota e o horário previsto de retorno.',
      'Nunca alimente animais selvagens nem se aproxime para tirar fotos.',
    ],
    insiderTip:
      'Baixe a trilha offline em aplicativos como AllTrails ou Wikiloc ainda no Wi-Fi do hotel para consultar altitude, tempo estimado e desvios sem gastar dados.',
  },
  {
    id: 'safari',
    index: '09',
    category: 'terra',
    categoryLabel: 'Terra e 4x4',
    title: 'Safári fotográfico na vida selvagem',
    tagline: 'Manhãs na savana observando elefantes, leões e girafas em seu habitat natural.',
    description:
      'Em veículos abertos e acompanhado por rangers experientes, o safári acontece no nascer e no pôr do sol — quando os animais estão mais ativos e o calor diminui. É natureza pura em silêncio e respeito.',
    image: '/assets/destinations/parque-nacional-kruger.jpg',
    imageCaption: 'Fig. 09 — Safári fotográfico em área de preservação na África do Sul.',
    bestSeason: 'Maio a Setembro (estação seca, melhor visibilidade)',
    duration: '3h a 4h por saída (game drive)',
    minAge: 'A partir de 6 anos (em lodges padrão)',
    intensity: 1,
    intensityLabel: 'Contemplativa',
    familyNote: 'Existem reservas livres de malária na África do Sul ideais para famílias com crianças.',
    spots: [
      {
        place: 'Parque Nacional Kruger',
        country: 'África do Sul',
        note: 'Excelente infraestrutura para observar os "Big Five".',
        slug: 'parque-nacional-kruger',
      },
      {
        place: 'Serengeti',
        country: 'Tanzânia',
        note: 'Palco da Grande Migração anual pelas planícies abertas.',
        slug: 'serengeti',
      },
      {
        place: 'Cidade do Cabo (reservas próximas)',
        country: 'África do Sul',
        note: 'Fácil de combinar cidade, vinícolas e safári de 1 ou 2 noites.',
        slug: 'cidade-do-cabo',
      },
    ],
    whatToBring: [
      'Roupas em tons neutros (caqui, verde-oliva, bege) — evite neon e branco',
      'Casaco corta-vento para o amanhecer gelado no veículo aberto',
      'Binóculo leve, lente zoom e baterias extras',
      'Repelente de insetos e carteira internacional de vacinação quando exigida',
    ],
    safetyRules: [
      'Proibido ficar em pé, gritar ou sair do veículo fora das áreas cercadas de parada.',
      'Mantenha silêncio próximo aos predadores e desligue o flash da câmera.',
      'Nunca ofereça comida aos macacos ou outros animais nos acampamentos.',
      'Verifique com antecedência vacinas obrigatórias (ex: febre amarela) para cada país.',
    ],
    insiderTip:
      'Leve uma echarpe ou gola leve para proteger o rosto da poeira nas estradas de terra e combine duas saídas diárias (amanhecer e entardecer) para ver comportamentos distintos.',
  },
  {
    id: 'familia-roteiros',
    index: '10',
    category: 'familia',
    categoryLabel: 'Em família',
    title: 'Aventuras leves e roteiros em família',
    tagline: 'Natureza acessível, barcos panorâmicos, cultura interativa e ritmo confortável.',
    description:
      'Viajar com crianças, adolescentes ou avós fica muito mais leve quando o roteiro mistura descobertas visuais, paradas estratégicas para descanso e logísticas simples — sem maratonas exaustivas.',
    image: '/assets/destinations/foz-do-iguacu.jpg',
    imageCaption: 'Fig. 10 — Passarelas panorâmicas das Cataratas do Iguaçu, perfeitas para todas as idades.',
    bestSeason: 'Ano inteiro',
    duration: 'Roteiros de 4 a 10 dias',
    minAge: 'Todas as idades',
    intensity: 1,
    intensityLabel: 'Confortável',
    familyNote: 'Priorizamos deslocamentos curtos, hotéis bem localizados e atividades que divertem três gerações ao mesmo tempo.',
    spots: [
      {
        place: 'Foz do Iguaçu',
        country: 'Brasil',
        note: 'Passarelas acessíveis, Parque das Aves e passeio de barco opcional.',
        slug: 'foz-do-iguacu',
      },
      {
        place: 'Orlando',
        country: 'Estados Unidos',
        note: 'Parques temáticos, compras e hotéis equipados para famílias inteiras.',
        slug: 'orlando',
      },
      {
        place: 'Lisboa',
        country: 'Portugal',
        note: 'Bondinho histórico, Oceanário, castelos em Sintra e idioma facilitado.',
        slug: 'lisboa',
      },
      {
        place: 'Toronto e Niágara',
        country: 'Canadá',
        note: 'Barcos até as quedas, museus interativos e bairros seguros.',
        slug: 'toronto-e-niagara',
      },
    ],
    whatToBring: [
      'Pequeno kit farmácia com analgésico, curativos e receitas em inglês quando internacional',
      'Garrafas reutilizáveis, lanches fáceis e fones de ouvido para deslocamentos',
      'Cópias digitais de passaportes e autorizações de viagem de menor',
      'Casaco leve de chuva ou capa compacta na mochila do dia',
    ],
    safetyRules: [
      'Para viagens internacionais de menores sem um dos pais, leve autorização oficial autenticada.',
      'Combine sempre um "ponto de encontro" visível em parques e atrações cheias.',
      'Mantenha seguro viagem ativo com atendimento pediátrico em português.',
      'Intercale manhãs intensas com tardes livres ou retorno curto ao hotel.',
    ],
    insiderTip:
      'Regra de ouro em família: planeje no máximo duas grandes atrações por dia. O tempo sobrando para um sorvete ou um parque de bairro costuma render as melhores memórias.',
  },
];

export interface CountryAppGroup {
  purpose: string;
  apps: string[];
  note: string;
}

export interface CountryFieldGuide {
  id: string;
  name: string;
  region: string;
  currency: string;
  plug: string;
  language: string;
  bestTime: string;
  entryDocs: string;
  appGroups: CountryAppGroup[];
  rules: string[];
  etiquette: string[];
}

export const COUNTRY_FIELD_GUIDES: CountryFieldGuide[] = [
  {
    id: 'eua',
    name: 'Estados Unidos',
    region: 'América do Norte',
    currency: 'Dólar americano (USD)',
    plug: 'Tipo A/B (120V)',
    language: 'Inglês',
    bestTime: 'Abr–Jun e Set–Nov',
    entryDocs: 'Passaporte válido + visto B1/B2',
    appGroups: [
      {
        purpose: 'Transporte e rotas',
        apps: ['Uber', 'Lyft', 'Google Maps', 'Waze'],
        note: 'Compare preço entre Uber e Lyft antes de pedir, especialmente em aeroportos e parques.',
      },
      {
        purpose: 'Parques e ingressos',
        apps: ['My Disney Experience', 'Universal Orlando', 'Ticketmaster'],
        note: 'Essenciais para filas virtuais, horários de shows e mapa ao vivo.',
      },
      {
        purpose: 'Trilhas e clima',
        apps: ['AllTrails', 'NOAA Weather Radar'],
        note: 'Baixe mapas offline para parques nacionais e acompanhe chuvas rápidas na Flórida.',
      },
      {
        purpose: 'Alimentação e reservas',
        apps: ['OpenTable', 'Yelp', 'Apple/Google Wallet'],
        note: 'Pagamentos por aproximação funcionam em quase todos os lugares.',
      },
    ],
    rules: [
      'Gorjeta (tip) entre 18% e 22% é culturalmente obrigatória em restaurantes com serviço de mesa.',
      'Idade mínima para compra e consumo de álcool é 21 anos — leve passaporte ou carteira válida.',
      'Proibido dirigir sob efeito de álcool e parar em cruzamentos sem obedecer totalmente à placa "STOP".',
      'Cadeirinha infantil é obrigatória por lei (a faixa etária varia conforme o estado).',
    ],
    etiquette: [
      'Preços nas prateleiras não incluem o imposto estadual (sales tax), somado somente no caixa.',
      'Em escadas rolantes, mantenha a direita livre para quem está com pressa.',
    ],
  },
  {
    id: 'europa',
    name: 'Europa (Schengen)',
    region: 'Europa',
    currency: 'Euro (EUR) em maioria dos países',
    plug: 'Tipo C/F/J (220V–240V)',
    language: 'Varia por país',
    bestTime: 'Mai–Jun e Set–Out',
    entryDocs: 'Passaporte + seguro mínimo EUR 30.000',
    appGroups: [
      {
        purpose: 'Trens e deslocamentos',
        apps: ['Omio', 'Trainline', 'Citymapper', 'Bolt'],
        note: 'Citymapper é excelente em metrôs de Paris, Londres, Lisboa, Roma e Madri.',
      },
      {
        purpose: 'Restaurantes e cultura',
        apps: ['TheFork', 'GetYourGuide', 'Google Translate'],
        note: 'TheFork frequentemente oferece bons descontos e reservas em português.',
      },
      {
        purpose: 'Mapas e bagagem',
        apps: ['Google Maps Offline', 'Bounce'],
        note: 'Use o câmera-tradutor para cardápios e placas de estação.',
      },
    ],
    rules: [
      'Seguro viagem com cobertura mínima de 30.000 euros para saúde e repatriação é obrigatório.',
      'Valide sempre seu bilhete físico de trem ou bonde antes de embarcar — multas são aplicadas na hora.',
      'Em cidades históricas (ex: Roma, Veneza, Florença), é proibido sentar em fontes tombadas ou comer em degraus de monumentos.',
      'Para igrejas e catedrais, vista ombros e joelhos cobertos.',
    ],
    etiquette: [
      'Cumprimentar ao entrar em lojas e cafés ("Bonjour", "Buongiorno", "Bom dia") faz muita diferença.',
      'Bater o cartão por aproximação é aceito até em pequenos cafés e metrôs.',
    ],
  },
  {
    id: 'japao',
    name: 'Japão',
    region: 'Ásia',
    currency: 'Iene (JPY)',
    plug: 'Tipo A/B (100V)',
    language: 'Japonês',
    bestTime: 'Mar–Mai (cerejeiras) e Out–Nov (outono)',
    entryDocs: 'Passaporte válido (isenção de visto turismo p/ brasileiros até 90 dias)',
    appGroups: [
      {
        purpose: 'Trens e metrô',
        apps: ['Google Maps', 'Navitime Japan Travel', 'Suica/Pasmo Digital'],
        note: 'Adicione o cartão Suica na Apple Wallet para pagar metrô e lojas de conveniência.',
      },
      {
        purpose: 'Tradução e reservas',
        apps: ['Google Translate', 'Tabelog', 'Klook'],
        note: 'Use a tradução por câmera para ingredientes, embalagens e máquinas de bilhete.',
      },
      {
        purpose: 'Táxi e clima',
        apps: ['GO Taxi', 'Japan Official Travel'],
        note: 'Uber funciona integrado aos táxis locais em grandes cidades.',
      },
    ],
    rules: [
      'Falar ao telefone ou ouvir áudio sem fone dentro de trens e metrôs é mal visto e evitado por todos.',
      'Não existem lixeiras facilmente nas ruas — carregue uma sacolinha para descartar no hotel ou loja de conveniência.',
      'Tire os sapatos em templos, ryokans e provadores sinalizados; nunca use os chinelos do banheiro em outro cômodo.',
      'Não se dá gorjeta no Japão — deixar dinheiro extra na mesa pode gerar constrangimento.',
    ],
    etiquette: [
      'Evite comer ou beber enquanto caminha pela rua; consuma próximo ao local da compra.',
      'Carregue um pouco de dinheiro em espécie para santuários, feiras e pequenos restaurantes.',
    ],
  },
  {
    id: 'emirados',
    name: 'Emirados Árabes (Dubai)',
    region: 'Oriente Médio',
    currency: 'Dirham (AED)',
    plug: 'Tipo G (220V–240V)',
    language: 'Árabe (inglês amplamente falado)',
    bestTime: 'Novembro a Março',
    entryDocs: 'Passaporte válido (mínimo 6 meses)',
    appGroups: [
      {
        purpose: 'Mobilidade urbana',
        apps: ['Careem', 'Uber', 'RTA Dubai'],
        note: 'Careem é o app mais usado para táxis, corridas executivas e até entrega de comida.',
      },
      {
        purpose: 'Ingressos e benefícios',
        apps: ['Visit Dubai', 'The Entertainer', 'WhatsApp'],
        note: 'The Entertainer oferece cupons 2-por-1 em restaurantes e passeios.',
      },
      {
        purpose: 'Mapas',
        apps: ['Google Maps', 'Waze'],
        note: 'Úteis para orientar motoristas entre condomínios e shoppings gigantes.',
      },
    ],
    rules: [
      'Tolerância zero para direção sob álcool e bebidas permitidas apenas em hotéis e restaurantes licenciados.',
      'Respeite dress code modesto em mesquitas (braços, pernas e cabeça cobertos para mulheres em Abu Dhabi).',
      'Não fotografe pessoas locais ou prédios governamentais sem permissão.',
      'Demonstrações públicas intensas de afeto e gestos ofensivos podem resultar em multa severa.',
    ],
    etiquette: [
      'Chamadas de voz por alguns apps sofrem restrições locais; prefira mensagens ou planos específicos.',
      'Entre maio e setembro o calor é extremo — prefira experiências internas e deserto ao anoitecer.',
    ],
  },
  {
    id: 'argentina',
    name: 'Argentina',
    region: 'América do Sul',
    currency: 'Peso argentino (ARS)',
    plug: 'Tipo I (220V)',
    language: 'Espanhol',
    bestTime: 'Jun–Set (neve) · Set–Nov (Buenos Aires)',
    entryDocs: 'RG recente (em bom estado) ou passaporte',
    appGroups: [
      {
        purpose: 'Mobilidade',
        apps: ['Uber', 'Cabify', 'DiDi', 'Google Maps'],
        note: 'Cabify costuma ter excelente aceitação em Buenos Aires.',
      },
      {
        purpose: 'Restaurantes e delivery',
        apps: ['PedidosYa', 'Mesa24/7'],
        note: 'Ótimos para reservar parrillas concorridas com antecedência.',
      },
      {
        purpose: 'Neve e clima',
        apps: ['Windguru', 'Cerro Catedral Oficial'],
        note: 'Confira abertura de meios de elevação e vento antes de subir a montanha.',
      },
    ],
    rules: [
      'RG precisa ter menos de 10 anos de emissão e foto nítida; CNH não substitui documento de imigração.',
      'Em estradas e parques nacionais de montanha, correntes para pneus podem ser exigidas no inverno.',
      'Para viagens com menores de 18 anos, regras de autorização de pais são rigorosamente fiscalizadas.',
      'Respeite horários de funcionamento — muitos restaurantes só abrem para jantar após 20h.',
    ],
    etiquette: [
      'Gorjeta (propina) gira em torno de 10% nos restaurantes e é bem-vinda em espécie.',
      'Cartões internacionais com câmbio favorável facilitam muito o dia a dia.',
    ],
  },
  {
    id: 'chile',
    name: 'Chile',
    region: 'América do Sul',
    currency: 'Peso chileno (CLP)',
    plug: 'Tipo C/L (220V)',
    language: 'Espanhol',
    bestTime: 'Jun–Set (neve) · Out–Abr (Atacama/Patagônia)',
    entryDocs: 'RG recente ou passaporte',
    appGroups: [
      {
        purpose: 'Transporte',
        apps: ['Uber', 'Cabify', 'Red Movilidad', 'Google Maps'],
        note: 'Use cartão Bip! ou app oficial para circular no metrô de Santiago.',
      },
      {
        purpose: 'Trilhas e passeios',
        apps: ['AllTrails', 'Windy', 'Maps.me'],
        note: 'Essencial no Atacama e Patagônia onde o sinal oscila muito.',
      },
      {
        purpose: 'Delivery e reservas',
        apps: ['PedidosYa', 'Mesa24/7'],
        note: 'Reservar vinícolas com antecedência garante horários de degustação.',
      },
    ],
    rules: [
      'Declaração jurada da alfândega (SAG): proibido entrar com frutas, mel, carnes, sementes ou produtos artesanais de madeira sem declarar.',
      'No Atacama, hidrate-se o dobro nos dois primeiros dias para evitar mal de altitude.',
      'Em parques nacionais chilenos, é proibido fazer fogueiras ou acampar fora de áreas credenciadas.',
      'Beber álcool em vias públicas é proibido e passível de multa.',
    ],
    etiquette: [
      'Ao pagar no restaurante, costuma-se sugerir 10% de gorjeta ("propina") diretamente na maquininha.',
      'Carregue um hidratante labial e soro fisiológico para o clima seco de altitude.',
    ],
  },
  {
    id: 'turquia',
    name: 'Turquia',
    region: 'Europa / Ásia',
    currency: 'Lira turca (TRY)',
    plug: 'Tipo C/F (220V)',
    language: 'Turco',
    bestTime: 'Abr–Jun e Set–Out',
    entryDocs: 'Passaporte válido (isenção de visto turismo p/ brasileiros)',
    appGroups: [
      {
        purpose: 'Táxis e transporte',
        apps: ['BiTaksi', 'Uber', 'Moovit'],
        note: 'BiTaksi e Uber ajudam a evitar cobranças fora do taxímetro em Istambul.',
      },
      {
        purpose: 'Tradução e compras',
        apps: ['Google Translate', 'Google Maps'],
        note: 'Excelente para ler placas e negociar com tranquilidade no Grande Bazar.',
      },
    ],
    rules: [
      'Em mesquitas ativas, retire os sapatos, mantenha voz baixa e vista roupas discretas; mulheres usam lenço na cabeça.',
      'Evite agendar voos internos muito apertados logo após o passeio de balão na Capadócia.',
      'Confirme sempre o valor fechado ou exija taxímetro ligado antes de entrar em qualquer táxi de rua.',
      'Não fotografe áreas militares ou de fronteira.',
    ],
    etiquette: [
      'Aceitar um chá de maçã ou chá preto turco em lojas não obriga a compra — faz parte da hospitalidade.',
      'Use o cartão Istanbulkart no metrô, bonde e balsa entre Europa e Ásia.',
    ],
  },
  {
    id: 'africa-do-sul',
    name: 'África do Sul',
    region: 'África',
    currency: 'Rand sul-africano (ZAR)',
    plug: 'Tipo M/D/N (230V)',
    language: 'Inglês (entre 11 oficiais)',
    bestTime: 'Set–Nov e Abr–Mai (safari: Mai–Set)',
    entryDocs: 'Passaporte válido + CIVP (febre amarela)',
    appGroups: [
      {
        purpose: 'Transporte seguro',
        apps: ['Uber', 'Bolt', 'Google Maps'],
        note: 'Evite caminhar por regiões isoladas à noite — use Uber/Bolt porta a porta.',
      },
      {
        purpose: 'Reservas e trilhas',
        apps: ['Dineplan', 'AllTrails', 'Windy'],
        note: 'Windy ajuda a saber o melhor dia de visibilidade para subir a Table Mountain.',
      },
    ],
    rules: [
      'Certificado Internacional de Vacinação contra Febre Amarela (CIVP) é obrigatório para viajantes saindo do Brasil (tomar 10+ dias antes).',
      'Mão inglesa: caso alugue carro, atenção redobrada nas rotatórias e ao virar à direita.',
      'Não leve drones para dentro de parques nacionais e reservas de safári (é estritamente proibido).',
      'Compre um adaptador específico Tipo M (3 pinos grandes redondos) ou confira se o hotel oferece.',
    ],
    etiquette: [
      'Gorjetas de 10% a 15% em restaurantes e para rangers/guias de safári são parte da cultura local.',
      'Em parques urbanos com babuínos, nunca abra sacolas de comida ou deixe janelas do carro abertas.',
    ],
  },
];

export interface FamilyPlaybookItem {
  index: string;
  stage: string;
  title: string;
  description: string;
  picks: string[];
  image: string;
  imageAlt: string;
}

export const FAMILY_PLAYBOOK: FamilyPlaybookItem[] = [
  {
    index: '01',
    stage: '0 a 5 anos',
    title: 'Ritmo leve e descobertas sensoriais',
    description:
      'Priorize hotéis perto das atrações, voos mais diretos ou com conexão confortável, passeios curtos pela manhã e pausas de descanso à tarde.',
    picks: ['Foz do Iguaçu', 'Gramado', 'Orlando', 'Lisboa'],
    image: '/assets/destinations/gramado.jpg',
    imageAlt: 'Gramado, destino acolhedor para famílias com crianças pequenas',
  },
  {
    index: '02',
    stage: '6 a 12 anos',
    title: 'Primeiras grandes aventuras juntos',
    description:
      'A melhor fase para apresentar trilhas curtas, parques aquáticos, barcos panorâmicos, snorkeling raso e contato respeitoso com animais.',
    picks: ['Fernando de Noronha', 'Bariloche (iniciação na neve)', 'Toronto e Niágara'],
    image: '/assets/destinations/fernando-de-noronha.jpg',
    imageAlt: 'Fernando de Noronha, águas claras ideais para primeiras descobertas',
  },
  {
    index: '03',
    stage: 'Adolescentes',
    title: 'Adrenalina, cultura e liberdade guiada',
    description:
      'Combine dias de ação (rafting, parapente, dunas 4x4 ou pistas de esqui) com cidades vibrantes, gastronomia e bairros cheios de personalidade.',
    picks: ['Queenstown', 'Dubai', 'Tóquio', 'Nova York'],
    image: '/assets/destinations/toquio.jpg',
    imageAlt: 'Tóquio iluminada, experiência vibrante para adolescentes e jovens',
  },
  {
    index: '04',
    stage: 'Multigeracional (avós e netos)',
    title: 'Conforto, história e paisagens fáceis',
    description:
      'Roteiros com acessibilidade, transfers privativos, trens panorâmicos e experiências compartilháveis onde ninguém fica sobrecarregado.',
    picks: ['Paris', 'Roma', 'Banff (mirantes)', 'Lisboa'],
    image: '/assets/destinations/paris.jpg',
    imageAlt: 'Paris, destino clássico e acessível para viagens multigeracionais',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const ADVENTURE_CHECKLIST: ChecklistItem[] = [
  {
    id: 'seguro-esportes',
    label: 'Seguro viagem com cobertura para esportes',
    detail: 'Verifique se esqui, mergulho, rafting ou 4x4 estão cobertos na apólice.',
  },
  {
    id: 'apps-offline',
    label: 'Aplicativos e mapas offline baixados',
    detail: 'Baixe o mapa da região no Google Maps / AllTrails e o tradutor no Wi-Fi.',
  },
  {
    id: 'documentos-vacinas',
    label: 'Passaporte, vistos e vacinas verificados',
    detail: 'Validade mínima de 6 meses e CIVP de febre amarela quando exigido.',
  },
  {
    id: 'esim-internet',
    label: 'Chip internacional (eSIM) ou roaming ativo',
    detail: 'Essencial para Uber, ingressos digitais, bancos e localização em tempo real.',
  },
  {
    id: 'adaptador-energia',
    label: 'Adaptador universal de tomada e powerbank',
    detail: 'Lembre-se de pinos específicos como Tipo G (Dubai) ou Tipo M (África do Sul).',
  },
  {
    id: 'autorizacao-menor',
    label: 'Autorização de menor (se viajar sem um dos pais)',
    detail: 'Documento com firma reconhecida exigido na polícia federal em voos internacionais.',
  },
  {
    id: 'regras-bagagem',
    label: 'Regras alfandegárias e líquidos conferidos',
    detail: 'Evite multas com alimentos frescos (ex: Chile/Austrália) e remédios sem receita.',
  },
  {
    id: 'intervalo-mergulho',
    label: 'Margem de 24h entre mergulho e voo',
    detail: 'Planeje o mergulho de cilindro no começo da viagem por segurança.',
  },
];
