import { NOMLYI_IMAGES, type NomlyiImageAsset } from '../assets/images/images';

export interface SpaceProfile {
  slug: 'patedor' | 'bhagsu' | 'lower-dharamkot';
  name: string;
  area: string;
  elevation: string;
  services: string[];
  tagline: string;
  summary: string;
  description: string;
  idealFor: string[];
  highlights: string[];
  dailyRhythm: Array<{ time: string; label: string }>;
  heroImage: NomlyiImageAsset;
  gallery: NomlyiImageAsset[];
  ridgeX: number;
}

export const SPACES_DATA: SpaceProfile[] = [
  {
    slug: 'patedor',
    name: 'Patedor',
    area: 'Satovari Road, Naddi',
    elevation: '1,980 m above valley floor',
    services: ['Coliving', 'Coworking', 'Café', 'Wellness'],
    tagline: 'Slow Naddi mornings, steady workdays, and open mountain air.',
    summary:
      'Set along the quiet deodar slope of Satovari Road near Naddi, Patedor brings coliving, coworking, seasonal dining, and terrace wellness together in one calm Dharamshala setting.',
    description:
      'Designed for remote workers, founders, and extended guests who want deep focus without city urgency, Patedor pairs warm timber coliving rooms with fibre desks, a seasonal kitchen table, and open-air mountain wellness along the Dhauladhar ridge.',
    idealFor: [
      'Solo builders and writers planning 2 to 12 week chapters',
      'Couples and small teams seeking quiet housing plus wellness',
      'Guests pairing remote work with morning yoga and ridge walks',
    ],
    highlights: [
      'Private coliving rooms with mountain daylight and dedicated writing desks',
      'Dependable fibre connectivity with backup power for uninterrupted calls',
      'Open-air stone terrace for morning yoga, breathwork, and sunset pauses',
      'All-day seasonal kitchen serving slow coffee and fresh Kangra valley plates',
    ],
    dailyRhythm: [
      { time: '07:15', label: 'Open-air yoga or quiet coffee on the stone terrace' },
      { time: '09:30', label: 'Deep work block at the sunlit cedar tables' },
      { time: '13:30', label: 'Shared seasonal lunch with fellow residents' },
      { time: '17:30', label: 'Golden-hour walk along Satovari pine path' },
    ],
    heroImage: NOMLYI_IMAGES.patedorTerrace,
    gallery: [
      NOMLYI_IMAGES.patedorTerrace,
      NOMLYI_IMAGES.wellnessShala,
      NOMLYI_IMAGES.coworkOutdoor,
      NOMLYI_IMAGES.bhagsuRoom,
    ],
    ridgeX: 16,
  },
  {
    slug: 'bhagsu',
    name: 'Bhagsu',
    area: 'Bhagsunag, Dharamshala Hills',
    elevation: '1,770 m hillside village',
    services: ['Coliving', 'Coworking', 'Café'],
    tagline: 'Shared village tables, waterfall trails, and calmer routines in Bhagsu.',
    summary:
      'Tucked close to Bhagsunag village trails and mountain streams, our Bhagsu coliving and coworking house balances neighbourly warmth with quiet daytime work.',
    description:
      'Bhagsu suits short stays, remote workers, and returning guests who want walkable bakeries, waterfall morning paths, and shared evening meals alongside sunlit indoor work tables.',
    idealFor: [
      'Short breaks of 3 to 10 days with flexible work hours',
      'Remote professionals who enjoy walkable village life',
      'Small creative groups sharing meals and evening walks',
    ],
    highlights: [
      'Warm lime-plaster rooms with cedar beams and mountain-facing balconies',
      'Quiet daytime coworking tables with power sockets at every seat',
      'Neighbourhood café rhythm with slow pours and shared dinner evenings',
      'Easy walking access to Bhagsunag waterfall and Upper Dharamkot paths',
    ],
    dailyRhythm: [
      { time: '08:00', label: 'Morning walk up toward the waterfall trail' },
      { time: '10:00', label: 'Focused workday beside timber-framed windows' },
      { time: '16:30', label: 'Pour-over coffee and unhurried terrace conversations' },
      { time: '19:30', label: 'Optional shared dinner table or quiet reading night' },
    ],
    heroImage: NOMLYI_IMAGES.bhagsuRoom,
    gallery: [
      NOMLYI_IMAGES.bhagsuRoom,
      NOMLYI_IMAGES.cottageStay,
      NOMLYI_IMAGES.activityBhagsuFlow,
      NOMLYI_IMAGES.nomiHero,
    ],
    ridgeX: 52,
  },
  {
    slug: 'lower-dharamkot',
    name: 'Lower Dharamkot Road',
    area: 'Dharamkot Road, Bhagsu',
    elevation: '1,820 m pine ridge connector',
    services: ['Coworking café'],
    tagline: 'Drop in for pour-over coffee, stay for deep focus and conversation.',
    summary:
      'Our daylight coworking café linking Bhagsu and Upper Dharamkot, built around solid deodar tables, steady fibre connectivity, and unhurried hospitality.',
    description:
      'Built for focused three-hour sprints, café day passes, or multi-week remote work chapters in Dharamkot. Expect forest-green plaster walls, power outlets at every seat, slow-poured single-estate coffee, and calm acoustic warmth.',
    idealFor: [
      'Day passes and half-day deep work sessions',
      'Local residents and travellers wanting a reliable café desk',
      'Informal founder meetups, reading circles, and afternoon coffee chats',
    ],
    highlights: [
      'Long solid cedar communal tables and quiet corner window seats',
      'Dedicated high-speed internet and power access across seating zones',
      'Hand-brewed single-estate coffee, herbal infusions, and fresh sourdough plates',
      'Steps from pine footpaths connecting Bhagsu and Upper Dharamkot',
    ],
    dailyRhythm: [
      { time: '08:30', label: 'Doors open with fresh pour-overs and warm sourdough' },
      { time: '10:30', label: 'Calm morning focus session at the long cedar table' },
      { time: '15:00', label: 'Afternoon calls and light mountain lunch' },
      { time: '18:00', label: 'Laptops close into evening conversation and community notes' },
    ],
    heroImage: NOMLYI_IMAGES.dharamkotCafe,
    gallery: [
      NOMLYI_IMAGES.dharamkotCafe,
      NOMLYI_IMAGES.cafeTable,
      NOMLYI_IMAGES.coworkOutdoor,
      NOMLYI_IMAGES.coworkMeeting,
    ],
    ridgeX: 84,
  },
];

export interface PillarStory {
  id: 'stay' | 'work' | 'unwind' | 'belong';
  word: string;
  headline: string;
  copy: string;
  linkLabel: string;
  to: string;
  surfaceClass: string;
  textClass: string;
  accentClass: string;
  image: NomlyiImageAsset;
}

export const PILLARS_DATA: PillarStory[] = [
  {
    id: 'stay',
    word: 'Stay',
    headline: 'Stay for a sprint or a full season.',
    copy: 'Design-forward coliving suites in Naddi and Bhagsu suited for executive resets, multi-week remote work chapters, and seasonal mountain stays.',
    linkLabel: 'Explore coliving stays',
    to: '/stays',
    surfaceClass: 'bg-[#F5F8FC]',
    textClass: 'text-ink',
    accentClass: 'text-coral-ink',
    image: NOMLYI_IMAGES.cottageStay,
  },
  {
    id: 'work',
    word: 'Work',
    headline: 'Focused workspaces, without city burnout.',
    copy: 'Ergonomic cedar desks, high-speed fibre Wi-Fi with backup power, and acoustic clarity surrounded by open pine ridges.',
    linkLabel: 'See workspaces & passes',
    to: '/work',
    surfaceClass: 'bg-[#EAF1FA]',
    textClass: 'text-ink',
    accentClass: 'text-twilight',
    image: NOMLYI_IMAGES.coworkOutdoor,
  },
  {
    id: 'unwind',
    word: 'Unwind',
    headline: 'High-altitude recovery & wellness.',
    copy: 'Morning terrace yoga facing snow peaks, acoustic sound sessions, breathwork, and local Ayurveda scheduled around your workweek.',
    linkLabel: 'Browse wellness sessions',
    to: '/wellness',
    surfaceClass: 'bg-[#2B4A8F]',
    textClass: 'text-paper',
    accentClass: 'text-gold',
    image: NOMLYI_IMAGES.wellnessShala,
  },
  {
    id: 'belong',
    word: 'Belong',
    headline: 'High-trust community, never forced.',
    copy: 'Long-table dinners, specialty coffee mornings, and curated peers across product, design, and founders whenever you want connection.',
    linkLabel: 'Meet the community',
    to: '/community',
    surfaceClass: 'bg-[#0B1B3F]',
    textClass: 'text-paper',
    accentClass: 'text-gold',
    image: NOMLYI_IMAGES.friendsGathering,
  },
];

export interface TimeHorizon {
  id: 'hours' | 'days' | 'weeks' | 'months';
  label: string;
  headline: string;
  accentWord: string;
  description: string;
  rhythmNote: string;
  ctaLabel: string;
  audience: string;
  recommendedSpace: string;
  image: NomlyiImageAsset;
}

export const TIME_HORIZONS: TimeHorizon[] = [
  {
    id: 'hours',
    label: 'A few hours',
    headline: 'Clear morning output, minus the',
    accentWord: 'rush.',
    description:
      'Pull up a seat at Lower Dharamkot Road or Patedor for steady Wi-Fi, freshly brewed coffee, and space to finish meaningful work before walking the pine trails.',
    rhythmNote: 'Ideal for: café day pass, deep-work sprints, afternoon calls, or a single yoga session.',
    ctaLabel: 'Plan a workday',
    audience: 'For solo visitors, nearby travellers, and Dharamshala residents.',
    recommendedSpace: 'Lower Dharamkot Road',
    image: NOMLYI_IMAGES.dharamkotCafe,
  },
  {
    id: 'days',
    label: 'A few days',
    headline: 'Reset your daily',
    accentWord: 'rhythm.',
    description:
      'Step away from city urgency for a focused remote-work sprint or mid-week recharge. Enjoy private mountain rooms, shared meals, and walkable Kangra hillside trails.',
    rhythmNote: 'Ideal for: 3 to 7 night reset, long weekend workation, or couple retreat.',
    ctaLabel: 'Plan a few days away',
    audience: 'For yourself, as a couple, with family, or with your people.',
    recommendedSpace: 'Bhagsu',
    image: NOMLYI_IMAGES.bhagsuRoom,
  },
  {
    id: 'weeks',
    label: 'A few weeks',
    headline: 'Ship meaningful work, live',
    accentWord: 'lightly.',
    description:
      'Stay two to six weeks across Patedor or Bhagsu so sightseeing settles into daily belonging. Claim your morning trail, dedicated cedar desk, and relaxed evening dinner table.',
    rhythmNote: 'Ideal for: product sprints, writing chapters, remote work weeks, and small team offsites.',
    ctaLabel: 'Plan a multi-week stay',
    audience: 'For founders, remote teams, designers, writers, and independent builders.',
    recommendedSpace: 'Patedor',
    image: NOMLYI_IMAGES.patedorTerrace,
  },
  {
    id: 'months',
    label: 'A few months',
    headline: 'Settle in for a whole',
    accentWord: 'Himalayan season.',
    description:
      'Shape a four to twelve week sabbatical or seasonal mountain chapter in Dharamshala. Coliving rooms, fibre desks, community suppers, and terrace yoga stay coordinated in one flow.',
    rhythmNote: 'Ideal for: 4 to 12 week sabbaticals, career transitions, book projects, and seasonal hill living.',
    ctaLabel: 'Explore sabbaticals',
    audience: 'For anyone ready to build a steadier rhythm beyond city weekends.',
    recommendedSpace: 'Patedor & Partner Spaces',
    image: NOMLYI_IMAGES.ridgeTrail,
  },
];

export interface WellnessOffering {
  id: string;
  category: 'Yoga & movement' | 'Rest & sound' | 'Ayurveda';
  title: string;
  duration: string;
  rate: string;
  description: string;
  note: string;
  image: NomlyiImageAsset;
}

export const WELLNESS_MENU: WellnessOffering[] = [
  {
    id: 'open-air-yoga',
    category: 'Yoga & movement',
    title: 'Open-air yoga',
    duration: '60 min',
    rate: 'INR 500 / person',
    description: 'A guided morning practice outdoors overlooking the cedar ridge, with space to move and breathe unhurriedly.',
    note: 'Weather dependent; indoor shala alternative confirmed directly by the host.',
    image: NOMLYI_IMAGES.wellnessShala,
  },
  {
    id: 'group-yoga',
    category: 'Yoga & movement',
    title: 'Group yoga',
    duration: '60 min',
    rate: 'INR 400 / person',
    description: 'A welcoming shared practice paced cleanly for mixed levels, blending mobility, breath, and grounded stillness.',
    note: 'Let the instructor know your experience and any movement considerations before starting.',
    image: NOMLYI_IMAGES.wellnessGroupYoga,
  },
  {
    id: 'private-yoga',
    category: 'Yoga & movement',
    title: 'Private yoga',
    duration: '60 min',
    rate: 'INR 1,500 / session',
    description: 'One-to-one guided movement and breathwork shaped around your personal energy, posture, and schedule.',
    note: 'Instructor availability and suitability confirmed ahead of the session.',
    image: NOMLYI_IMAGES.wellnessPrivateYoga,
  },
  {
    id: 'sound-bath',
    category: 'Rest & sound',
    title: 'Group sound bath',
    duration: '60 min',
    rate: 'INR 700 / person',
    description: 'An evening Himalayan singing-bowl and stillness session designed to help busy minds settle after workdays.',
    note: 'Hosted in small groups across Patedor and selected local wellness partners.',
    image: NOMLYI_IMAGES.wellnessSound,
  },
  {
    id: 'guided-breathwork',
    category: 'Rest & sound',
    title: 'Breath & evening stillness',
    duration: '45 min',
    rate: 'INR 450 / person',
    description: 'Gentle pranayama and guided nervous-system down-regulation before sunset.',
    note: 'Open to beginners; participation counts toward Nomlyi One.',
    image: NOMLYI_IMAGES.wellnessMeditation,
  },
  {
    id: 'ayurveda-consult',
    category: 'Ayurveda',
    title: 'Traditional Ayurveda consultation',
    duration: '60 min',
    rate: 'INR 1,200 / session',
    description: 'Personal seasonal routine and restorative lifestyle conversation with an experienced Kangra valley practitioner.',
    note: 'Coordinated through independent practitioners; confirmed individually on enquiry.',
    image: NOMLYI_IMAGES.wellnessConsult,
  },
  {
    id: 'abhyanga-therapy',
    category: 'Ayurveda',
    title: 'Restorative herbal bodywork',
    duration: '75 min',
    rate: 'INR 2,200 / session',
    description: 'Warm herbal oil bodywork focused on deep physical release after mountain trails or long travel.',
    note: 'Arranged at partner wellness rooms; suitability confirmed before booking.',
    image: NOMLYI_IMAGES.wellnessAbhyanga,
  },
];

export interface LocalFieldNote {
  id: string;
  title: string;
  area: 'Dharamkot & Bhagsu' | 'McLeod Ganj & Dharamshala' | 'Bir-Billing' | 'Palampur & Kangra Valley';
  interest: 'Trails & outdoors' | 'Culture & everyday life' | 'Meditation & reflection';
  duration: string;
  summary: string;
  tip: string;
  image: NomlyiImageAsset;
}

export const LOCAL_FIELD_NOTES: LocalFieldNote[] = [
  {
    id: 'triund-ridge',
    title: 'Triund ridge trail',
    area: 'Dharamkot & Bhagsu',
    interest: 'Trails & outdoors',
    duration: 'Half to full day',
    summary: 'Classic forest-and-oak climb from Gallu Devi opening directly onto the dramatic Dhauladhar snow wall.',
    tip: 'Start before 07:30 for clear ridge skies and quieter stone paths.',
    image: NOMLYI_IMAGES.activityTriund,
  },
  {
    id: 'bhagsunag-falls',
    title: 'Bhagsunag waterfall morning loop',
    area: 'Dharamkot & Bhagsu',
    interest: 'Trails & outdoors',
    duration: '1.5 to 2 hours',
    summary: 'Follow the sound of mountain water along stone steps past village tea stalls up to the cascade.',
    tip: 'A gentle pre-work walk that pairs easily with coffee back at Bhagsu.',
    image: NOMLYI_IMAGES.activityBhagsuFlow,
  },
  {
    id: 'dharamkot-sunset-lanes',
    title: 'Upper Dharamkot lanes at dusk',
    area: 'Dharamkot & Bhagsu',
    interest: 'Culture & everyday life',
    duration: '2 hours',
    summary: 'Car-free forest paths lined with small bakeries, ceramic studios, and warm evening lanterns.',
    tip: 'Bring a light fleece even in late spring once the valley breeze rises.',
    image: NOMLYI_IMAGES.activityDharamkotNight,
  },
  {
    id: 'tushita-reflection',
    title: 'Tushita & silent forest meditation',
    area: 'Dharamkot & Bhagsu',
    interest: 'Meditation & reflection',
    duration: 'Morning drop-in or retreat',
    summary: 'Independent meditation centres tucked inside quiet cedar forest above Dharamkot.',
    tip: 'Centres run independent schedules - check dates and registration directly.',
    image: NOMLYI_IMAGES.activityTushita,
  },
  {
    id: 'naddi-sunset-point',
    title: 'Naddi ridge & Dal Lake cedar walk',
    area: 'McLeod Ganj & Dharamshala',
    interest: 'Trails & outdoors',
    duration: '1.5 hours',
    summary: 'Easy pine-shaded walk right near Patedor with wide panoramas across the entire Dhauladhar amphitheatre.',
    tip: 'Best in the golden hour right after your final afternoon call.',
    image: NOMLYI_IMAGES.activitySkyway,
  },
  {
    id: 'tsuglagkhang-kora',
    title: 'Tsuglagkhang temple & forest kora',
    area: 'McLeod Ganj & Dharamshala',
    interest: 'Meditation & reflection',
    duration: '2 hours',
    summary: 'Quiet wooded circumambulation path lined with prayer wheels and cedar shade around the monastery complex.',
    tip: 'Walk slowly in the morning alongside local monks and elder residents.',
    image: NOMLYI_IMAGES.activityTemple,
  },
  {
    id: 'norbulingka-craft',
    title: 'Norbulingka Tibetan craft gardens',
    area: 'McLeod Ganj & Dharamshala',
    interest: 'Culture & everyday life',
    duration: 'Half day',
    summary: 'Water gardens, thangka painting workshops, and wood-carving studios preserving traditional Himalayan craft.',
    tip: 'Combine with lunch in the lower valley for an unhurried mid-week outing.',
    image: NOMLYI_IMAGES.activityNeugal,
  },
  {
    id: 'dharamshala-markets',
    title: 'McLeod Ganj bookshops & spice stalls',
    area: 'McLeod Ganj & Dharamshala',
    interest: 'Culture & everyday life',
    duration: '2 to 3 hours',
    summary: 'Independent bookshops, handmade paper journals, and steaming momos tucked down steep hillside lanes.',
    tip: 'Ideal for a rainy afternoon between work chapters.',
    image: NOMLYI_IMAGES.activityBhagsuStreet,
  },
  {
    id: 'bir-landing-sunset',
    title: 'Bir-Billing valley flight & landing sunset',
    area: 'Bir-Billing',
    interest: 'Trails & outdoors',
    duration: 'Full day outing',
    summary: 'Leave room for a scenic valley drive to Bir for paragliding views, monastery gardens, and wide grassy sunsets.',
    tip: 'Plan as a dedicated full-day trip with transport arranged ahead.',
    image: NOMLYI_IMAGES.activityBir,
  },
  {
    id: 'deer-park-bir',
    title: 'Deer Park Institute contemplative talks',
    area: 'Bir-Billing',
    interest: 'Meditation & reflection',
    duration: 'Half day',
    summary: 'A quiet study centre in Bir hosting philosophy readings, classical wisdom talks, and calm courtyard hours.',
    tip: 'Verify open sessions directly with the institute before travelling.',
    image: NOMLYI_IMAGES.activityBaijnath,
  },
  {
    id: 'palampur-tea-walks',
    title: 'Palampur tea estates & pine streams',
    area: 'Palampur & Kangra Valley',
    interest: 'Trails & outdoors',
    duration: 'Full day outing',
    summary: 'Rolling emerald Kangra tea slopes framed by snow peaks and cool mountain streams.',
    tip: 'Spring first-flush harvest months offer fragrant estate walks and tastings.',
    image: NOMLYI_IMAGES.activityTea,
  },
  {
    id: 'andretta-pottery',
    title: 'Andretta artists village & clay studio',
    area: 'Palampur & Kangra Valley',
    interest: 'Culture & everyday life',
    duration: 'Full day outing',
    summary: 'Historic pottery and painting colony in the Kangra valley where stoneware craft still runs slow and tactile.',
    tip: 'Book a wheel session early if you want hands-on studio time.',
    image: NOMLYI_IMAGES.activityAndretta,
  },
];

export interface NomlyiEvent {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  category: 'Shared table' | 'Walk & outdoors' | 'Conversation' | 'Wellness';
  note: string;
  openToNonResidents: boolean;
  image: NomlyiImageAsset;
}

export const SAMPLE_EVENTS: NomlyiEvent[] = [
  {
    id: 'sunset-pause-bhagsu',
    title: 'Sunset pause & warm chai table',
    dateLabel: 'Friday, 17:45',
    location: 'Bhagsu veranda & house table',
    category: 'Shared table',
    note: 'Weekly afternoon gathering as laptops close, open to residents and solo travellers around the hill lanes.',
    openToNonResidents: true,
    image: NOMLYI_IMAGES.nomiHero,
  },
  {
    id: 'satovari-dawn-walk',
    title: 'First-light Satovari pine walk',
    dateLabel: 'Sunday, 07:00',
    location: 'Patedor, Naddi',
    category: 'Walk & outdoors',
    note: 'Unhurried 5 km deodar trail walk above Naddi, followed by filter coffee and fresh sourdough on the terrace.',
    openToNonResidents: true,
    image: NOMLYI_IMAGES.ridgeTrail,
  },
  {
    id: 'builders-supper',
    title: 'Long-table supper for builders & writers',
    dateLabel: 'Next Thursday, 19:30',
    location: 'Patedor courtyard & Dharamkot guests',
    category: 'Conversation',
    note: 'Seasonal three-course Kangra kitchen supper with 14 seats, warm lanterns, and acoustic music after dinner.',
    openToNonResidents: true,
    image: NOMLYI_IMAGES.eventCurated,
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Jayant Mishra',
    role: 'Founder',
    bio: 'Brings brand-building leadership across flexible workspaces, wellness, and consumer businesses, including CMO experience at Stylework and earlier brand leadership at NirogStreet. Shapes Nomlyi around how a place helps people focus, slow down, and belong.',
  },
  {
    name: 'Suchint Saran',
    role: 'Core Founding Member & Advisor - Ops and Supply',
    bio: 'A decade building startups, scaling teams, and strengthening on-ground hospitality and supply delivery, with prior operating experience at OYO and Delhivery.',
  },
  {
    name: 'Mukul Ronak Das',
    role: 'Advisor',
    bio: 'Serial entrepreneur and founder of Waltair Group, and former CBO at Stylework, bringing deep experience across banking, tourism, and flexible workspaces.',
  },
] as const;

export const TEAM_USE_CASES = [
  'Offsites',
  'Workations',
  'Workshops',
  'Leadership time',
  'Creator gatherings',
  'Product sprints',
  'Founder retreats',
  'Writing weeks',
] as const;
