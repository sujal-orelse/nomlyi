export interface NomlyiImageAsset {
  id: string;
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  aspectRatio: string;
  credit: string;
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

function realImg(
  id: string,
  stem: string,
  width: number,
  height: number,
  alt: string,
  aspectRatio = '4/3'
): NomlyiImageAsset {
  return {
    id,
    src: withBase(`/src/assets/images/real/${stem}.webp`),
    srcSet: `${withBase(`/src/assets/images/real/${stem}-800w.webp`)} 800w, ${withBase(`/src/assets/images/real/${stem}.webp`)} ${width}w`,
    width,
    height,
    alt,
    aspectRatio,
    credit: 'Nomlyi Photography Archive',
  };
}

export const NOMLYI_VIDEOS = {
  heroHillsLoop: {
    src: withBase('/videos/himalayan_first_light.mp4'),
    poster: withBase('/src/assets/images/real/hero.webp'),
    label: 'Slow morning light drifting across the Dhauladhar foothills above Dharamshala',
  },
} as const;

/**
 * Central photography manifest powered by real Nomlyi Dharamshala photography (/images -> .webp).
 */
export const NOMLYI_IMAGES: Record<string, NomlyiImageAsset> = {
  // Core brand & location scenes
  heroHills: realImg(
    'heroHills',
    'hero',
    1600,
    1067,
    'Dhauladhar mountain peaks and forested Dharamshala hillside glowing at morning light',
    '16/9'
  ),
  founderJayant: realImg(
    'founderJayant',
    'jayant-mishra-founder',
    778,
    769,
    'Jayant Mishra, Founder of Nomlyi, Intentional Living',
    '1/1'
  ),
  patedorTerrace: realImg(
    'patedorTerrace',
    'cowork-rooftop',
    1400,
    933,
    'Sunlit rooftop terrace worktables looking out onto green pine hills at Patedor, Naddi',
    '4/3'
  ),
  bhagsuRoom: realImg(
    'bhagsuRoom',
    'cottage-room',
    1500,
    1000,
    'Warm timber-and-plaster coliving cottage room with natural mountain daylight in Bhagsu',
    '3/2'
  ),
  cottageStay: realImg(
    'cottageStay',
    'cottage-stay',
    1500,
    1000,
    'Peaceful coliving mountain cottage exterior surrounded by Himalayan trees',
    '3/2'
  ),
  dharamkotCafe: realImg(
    'dharamkotCafe',
    'cowork-cafe',
    1120,
    1400,
    'Warm indoor coworking café along Lower Dharamkot Road with timber seating and coffee',
    '4/5'
  ),
  coworkOutdoor: realImg(
    'coworkOutdoor',
    'cowork-outdoor-equipped',
    1536,
    1024,
    'Equipped open-air terrace desks and shaded workspaces overlooking the Dharamshala valley',
    '3/2'
  ),
  coworkMeeting: realImg(
    'coworkMeeting',
    'cowork-meeting',
    1400,
    933,
    'Collaborative hillside meeting table bathed in clear natural mountain light',
    '3/2'
  ),
  workSunsetTerrace: realImg(
    'workSunsetTerrace',
    'cowork-outdoor-equipped',
    1536,
    1024,
    'Sunlit open-air mountain terrace desks with power access overlooking Dharamshala slopes',
    '3/2'
  ),
  courtyardOverview: realImg(
    'courtyardOverview',
    'nomlyi-one-banner',
    1600,
    900,
    'Nomlyi mountain courtyard uniting outdoor work tables, shared tea seating, yoga mats, and Dhauladhar peaks',
    '16/9'
  ),
  cafeTable: realImg(
    'cafeTable',
    'nomlyi-cafe-refined',
    1600,
    900,
    'Seasonal coffee table and artisanal mountain café corner at Nomlyi',
    '16/9'
  ),
  bhagsuSunset: realImg(
    'bhagsuSunset',
    'event-curated',
    1536,
    1024,
    'Guests gathered on a hillside stone courtyard under evening Himalayan skies with chai and warm lanterns',
    '3/2'
  ),
  teamGathering: realImg(
    'teamGathering',
    'teams-hero-retreat',
    1024,
    576,
    'Team retreat session surrounded by misty Dharamshala hills',
    '16/9'
  ),
  spacesHero: realImg(
    'spacesHero',
    'spaces-hero',
    1024,
    576,
    'Nomlyi coliving and workspace houses nestled in wooded Himalayan slopes',
    '16/9'
  ),
  destinationsValley: realImg(
    'destinationsValley',
    'destinations-hero-valley',
    1024,
    576,
    'Sweeping Kangra Valley and Dhauladhar panorama above Dharamshala',
    '16/9'
  ),
  eventCurated: realImg(
    'eventCurated',
    'event-curated',
    1536,
    1024,
    'Small curated evening gathering with shared mountain supper table',
    '3/2'
  ),
  nomiHero: realImg(
    'nomiHero',
    'nomi-hero',
    1024,
    576,
    'Calm morning light across the ridge helping guests shape their Dharamshala stay',
    '16/9'
  ),
  nomlyiOneBanner: realImg(
    'nomlyiOneBanner',
    'nomlyi-one-banner',
    1600,
    900,
    'Twilight silhouette along the ridge reflecting mindful movement and stillness',
    '16/9'
  ),
  planVisitHero: realImg(
    'planVisitHero',
    'plan-visit-hero',
    1024,
    576,
    'Clear Himalayan daylight view welcoming enquiries from Naddi and Dharamkot',
    '16/9'
  ),
  forestPath: realImg(
    'forestPath',
    'forest',
    1400,
    933,
    'Sun-dappled deodar forest trail around Naddi and Dharamkot',
    '3/2'
  ),
  friendsGathering: realImg(
    'friendsGathering',
    'friends',
    1400,
    933,
    'Friends sharing tea and conversation on a bright mountain morning',
    '3/2'
  ),
  ridgeTrail: realImg(
    'ridgeTrail',
    'activity-dharamkot-dawn',
    1200,
    1600,
    'Stone trail rising through morning mist toward the Dhauladhar ridge above Dharamkot',
    '3/4'
  ),

  // Wellness offerings
  wellnessShala: realImg(
    'wellnessShala',
    'wellness-open-yoga',
    1400,
    933,
    'Open-air yoga practice facing the snow-lined Dharamshala peaks',
    '3/2'
  ),
  wellnessGroupYoga: realImg(
    'wellnessGroupYoga',
    'wellness-group-yoga',
    1400,
    933,
    'Guided group yoga flow on sunlit timber mats in the hills',
    '3/2'
  ),
  wellnessPrivateYoga: realImg(
    'wellnessPrivateYoga',
    'wellness-private-yoga',
    1400,
    933,
    'Focused one-to-one private yoga session overlooking the ridge',
    '3/2'
  ),
  wellnessSound: realImg(
    'wellnessSound',
    'wellness-sound',
    1400,
    933,
    'Himalayan singing bowls and calm sound-bath resonance in evening light',
    '3/2'
  ),
  wellnessMeditation: realImg(
    'wellnessMeditation',
    'wellness-meditation',
    1400,
    933,
    'Quiet breathwork and silent stillness at sunset in Dharamshala',
    '3/2'
  ),
  wellnessConsult: realImg(
    'wellnessConsult',
    'wellness-consult',
    1400,
    933,
    'Traditional Kangra Ayurveda consultation setting with herbal teas',
    '3/2'
  ),
  wellnessAbhyanga: realImg(
    'wellnessAbhyanga',
    'wellness-abhyanga',
    1400,
    933,
    'Restorative warm herbal oil bodywork after long mountain walks',
    '3/2'
  ),
  wellnessShirodhara: realImg(
    'wellnessShirodhara',
    'wellness-shirodhara',
    1400,
    933,
    'Calming traditional Shirodhara relaxation setup',
    '3/2'
  ),
  wellnessPanchakarma: realImg(
    'wellnessPanchakarma',
    'wellness-panchakarma',
    1400,
    933,
    'Gentle seasonal Panchakarma wellbeing space',
    '3/2'
  ),

  // Kangra Valley & Dharamshala Field Notes
  activityTriund: realImg(
    'activityTriund',
    'activity-triund',
    1200,
    800,
    'High alpine Triund ridge trail opening straight onto the Dhauladhar snow wall',
    '3/2'
  ),
  activityBhagsuFlow: realImg(
    'activityBhagsuFlow',
    'activity-bhagsu-flow',
    1067,
    1600,
    'Clear mountain water cascading along the Bhagsunag waterfall path',
    '2/3'
  ),
  activityDharamkotNight: realImg(
    'activityDharamkotNight',
    'activity-dharamkot-night',
    1200,
    1600,
    'Warm lanterns glowing along car-free Upper Dharamkot lanes at dusk',
    '3/4'
  ),
  activityTushita: realImg(
    'activityTushita',
    'activity-tushita',
    1200,
    800,
    'Quiet forested meditation sanctuary in upper Dharamkot',
    '3/2'
  ),
  activitySkyway: realImg(
    'activitySkyway',
    'activity-skyway',
    1536,
    1024,
    'Panoramic view above Naddi pine forest and McLeod Ganj slopes',
    '3/2'
  ),
  activityTemple: realImg(
    'activityTemple',
    'activity-temple',
    900,
    1200,
    'Prayer wheels and shaded cedar kora walk around Tsuglagkhang',
    '3/4'
  ),
  activityNeugal: realImg(
    'activityNeugal',
    'activity-neugal',
    1200,
    900,
    'Stone craft courtyards and valley streams near Norbulingka & Kangra',
    '4/3'
  ),
  activityBhagsuStreet: realImg(
    'activityBhagsuStreet',
    'activity-bhagsu-street',
    1200,
    1600,
    'Hillside bookshops, spice stalls, and lively market lanes',
    '3/4'
  ),
  activityBir: realImg(
    'activityBir',
    'activity-bir',
    1200,
    801,
    'Wide Himalayan sunset light over the Bir-Billing landing meadows',
    '3/2'
  ),
  activityBaijnath: realImg(
    'activityBaijnath',
    'activity-baijnath',
    1200,
    900,
    'Carved stone architecture and quiet contemplative courtyards in Kangra',
    '4/3'
  ),
  activityTea: realImg(
    'activityTea',
    'activity-tea',
    1200,
    800,
    'Emerald Palampur tea estate rows framed by snow peaks',
    '3/2'
  ),
  activityAndretta: realImg(
    'activityAndretta',
    'activity-andretta',
    1200,
    795,
    'Andretta artists village clay stoneware craft studio',
    '3/2'
  ),
  activityDharamkot: realImg(
    'activityDharamkot',
    'activity-dharamkot',
    900,
    1200,
    'Quiet pine connector path along Dharamkot village',
    '3/4'
  ),
  activityBhagsu: realImg(
    'activityBhagsu',
    'activity-bhagsu',
    900,
    1200,
    'Lush Bhagsunag hillside path morning light',
    '3/4'
  ),
};
