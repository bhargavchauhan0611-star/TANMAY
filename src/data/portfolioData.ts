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
  category: Exclude<PortfolioCategory, 'All'>;
}

export interface PortfolioMediaItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  mediaType: 'image' | 'video';
  /** Replace with actual image/video path in /public/media/ once provided */
  src?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  placeholderLabel: string;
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

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Personal Branding & Content Strategy',
    description:
      'Helping individuals and businesses build a distinct identity through positioning, creative strategy, content production and execution.',
  },
  {
    number: '02',
    title: 'Modelling, UGC & Brand Campaigns',
    description:
      'Bringing brands to life through modelling, on-camera content, UGC-style videos, advertisements and promotional campaigns.',
  },
  {
    number: '03',
    title: 'Acting, Hosting & Creative Collaborations',
    description:
      'Exploring storytelling through commercial acting, event hosting, anchoring, interviews and creative projects.',
    note: 'Hosting & anchoring available as a secondary capability.',
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    brand: 'Diya Designs, Vadodara',
    work: 'Ethnic wear modelling and brand shoot',
    category: 'Modelling & Fashion',
  },
  {
    brand: 'Silver Oak Estate',
    work: 'Real estate promotional shoot',
    category: 'Commercial & Brand Campaigns',
  },
  {
    brand: 'RCA Audio',
    work: 'Music, audio and experiential studio promotional content',
    category: 'Commercial & Brand Campaigns',
  },
  {
    brand: 'Career Craft Consultants (CCC)',
    work: 'Foreign education promotional videos',
    category: 'On-Camera & UGC',
  },
  {
    brand: 'Global Clients, Vadodara',
    work: 'Visa and foreign education promotional shoots',
    category: 'Commercial & Brand Campaigns',
  },
  {
    brand: 'Persang Karaoke',
    work: 'Commercial advertisement for karaoke products',
    category: 'Commercial & Brand Campaigns',
  },
  {
    brand: 'Easy Cater',
    work: 'Commercial advertisement for a food delivery app',
    category: 'On-Camera & UGC',
  },
];

export const PORTFOLIO_ITEMS: PortfolioMediaItem[] = [
  {
    id: 'diya-designs',
    title: 'Diya Designs — Ethnic Wear Campaign',
    category: 'Modelling & Fashion',
    description: 'Ethnic wear modelling and editorial brand shoot in Vadodara.',
    mediaType: 'image',
    aspect: 'portrait',
    placeholderLabel: 'Ethnic Wear Shoot Photo',
  },
  {
    id: 'silver-oak',
    title: 'Silver Oak Estate',
    category: 'Commercial & Brand Campaigns',
    description: 'Real estate promotional shoot and campaign representation.',
    mediaType: 'video',
    aspect: 'landscape',
    placeholderLabel: 'Real Estate Campaign Video',
  },
  {
    id: 'persang-karaoke',
    title: 'Persang Karaoke Commercial',
    category: 'Commercial & Brand Campaigns',
    description: 'Commercial advertisement for karaoke products.',
    mediaType: 'video',
    aspect: 'landscape',
    placeholderLabel: 'Product Advertisement Clip',
  },
  {
    id: 'easy-cater',
    title: 'Easy Cater — App Commercial',
    category: 'On-Camera & UGC',
    description: 'Commercial advertisement for a food delivery app.',
    mediaType: 'video',
    aspect: 'portrait',
    placeholderLabel: 'UGC / Commercial Reel',
  },
  {
    id: 'ccc-edu',
    title: 'Career Craft Consultants (CCC)',
    category: 'On-Camera & UGC',
    description: 'Foreign education promotional videos and talking-head storytelling.',
    mediaType: 'video',
    aspect: 'portrait',
    placeholderLabel: 'On-Camera Promotional Video',
  },
  {
    id: 'rca-audio',
    title: 'RCA Audio — Studio Experience',
    category: 'Personal Branding & Creative Work',
    description: 'Music, audio and experiential studio promotional content.',
    mediaType: 'image',
    aspect: 'square',
    placeholderLabel: 'Studio & Creative BTS Photo',
  },
  {
    id: 'global-clients',
    title: 'Global Clients, Vadodara',
    category: 'Commercial & Brand Campaigns',
    description: 'Visa and foreign education promotional shoots.',
    mediaType: 'image',
    aspect: 'portrait',
    placeholderLabel: 'Campaign Portrait',
  },
  {
    id: 'editorial-fashion',
    title: 'Editorial & Lifestyle Series',
    category: 'Modelling & Fashion',
    description: 'Commercial modelling, lifestyle photography and formal portraits.',
    mediaType: 'image',
    aspect: 'portrait',
    placeholderLabel: 'Lifestyle / Formal Portrait',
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
  'Travelling and discovering new places',
  'Public speaking and communication',
  'Meeting people and networking',
  'Creativity and experimenting with ideas',
  'Exploring events, trends and experiences',
];
