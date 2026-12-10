export const INTEREST_FORM_URL = 'https://forms.gle/tWheNLZFRnBKjeaA9';

export interface ResidenceTypology {
  id: string;
  tabLabel: string;
  title: string;
  area: string;
  suites: string;
  parking: string;
  startingPrice: string;
  sunOrientation: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  dimensions: string;
  src: string;
  alt: string;
  aspect: 'wide' | 'standard';
}

export interface AmenityItem {
  number: string;
  title: string;
  areaInfo: string;
  description: string;
}

export interface ProximityMetric {
  distance: string;
  place: string;
  category: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_facade_twilight_1796922076431.jpg',
  alt: 'Fachada contemporânea do Vértice Jardins ao entardecer com brises de cedro, concreto aparente e varandas envidraçadas',
};

export const KEY_SPECS = [
  { value: '92 a 184 m²', label: 'Área privativa' },
  { value: '2 e 3 suítes', label: 'Plantas personalizáveis' },
  { value: '2 a 3 vagas', label: 'Garagem com tomada EV' },
  { value: 'Nov / 2027', label: 'Previsão de entrega' },
];

export const RESIDENCE_TYPOLOGIES: ResidenceTypology[] = [
  {
    id: 'residencia-92',
    tabLabel: 'Residência 92 m²',
    title: 'Apartamento 2 Suítes com Terraço Integrado',
    area: '92 m²',
    suites: '2 suítes',
    parking: '2 vagas determinadas',
    startingPrice: 'R$ 1.890.000',
    sunOrientation: 'Face Norte · Sol da manhã e tarde',
    summary:
      'Planta de fluxo contínuo que integra sala de estar, cozinha americana e varanda gourmet nivelada sem degraus, com caixilhos piso-teto acústicos.',
    highlights: [
      'Living integrado com pé-direito livre de 2,85 m',
      'Infraestrutura completa para automação e ar-condicionado VRF',
      'Lavabo social e área de serviço ventilada separada da cozinha',
      'Persianas motorizadas blackout nos dormitórios',
    ],
    image: '/src/assets/images/gourmet_balcony_view_1796922078666.jpg',
    imageAlt: 'Terraço gourmet integrado à cozinha com ilha em mármore e vista arborizada',
  },
  {
    id: 'tipo-134',
    tabLabel: 'Apartamento Tipo 134 m²',
    title: 'Residência 3 Suítes com Living Panorâmico',
    area: '134 m²',
    suites: '3 suítes',
    parking: '2 vagas + depósito',
    startingPrice: 'R$ 2.740.000',
    sunOrientation: 'Face Leste / Norte · Ventilação cruzada',
    summary:
      'Elevador privativo com hall social exclusivo, amplo estar em L voltado para a copa das árvores dos Jardins e suíte máster com closet independente.',
    highlights: [
      'Hall social privativo com controle biométrico no elevador',
      'Suíte máster de 28 m² com banheiro em mármore e cuba dupla',
      'Cozinha gourmet com ilha central e despensa dedicada',
      'Tratamento acústico entre lajes e tubulações silenciosas',
    ],
    image: '/src/assets/images/living_room_panoramic_1796922076895.jpg',
    imageAlt: 'Sala de estar ampla com janelas do piso ao teto, piso em travertino e marcenaria em carvalho',
  },
  {
    id: 'duplex-184',
    tabLabel: 'Cobertura Duplex 184 m²',
    title: 'Cobertura 3 Suítes com Terraço Descoberto',
    area: '184 m²',
    suites: '3 suítes + escritório',
    parking: '3 vagas + depósito',
    startingPrice: 'R$ 4.150.000',
    sunOrientation: 'Vista 270° · Pavimentos 14º e 15º',
    summary:
      'Unidades exclusivas nos dois últimos pavimentos com pé-direito duplo no living, escada escultural em concreto e deck privativo preparado para spa.',
    highlights: [
      'Pé-direito duplo de 5,60 m na sala de estar principal',
      'Terraço descoberto de 42 m² com infraestrutura para spa aquecido',
      'Escritório reservado no pavimento superior com iluminação zenital',
      '3 vagas cobertas próximas ao elevador social com carregador rápido',
    ],
    image: '/src/assets/images/master_suite_interior_1796922077342.jpg',
    imageAlt: 'Suíte máster ampla com piso em carvalho europeu, painel em nogueira e cortinas de linho',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'living',
    title: 'Living Panorâmico',
    caption: 'Esquadrias piso-teto com vidro duplo laminado e piso em travertino levigado.',
    dimensions: 'Unidade 134 m²',
    src: '/src/assets/images/living_room_panoramic_1796922076895.jpg',
    alt: 'Sala de estar moderna com janelas panorâmicas e móveis de linha minimalista',
    aspect: 'wide',
  },
  {
    id: 'gourmet',
    title: 'Terraço & Cozinha Gourmet',
    caption: 'Integração total sem trilho aparente entre a ilha em mármore e a varanda.',
    dimensions: 'Churrasqueira a gás',
    src: '/src/assets/images/gourmet_balcony_view_1796922078666.jpg',
    alt: 'Cozinha integrada ao terraço gourmet com mesa de madeira e portas abertas',
    aspect: 'standard',
  },
  {
    id: 'suite',
    title: 'Suíte Máster Silenciosa',
    caption: 'Assoalho em carvalho europeu e marcenaria acústica em nogueira natural.',
    dimensions: 'Atenuação 42 dB',
    src: '/src/assets/images/master_suite_interior_1796922077342.jpg',
    alt: 'Quarto suíte máster com cama ampla, painel em madeira escura e luz natural difusa',
    aspect: 'standard',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    number: '01.',
    title: 'Piscina Rooftop com Borda Infinita',
    areaInfo: '16º pavimento · Raia de 20 m climatizada',
    description:
      'Deck em madeira cumaru voltado para o horizonte verde dos Jardins, com tratamento por ozônio e vestiários privativos.',
  },
  {
    number: '02.',
    title: 'Lobby Pé-Direito Duplo e Concierge',
    areaInfo: 'Térreo · Controle de acesso 24h e delivery refrigerado',
    description:
      'Recepção monolítica em pedra travertino, brises em carvalho natural e clausura segura para veículos e pedestres.',
  },
  {
    number: '03.',
    title: 'Academia e Spa Privativo',
    areaInfo: 'Mezanino · 180 m² equipados',
    description:
      'Estação completa de musculação e cardio com vista para o jardim vertical, além de sauna úmida e sala de massagem.',
  },
  {
    number: '04.',
    title: 'Coworking e Lounge Acústico',
    areaInfo: 'Mezanino · Salas de reunião reserváveis',
    description:
      'Cabines individuais com isolamento sonoro, internet de fibra redundante e terraço de apoio para encontros profissionais.',
  },
];

export const AMENITY_IMAGES = {
  pool: {
    src: '/src/assets/images/rooftop_infinity_pool_1796922078531.jpg',
    alt: 'Piscina rooftop com borda infinita e espreguiçadeiras em deck de madeira ao entardecer',
  },
  lobby: {
    src: '/src/assets/images/architectural_lobby_1796922078850.jpg',
    alt: 'Lobby residencial com pé-direito duplo, paredes em concreto aparente e recepção em travertino',
  },
};

export const PROXIMITY_METRICS: ProximityMetric[] = [
  { distance: '350 m', place: 'Estação Oscar Freire (Linha 4-Amarela)', category: 'Mobilidade' },
  { distance: '250 m', place: 'Clube Athletico Paulistano', category: 'Esporte e lazer' },
  { distance: '4 min', place: 'Parque Ibirapuera (Portão 9)', category: 'Área verde' },
  { distance: '6 min', place: 'Avenida Paulista e MASP', category: 'Cultura e negócios' },
];

export const TESTIMONIALS = [
  {
    quote:
      'A planta de 134 m² resolveu o que buscávamos há dois anos nos Jardins: sala realmente ampla sem pilares internos, cozinha iluminada e vaga com ponto elétrico já previsto em escritura.',
    author: 'Henrique Vasconcelos',
    role: 'Comprador da unidade 92 · Diretor Financeiro',
  },
  {
    quote:
      'Projetamos o Vértice com brises móveis de cedro e laje protendida para garantir silêncio térmico e liberdade total para quem deseja adaptar os ambientes ao longo da vida.',
    author: 'Arq. Camila Nogueira',
    role: 'Sócia-fundadora · Nogueira & Bastos Arquitetura',
  },
];
