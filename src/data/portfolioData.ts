export type PortfolioCategory =
  | 'All'
  | 'Modelling & Fashion'
  | 'Commercial & Brand Campaigns'
  | 'On-Camera & UGC'
  | 'Personal Branding & Creative Work';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  note?: string;
}

export interface ProjectItem {
  brand: string;
  work: string;
}

export interface PortfolioMediaItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  mediaType: 'image' | 'video';
  src: string;
}

export interface BrandLogoItem {
  name: string;
  src: string;
}

export const CONTACT_INFO = {
  name: 'Tanmay Thakkar',
  location: 'Vadodara, Gujarat, India',
  email: 'thakkartanmay2020@gmail.com',
  instagram: 'https://www.instagram.com/_tanmaythakkar/',
  whatsappDisplay: '+91 75738 02295',
  whatsappUrl:
    'https://wa.me/917573800295?text=Hi%20Tanmay%21%20I%20came%20across%20your%20website%20and%20would%20like%20to%20discuss%20a%20potential%20collaboration.',
};

export const HERO_PHOTOS = {
  main: {
    src: '/Photos/IMG-20260606-WA0237.jpg.jpeg',
    alt: 'Tanmay Thakkar main portrait',
    label: 'Main Portrait',
  },
  pinned: [
    { src: '/Photos/IMG_20251224_222754.jpg.jpeg', alt: 'Tanmay Thakkar shoot 1', label: 'Photo 1' },
    { src: '/Photos/IMG-20260221-WA0025.jpg.jpeg', alt: 'Tanmay Thakkar shoot 2', label: 'Photo 2' },
    { src: '/Photos/motion_photo_5266929078872642692.jpg.jpeg', alt: 'Tanmay Thakkar shoot 3', label: 'Photo 3' },
    { src: '/Photos/IMG-20260607-WA0312.jpg.jpeg', alt: 'Tanmay Thakkar shoot 4', label: 'Photo 4' },
    { src: '/Photos/IMG-20260924-WA0014.jpg.jpeg', alt: 'Tanmay Thakkar shoot 5', label: 'Photo 5' },
  ],
};

export const ABOUT_PHOTO = '/Photos/IMG-20260607-WA0312.jpg.jpeg';
export const BEYOND_PHOTOS = [
  '/Photos/IMG_20251224_222754.jpg.jpeg',
  '/Photos/motion_photo_5266929078872642692.jpg.jpeg',
];

export const BRAND_LOGOS: BrandLogoItem[] = [
  { name: 'THE POCCA', src: '/LOGOS/thepocca.jpg' },
  { name: 'Brand 1', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.45.59 PM.jpeg' },
  { name: 'Brand 2', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.47.23 PM.jpeg' },
  { name: 'Brand 3', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.48.26 PM.jpeg' },
  { name: 'Brand 4', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.50.01 PM.jpeg' },
  { name: 'Brand 5', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.52.12 PM.jpeg' },
  { name: 'Brand 6', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.52.45 PM.jpeg' },
  { name: 'Brand 7', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.54.13 PM.jpeg' },
  { name: 'Brand 8', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.54.53 PM.jpeg' },
  { name: 'Brand 9', src: '/LOGOS/WhatsApp Image 2026-12-08 at 4.57.10 PM.jpeg' },
  { name: 'Brand 10', src: '/LOGOS/WhatsApp Image 2026-12-08 at 5.05.54 PM.jpeg' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Personal Branding & Content Strategy',
    description:
      'Building distinct identities through positioning, creative strategy, and content execution.',
  },
  {
    number: '02',
    title: 'Modelling, UGC & Brand Campaigns',
    description:
      'Bringing brands to life through modelling, UGC videos, advertisements, and promotional shoots.',
  },
  {
    number: '03',
    title: 'Acting, Hosting & Collaborations',
    description:
      'Commercial acting, event hosting, anchoring, and creative storytelling.',
    note: 'Hosting & anchoring available as a secondary capability.',
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  { brand: 'THE POCCA', work: 'Fashion & lifestyle brand campaign' },
  { brand: 'Diya Designs, Vadodara', work: 'Ethnic wear modelling and brand shoot' },
  { brand: 'RCA Audio', work: 'Music, audio and studio promotional content' },
  { brand: 'Career Craft Consultants (CCC)', work: 'Foreign education promotional videos' },
  { brand: 'Global Clients, Vadodara', work: 'Visa and foreign education promotional shoots' },
  { brand: 'Easy Cater', work: 'Commercial advertisement for a food delivery app' },
];

export const BTS_VIDEOS = [
  {
    id: 'bts-1',
    title: 'On Set & Camera Prep',
    description: 'Raw moments between takes, lighting checks, and creative direction.',
    src: '/Videos/BTS.mp4',
  },
  {
    id: 'bts-2',
    title: 'Shoot Day Energy',
    description: 'Behind the lens with the crew during brand campaign production.',
    src: '/Videos/BTS2.mp4',
  },
];

export const PORTFOLIO_ITEMS: PortfolioMediaItem[] = [
  {
    id: 'diya-designs',
    title: 'Diya Designs Campaign',
    category: 'Modelling & Fashion',
    description: 'Ethnic wear modelling and editorial brand film in Vadodara.',
    mediaType: 'video',
    src: '/Videos/dIYA dESIGNS.mp4',
  },
  {
    id: 'easy-cater',
    title: 'Easy Cater Commercial',
    category: 'On-Camera & UGC',
    description: 'Commercial advertisement for a food delivery app.',
    mediaType: 'video',
    src: '/Videos/Easy Cater.mp4',
  },
  {
    id: 'junohub-collective',
    title: 'JunoHub Creative Collective',
    category: 'Personal Branding & Creative Work',
    description: 'Growth, marketing strategy, and creative collective storytelling.',
    mediaType: 'video',
    src: '/Videos/JunoHub.mp4',
  },
  {
    id: 'acao-campaign',
    title: 'ACAO Brand Campaign',
    category: 'Commercial & Brand Campaigns',
    description: 'Commercial campaign production and on-camera representation.',
    mediaType: 'video',
    src: '/Videos/ACAO.MP4',
  },
  {
    id: 'the-pocca',
    title: 'THE POCCA Campaign',
    category: 'Modelling & Fashion',
    description: 'Fashion and lifestyle brand film — Designed for real life.',
    mediaType: 'video',
    src: '/Videos/THE pocca.mp4',
  },
];

export const COLLABORATION_TYPES = [
  'Personal branding',
  'Modelling and fashion shoots',
  'UGC and brand content',
  'Acting and commercial campaigns',
  'Content strategy and production',
  'Hosting and anchoring',
  'Other collaborations',
];

export const INTERESTS = [
  'Fitness and gym',
  'Travelling and new places',
  'Public speaking',
  'Networking',
  'Creative experiments',
  'Events and trends',
];
