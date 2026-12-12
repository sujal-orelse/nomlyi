import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface SitemapRoute {
  path: string;
  title: string;
  description: string;
  section: 'Explore' | 'Spaces & Programs' | 'Practice' | 'Legal';
  darkHero?: boolean;
}

export interface NavGroup {
  heading: string;
  links: Array<{
    label: string;
    to: string;
    note: string;
  }>;
}

export const NOMLYI_FACTS = {
  brand: 'Nomlyi',
  fullTitle: 'Nomlyi, Intentional Living',
  tagline: 'Stay. Work. Unwind. Belong.',
  subTagline: 'A place for your ambitions. And the life around them.',
  footerLine: 'Beginning in Himachal. Growing across India.',
  email: 'info@nomlyi.com',
  phone: '+91 95998 01900',
  phoneHref: 'tel:+919599801900',
  emailHref: 'mailto:info@nomlyi.com',
  founder: 'Jayant Mishra',
  bookingNote:
    'A personal enquiry - your host confirms availability, inclusions and pricing before you book.',
  wellnessDisclaimer:
    'Participation, not a medical assessment. Your wellness score reflects how you engage across movement, focus, exploration and connection.',
  socialsNote: 'Official profile links coming soon.',
  locations: [
    {
      slug: 'patedor',
      name: 'Patedor',
      area: 'Satovari Road, Naddi',
      services: ['Coliving', 'Coworking', 'Café', 'Wellness'],
      promise: 'A slower morning, a focused day, and a little more room to breathe above the valley.',
    },
    {
      slug: 'bhagsu',
      name: 'Bhagsu',
      area: 'Bhagsunag, Dharamshala Hills',
      services: ['Coliving', 'Coworking', 'Café'],
      promise: 'A warm neighbourhood base for shared tables, forest paths, and a grounded daily rhythm.',
    },
    {
      slug: 'lower-dharamkot',
      name: 'Lower Dharamkot Road',
      area: 'Dharamkot Road, Bhagsu',
      services: ['Coworking café'],
      promise: 'Come for morning coffee, settle into focused work, and linger for unhurried conversation.',
    },
  ],
} as const;

export const SITEMAP_ROUTES: SitemapRoute[] = [
  {
    path: '/',
    title: 'Nomlyi - Intentional Living in the Dharamshala Hills',
    description:
      'Premium coliving stays, high-speed coworking desks, specialty cafés & open-air wellness in Patedor (Naddi), Bhagsu & Lower Dharamkot Road, Dharamshala — for days to months.',
    section: 'Explore',
    darkHero: true,
  },
  {
    path: '/spaces',
    title: 'Dharamshala Spaces: Patedor, Bhagsu & Dharamkot - Nomlyi',
    description:
      'Compare Nomlyi coliving houses, coworking desks, cafés, wellness spaces and 10+ partner locations across Dharamshala hills.',
    section: 'Spaces & Programs',
  },
  {
    path: '/spaces/:slug',
    title: 'Hill Space Details & Host Enquiry - Nomlyi Dharamshala',
    description:
      'Explore daily rhythms, work connectivity, rooms, and direct host availability for our Dharamshala hill spaces.',
    section: 'Spaces & Programs',
  },
  {
    path: '/stays',
    title: 'Coliving Stays in Dharamshala (Days to Months) - Nomlyi',
    description:
      'Quiet hillside coliving rooms in Naddi and Bhagsu for short breaks, weekly remote work chapters, and seasonal stays confirmed by your host.',
    section: 'Explore',
  },
  {
    path: '/work',
    title: 'Coworking Desks & Day Passes in Dharamshala - Nomlyi',
    description:
      'Daylight cedar desks, dependable fibre internet, backup power, and quiet call corners across Lower Dharamkot Road, Bhagsu, and Patedor.',
    section: 'Explore',
  },
  {
    path: '/wellness',
    title: 'Mountain Yoga, Sound Baths & Wellness in Naddi - Nomlyi',
    description:
      'Open-air yoga, Himalayan sound baths, breathwork, and traditional Ayurveda in Naddi and partner shalas paced gently around your stay.',
    section: 'Explore',
  },
  {
    path: '/cafes',
    title: 'Mountain Cafés & Shared Kitchen Tables in Dharamshala - Nomlyi',
    description:
      'Single-estate pour-overs, fresh sourdough plates, and neighbourhood kitchen tables across Lower Dharamkot Road, Patedor, and Bhagsu.',
    section: 'Explore',
  },
  {
    path: '/experiences',
    title: 'Dharamshala, Bir & Palampur Field Notes & Walks - Nomlyi',
    description:
      'Curated trails, monastery walks, craft studios, and Kangra Valley field notes around Dharamkot, Bhagsu, McLeod Ganj, and Bir-Billing.',
    section: 'Explore',
  },
  {
    path: '/events',
    title: 'Community Gatherings & Shared Tables This Month - Nomlyi',
    description:
      'Small shared dinners, dawn ridge walks, and open terrace conversations in Dharamshala open to house guests and neighbours.',
    section: 'Spaces & Programs',
  },
  {
    path: '/teams',
    title: 'Team Offsites & Workations in Himachal Pradesh - Nomlyi',
    description:
      'Hosted mountain offsites, workations, workshops, and leadership retreats for 4 to 24 people with dedicated workrooms and seasonal meals.',
    section: 'Spaces & Programs',
    darkHero: true,
  },
  {
    path: '/sabbaticals',
    title: '4 to 12 Week Mountain Sabbaticals in Dharamshala - Nomlyi',
    description:
      'Extended hillside sabbatical chapters holding rooms, dedicated coworking desks, community tables, and weekly wellness together.',
    section: 'Spaces & Programs',
  },
  {
    path: '/destinations',
    title: 'Dharamshala Hub & 10+ Partner Hill Spaces - Nomlyi',
    description:
      'Beginning in Patedor, Bhagsu, and Lower Dharamkot Road with 10+ vetted partner stays and studios across Himachal and India.',
    section: 'Spaces & Programs',
  },
  {
    path: '/nomi',
    title: 'Nomi Visit Guide: Shape Your Dharamshala Plan - Nomlyi',
    description:
      'Choose your stay duration, companions, and focus areas so Nomi shapes a grounded Dharamshala schedule for your host enquiry.',
    section: 'Practice',
  },
  {
    path: '/one',
    title: 'Nomlyi One: Private Journal & Rhythm Reflection - Nomlyi',
    description:
      'Track daily moments across Move, Focus, Explore, and Connect. Free habits count identically in a non-medical reflection journal.',
    section: 'Practice',
    darkHero: true,
  },
  {
    path: '/community',
    title: 'Community & Shared Tables in Dharamshala - Nomlyi',
    description:
      'Connect with independent builders, writers, morning walkers, and long-term guests sharing quiet company across our hill houses.',
    section: 'Practice',
  },
  {
    path: '/about',
    title: 'Our Story, Founder Jayant Mishra & Philosophy - Nomlyi',
    description:
      'Founded by Jayant Mishra to build human-paced coliving, coworking, and wellness spaces across the Dharamshala hills.',
    section: 'Practice',
  },
  {
    path: '/partners',
    title: 'Partner With Nomlyi or Host a Space - MOCA & Collaborations',
    description:
      'Collaborate with Nomlyi to list a hillside property, align under MOCA hospitality standards, or host wellness and community experiences.',
    section: 'Practice',
  },
  {
    path: '/contact',
    title: 'Enquire & Plan Your Dharamshala Visit - Nomlyi Host Desk',
    description:
      'Write directly to our Dharamshala host for personalised availability, workspace inclusions, and transparent pricing before you book.',
    section: 'Practice',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy & On-Device Notes - Nomlyi',
    description: 'How Nomlyi handles direct host enquiries, newsletter updates, and on-device journal details.',
    section: 'Legal',
  },
  {
    path: '/terms',
    title: 'Terms & House Guidelines - Nomlyi',
    description: 'Enquiry confirmation terms, wellness non-medical suitability note, and quiet-hours guidelines at Nomlyi.',
    section: 'Legal',
  },
];

export const MEGA_MENU_GROUPS: NavGroup[] = [
  {
    heading: 'Four pillars',
    links: [
      { label: 'Stays', to: '/stays', note: 'Coliving rooms for days, weeks, or months' },
      { label: 'Work', to: '/work', note: 'Daylight desks and quiet call corners' },
      { label: 'Wellness', to: '/wellness', note: 'Outdoor yoga, sound baths, and Ayurveda' },
      { label: 'Cafés', to: '/cafes', note: 'Familiar tables and slow-poured coffee' },
      { label: 'Experiences', to: '/experiences', note: 'Field notes across Dharamkot, Bir & Palampur' },
    ],
  },
  {
    heading: 'Places & programs',
    links: [
      { label: 'All spaces', to: '/spaces', note: 'Patedor, Bhagsu, and Lower Dharamkot Road' },
      { label: 'Teams & offsites', to: '/teams', note: 'Offsites, workations, workshops, leadership weeks' },
      { label: 'Sabbaticals', to: '/sabbaticals', note: 'Extended stays from 4 to 12 weeks' },
      { label: 'Events', to: '/events', note: 'Shared tables and gatherings this month' },
      { label: 'Destinations', to: '/destinations', note: 'Dharamshala hub and 10+ partner spaces' },
    ],
  },
  {
    heading: 'Living with Nomlyi',
    links: [
      { label: 'Meet Nomi', to: '/nomi', note: 'Guided visit planning around your time' },
      { label: 'Nomlyi One', to: '/one', note: 'Private journal and participation reflection' },
      { label: 'Community', to: '/community', note: 'The Nomlyi circle in the hills' },
      { label: 'About', to: '/about', note: 'Our story, founder, and advisory team' },
      { label: 'Partners', to: '/partners', note: 'List a space or explore MOCA partnerships' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Stays', to: '/stays' },
      { label: 'Work', to: '/work' },
      { label: 'Wellness', to: '/wellness' },
      { label: 'Cafés', to: '/cafes' },
      { label: 'Experiences', to: '/experiences' },
      { label: 'Events', to: '/events' },
    ],
  },
  {
    heading: 'Places & Programs',
    links: [
      { label: 'All spaces', to: '/spaces' },
      { label: 'Patedor, Naddi', to: '/spaces/patedor' },
      { label: 'Bhagsu', to: '/spaces/bhagsu' },
      { label: 'Lower Dharamkot Road', to: '/spaces/lower-dharamkot' },
      { label: 'Teams & offsites', to: '/teams' },
      { label: 'Sabbaticals', to: '/sabbaticals' },
      { label: 'Destinations', to: '/destinations' },
    ],
  },
  {
    heading: 'Practice',
    links: [
      { label: 'Meet Nomi', to: '/nomi' },
      { label: 'Nomlyi One', to: '/one' },
      { label: 'Community', to: '/community' },
      { label: 'About', to: '/about' },
      { label: 'Partners', to: '/partners' },
      { label: 'Contact', to: '/contact' },
    ],
  },
] as const;

export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(clsx(classes));
}

export function routeHasDarkHero(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/one' || normalized === '/teams';
}

export function getRouteMeta(pathname: string): SitemapRoute | undefined {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const exact = SITEMAP_ROUTES.find((route) => route.path === normalized);
  if (exact) return exact;
  if (normalized.startsWith('/spaces/')) {
    return SITEMAP_ROUTES.find((route) => route.path === '/spaces/:slug');
  }
  return undefined;
}

export function clampMagneticOffset(
  pointerOffset: number,
  maxTravel = 10,
  strength = 0.24
): number {
  const raw = pointerOffset * strength;
  if (raw > maxTravel) return maxTravel;
  if (raw < -maxTravel) return -maxTravel;
  return Number(raw.toFixed(2));
}
