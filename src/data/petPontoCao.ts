export const BUSINESS_INFO = {
  name: 'PET PONTO CÃO',
  tagline: 'Amor, carinho e cuidado para quem faz parte da sua família.',
  phoneDisplay: '(45) 99929-5866',
  phoneRaw: '5545999295866',
  addressLine: 'Av. Mal. Lott, 414-298, Centro',
  cityState: 'Cafelândia - PR',
  cep: 'CEP 85415-000',
  fullAddress: 'Av. Mal. Lott, 414-298, Centro, Cafelândia - PR, CEP 85415-000',
  rating: '4,9',
  ratingMax: '5',
  reviewCount: 45,
} as const;

export const WHATSAPP_MESSAGES = {
  banho:
    'Olá! Vim pelo site do Pet Ponto Cão e gostaria de agendar somente um banho para meu pet. Poderiam me informar os horários disponíveis?',
  banhoETosa:
    'Olá! Vim pelo site do Pet Ponto Cão e gostaria de agendar banho e tosa para meu pet. Poderiam me informar os horários disponíveis?',
  petShop:
    'Olá! Vim pelo site do Pet Ponto Cão e gostaria de consultar produtos e acessórios disponíveis no pet shop.',
  geral:
    'Olá! Vim pelo site do Pet Ponto Cão e gostaria de mais informações sobre atendimento e horários disponíveis.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const GOOGLE_MAPS_LINKS = {
  embed:
    'https://maps.google.com/maps?q=Av.+Mal.+Lott,+414-298,+Centro,+Cafel%C3%A2ndia+-+PR,+85415-000,+Brasil&t=&z=16&ie=UTF8&iwloc=&output=embed',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Av.+Mal.+Lott,+414-298,+Centro,+Cafel%C3%A2ndia+-+PR,+85415-000,+Brasil',
  reviews:
    'https://www.google.com/search?q=Pet+Ponto+C%C3%A3o+Cafel%C3%A2ndia+PR+avalia%C3%A7%C3%B5es',
} as const;

export const GENERATED_IMAGES = {
  heroDog: '/src/assets/images/hero_pet_groomed_1798075821603.jpg',
  serviceBanho: '/src/assets/images/service_banho_1798075824182.jpg',
  serviceBanhoETosa: '/src/assets/images/service_banho_tosa_1798075823873.jpg',
  servicePetShop: '/src/assets/images/service_pet_shop_1798075822999.jpg',
  galleryKitten: '/src/assets/images/gallery_kitten_clean_1798075824912.jpg',
  galleryCare: '/src/assets/images/gallery_grooming_care_1798075825151.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'banho',
    number: '01',
    title: 'Banho',
    description:
      'Um banho especial para deixar seu pet limpinho, cheiroso e confortável.',
    ctaLabel: 'Agendar banho',
    whatsappMessage: WHATSAPP_MESSAGES.banho,
    image: GENERATED_IMAGES.serviceBanho,
    imageAlt: 'Cachorro feliz tomando banho com espuma em ambiente acolhedor e limpo',
  },
  {
    id: 'banho-e-tosa',
    number: '02',
    title: 'Banho e Tosa',
    description:
      'Cuidado e capricho para manter seu pet bonito e bem cuidado.',
    ctaLabel: 'Agendar banho e tosa',
    whatsappMessage: WHATSAPP_MESSAGES.banhoETosa,
    image: GENERATED_IMAGES.serviceBanhoETosa,
    imageAlt: 'Cachorro Shih Tzu com pelo bem aparado e acabamento delicado',
  },
  {
    id: 'pet-shop',
    number: '03',
    title: 'Pet Shop',
    description:
      'Produtos e acessórios para ajudar a cuidar ainda melhor do seu companheiro.',
    ctaLabel: 'Consultar pelo WhatsApp',
    whatsappMessage: WHATSAPP_MESSAGES.petShop,
    image: GENERATED_IMAGES.servicePetShop,
    imageAlt: 'Prateleiras organizadas com acessórios, coleiras, tigelas e brinquedos para pets',
  },
];

export interface DifferentialItem {
  id: string;
  title: string;
  icon: 'heart' | 'handshake' | 'leaf' | 'shield';
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'atendimento',
    title: 'Atendimento atencioso.',
    icon: 'handshake',
  },
  {
    id: 'carinho',
    title: 'Carinho e cuidado com os animais.',
    icon: 'heart',
  },
  {
    id: 'ambiente',
    title: 'Ambiente agradável.',
    icon: 'leaf',
  },
  {
    id: 'bem-estar',
    title: 'Compromisso com o bem-estar do seu pet.',
    icon: 'shield',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'hero-pos-banho',
    src: GENERATED_IMAGES.heroDog,
    alt: 'Cachorro recém-saído do banho e tosa com pelagem macia e limpa',
    caption: 'Pelagem macia e bem cuidada após o atendimento',
    category: 'Pós-banho',
  },
  {
    id: 'filhote-carinho',
    src: GENERATED_IMAGES.galleryCare,
    alt: 'Profissional escovando e secando delicadamente um filhote de Golden Retriever',
    caption: 'Delicadeza em cada etapa da secagem e escovação',
    category: 'Cuidado profissional',
  },
  {
    id: 'gatinho-cuidado',
    src: GENERATED_IMAGES.galleryKitten,
    alt: 'Gatinho branco e caramelo bem escovado descansando em toalha clara',
    caption: 'Tranquilidade e atenção também para os felinos',
    category: 'Felinos',
  },
  {
    id: 'momento-banho',
    src: GENERATED_IMAGES.serviceBanho,
    alt: 'Spitz alemão branco em um banho tranquilo com espuma',
    caption: 'Conforto e higiene durante o banho',
    category: 'Banho',
  },
  {
    id: 'tosa-capricho',
    src: GENERATED_IMAGES.serviceBanhoETosa,
    alt: 'Shih Tzu após banho e tosa com acabamento limpo e harmonioso',
    caption: 'Acabamento delicado respeitando cada pelagem',
    category: 'Banho e Tosa',
  },
  {
    id: 'acessorios-pet',
    src: GENERATED_IMAGES.servicePetShop,
    alt: 'Exposição de comedouros, coleiras, brinquedos de corda e petiscos para pets',
    caption: 'Itens e acessórios pensados para o dia a dia do seu pet',
    category: 'Pet Shop',
  },
];

export interface OpeningHour {
  dayIndex: number;
  day: string;
  hours: string;
  isClosed?: boolean;
}

export const OPENING_HOURS: OpeningHour[] = [
  { dayIndex: 1, day: 'Segunda-feira', hours: '08h às 18h' },
  { dayIndex: 2, day: 'Terça-feira', hours: '08h às 18h' },
  { dayIndex: 3, day: 'Quarta-feira', hours: '08h às 18h' },
  { dayIndex: 4, day: 'Quinta-feira', hours: '08h às 18h' },
  { dayIndex: 5, day: 'Sexta-feira', hours: '08h às 18h' },
  { dayIndex: 6, day: 'Sábado', hours: '08h às 12h' },
  { dayIndex: 0, day: 'Domingo', hours: 'Fechado', isClosed: true },
];

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Localização', href: '#localizacao' },
] as const;
