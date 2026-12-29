export const STUDIO_MEDIA = {
  heroFront: '/src/assets/images/muscle_hero_front_1798409907463.jpg',
  specPpf: '/src/assets/images/muscle_spec_ppf_1798409905617.jpg',
  specCeramic: '/src/assets/images/muscle_spec_ceramic_1798409909321.jpg',
  specGraphene: '/src/assets/images/muscle_spec_graphene_1798409909769.jpg',
  beforeAfter: '/src/assets/images/muscle_before_after_panel_1798409910406.jpg',
  galleryRear: '/src/assets/images/muscle_gallery_rear_1798409910479.jpg',
} as const;

export const STUDIO_CONTACT = {
  name: 'Auto Alchemy',
  whatsappDigits: '10000000000', // Replace with studio WhatsApp number (international format, digits only)
  phoneDisplay: '+1 (000) 000-0000',
  email: 'hello@autoalchemy.example',
  addressLine1: '120 Garage Row, Bay 4',
  addressLine2: 'Your City, State 00000',
  hours: 'Mon – Sat · 09:00 – 18:00 (By Appointment)',
  hoursList: [
    {days: 'Monday – Friday', time: '09:00 – 18:00'},
    {days: 'Saturday', time: '10:00 – 16:00 (By Appointment)'},
    {days: 'Sunday', time: 'Closed'},
  ],
  mapUrl: 'https://maps.google.com/?q=120+Garage+Row+Bay+4+Your+City+State+00000',
} as const;

export type ServiceId = 'ppf' | 'ceramic' | 'graphene';

export interface ServiceItem {
  id: ServiceId;
  slug: string;
  path: string;
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  detailIntro: string;
  image: string;
  imageAlt: string;
  placeholderLabel: string;
  specs: {label: string; value: string}[];
  included: string[];
  whatItDoes: string[];
  whatItDoesNot: string[];
  careNote: string;
  startingPrice: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ppf',
    slug: 'ppf',
    path: '/services/ppf',
    index: '01',
    code: 'PPF',
    title: 'Paint Protection Film',
    shortTitle: 'PPF',
    metaTitle: 'Paint Protection Film (PPF) — Auto Alchemy',
    metaDescription:
      'Transparent polyurethane paint protection film options installed in a clean enclosed bay. Placeholder pricing and details.',
    summary:
      'Thick, optically clear polyurethane armor hand-fitted over high-impact panels or the full body to guard against stone chips, road grit, and light abrasions.',
    detailIntro:
      'Paint protection film adds a physical, replaceable barrier over factory clear coat. Whether you drive highway miles or take weekend canyon runs, PPF targets the panels hit hardest by gravel, bugs, and road debris.',
    image: STUDIO_MEDIA.specPpf,
    imageAlt: 'Technician aligning clear paint protection film onto the front fender of a dark muscle car inside a concrete garage',
    placeholderLabel: 'Placeholder Photo · PPF Bay Install',
    specs: [
      {label: 'Layer Type', value: 'Physical polyurethane film'},
      {label: 'Coverage', value: 'Front impact, track pack, or full body'},
      {label: 'Finish', value: 'Gloss, matte, or stealth satin'},
      {label: 'Studio Stay', value: 'Multi-day bay booking'},
      {label: 'Prep Required', value: 'Decon wash & surface inspection'},
      {label: 'Pairing', value: 'Compatible with ceramic or graphene topcoats'},
    ],
    included: [
      'Bay walkaround and paint thickness / condition check',
      'Hand wash, iron decontamination, and clay prep',
      'Panel-by-panel film alignment with wrapped edges where suitable',
      'Post-install lighting inspection and edge-check guidance',
      'Written washing and curing notes supplied at handover',
    ],
    whatItDoes: [
      'Helps absorb light stone chips, sandblasting, and road grit on painted panels',
      'Provides a replaceable physical surface over factory clear coat',
      'Available in gloss to match paint or satin/matte to mute reflections',
    ],
    whatItDoesNot: [
      'Does not stop heavy dents, deep curbs, or severe collision damage',
      'Does not fix deep existing scratches or peeling clear coat underneath',
      'Requires gentle hand washing to keep edges and surface clean',
    ],
    careNote:
      'Wait for the studio-recommended curing period before washing or hitting highway speeds in heavy rain. Skip automated brush washes and avoid blasting film edges directly with a pressure washer wand.',
    startingPrice: 'From $X,XXX (Est.)',
  },
  {
    id: 'ceramic',
    slug: 'ceramic-coating',
    path: '/services/ceramic-coating',
    index: '02',
    code: 'SiO₂',
    title: 'Ceramic Coating',
    shortTitle: 'Ceramic Coating',
    metaTitle: 'Ceramic Coating (SiO₂) — Auto Alchemy',
    metaDescription:
      'Liquid SiO₂ ceramic coating for enhanced gloss, water beading, and simpler wash maintenance. Placeholder pricing and details.',
    summary:
      'Liquid silica coating bonded to decontaminated, polished paintwork. Deepens gloss, sheds water fast, and makes routine garage washes far quicker.',
    detailIntro:
      'A ceramic coating bonds directly to properly prepared paint, glass, trim, or PPF. It creates a crisp, slick surface that sheds water and everyday grime so your car stays cleaner between washes.',
    image: STUDIO_MEDIA.specCeramic,
    imageAlt: 'Close-up of jet-black muscle car hood scoop beaded tightly with water droplets under overhead garage lights',
    placeholderLabel: 'Placeholder Photo · Ceramic Beading',
    specs: [
      {label: 'Layer Type', value: 'Bonded liquid SiO₂ coating'},
      {label: 'Coverage', value: 'Paint, trim, glass, and wheel options'},
      {label: 'Finish', value: 'High-clarity wet gloss'},
      {label: 'Studio Stay', value: 'Scheduled post-polish cure'},
      {label: 'Prep Required', value: 'Decon wash, polish & panel wipe'},
      {label: 'Pairing', value: 'Often applied over front-end PPF'},
    ],
    included: [
      'Inspection under overhead lighting before polishing begins',
      'Multi-step decontamination wash and clay treatment',
      'Single- or multi-stage machine polishing to sharpen paint clarity',
      'Residue-free panel wipe prior to liquid SiO₂ application',
      'Controlled indoor curing and simple maintenance wash sheet',
    ],
    whatItDoes: [
      'Creates tight water beading and strong surface slickness',
      'Simplifies routine washing and drying by reducing dirt grip',
      'Helps resist light chemical staining from bugs and road film when cleaned promptly',
    ],
    whatItDoesNot: [
      'Does not stop stone chips, rock impacts, or deep key scratches',
      'Does not eliminate the need for regular hand washing',
      'Still needs drying after rain or hard-water sprinklers to avoid mineral spots',
    ],
    careNote:
      'Keep the car dry indoors during the initial cure window confirmed at pickup. Stick to pH-neutral car shampoo, clean wash mitts, and soft drying towels to preserve hydrophobic behaviour.',
    startingPrice: 'From $X,XXX (Est.)',
  },
  {
    id: 'graphene',
    slug: 'graphene-coating',
    path: '/services/graphene-coating',
    index: '03',
    code: 'GRPH',
    title: 'Graphene Coating',
    shortTitle: 'Graphene Coating',
    metaTitle: 'Graphene Coating — Auto Alchemy',
    metaDescription:
      'Carbon-infused graphene surface coating designed for slick water sheeting and deep dark-paint clarity. Placeholder pricing and details.',
    summary:
      'Carbon-infused protective coating built for slick water sheeting, dark-paint depth, and reduced mineral water spotting on daily-driven muscle.',
    detailIntro:
      'Graphene-infused coatings blend carbon platelets into the protective carrier to deliver a very slick feel, strong sheeting action, and a warm deep reflection—popular on black, dark grey, and metallic builds.',
    image: STUDIO_MEDIA.specGraphene,
    imageAlt: 'Wide black forged muscle car rear wheel and glossy dark quarter panel over concrete floor with faint orange bay stripe',
    placeholderLabel: 'Placeholder Photo · Graphene Finish',
    specs: [
      {label: 'Layer Type', value: 'Graphene-infused polymer layer'},
      {label: 'Coverage', value: 'Bare paint or layered over PPF'},
      {label: 'Finish', value: 'Deep slick reflective sheen'},
      {label: 'Studio Stay', value: 'Controlled indoor curing'},
      {label: 'Prep Required', value: 'Decon wash, polish & panel wipe'},
      {label: 'Best Suited For', value: 'Daily drivers & dark finishes'},
    ],
    included: [
      'Condition walkaround and gloss assessment in the bay',
      'Safe hand wash, iron fallout removal, and clay bar treatment',
      'Machine refinement to reduce visible light haze and swirls',
      'Measured panel-by-panel graphene coating application and leveling',
      'Indoor cure time plus handover care walkthrough',
    ],
    whatItDoes: [
      'Delivers slick water sheeting and reduced dirt retention during wet driving',
      'Enhances surface depth and warm reflection on darker paint colours',
      'Formulated to help reduce stubborn mineral water-spot buildup',
    ],
    whatItDoesNot: [
      'Does not act as rock-chip armor like polyurethane PPF',
      'Does not make paint scratch-proof against brush washes or dry wiping',
      'Still benefits from timely rinsing of bird droppings and tree sap',
    ],
    careNote:
      'Follow the same safe hand-wash routine as ceramic coatings: pH-neutral soap, two-bucket or foam-rinse method, and gentle microfiber drying out of direct afternoon sun.',
    startingPrice: 'From $X,XXX (Est.)',
  },
];

export const GARAGE_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Enclosed Bay Prep',
    text: 'Every car is washed, decontaminated, and inspected indoors before any film or coating touches the panel.',
  },
  {
    index: '02',
    title: 'Plain Specs, Zero Hype',
    text: 'We explain clearly what PPF, ceramic, and graphene can and cannot do — no invented scores or vague guarantees.',
  },
  {
    index: '03',
    title: 'Custom Fit Scope',
    text: 'Mix front-impact film with full-body coatings or focus on single-panel refinement based on how you drive.',
  },
  {
    index: '04',
    title: 'Direct WhatsApp Quotes',
    text: 'Send your vehicle info and preferred service directly from our validated booking form with zero account signup.',
  },
] as const;

export interface ComparisonRow {
  attribute: string;
  ppf: string;
  ceramic: string;
  graphene: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    attribute: 'Protection Format',
    ppf: 'Physical transparent film',
    ceramic: 'Liquid chemical coating (SiO₂)',
    graphene: 'Carbon-infused liquid coating',
  },
  {
    attribute: 'Stone Chip Defense',
    ppf: 'Strong physical barrier',
    ceramic: 'Not designed for impacts',
    graphene: 'Not designed for impacts',
  },
  {
    attribute: 'Light Swirl Resistance',
    ppf: 'Topcoat absorbs light marks',
    ceramic: 'Minor wash-marring reduction',
    graphene: 'Minor wash-marring reduction',
  },
  {
    attribute: 'Water & Dirt Shedding',
    ppf: 'Good (enhanced with coating)',
    ceramic: 'High tight water beading',
    graphene: 'High slick water sheeting',
  },
  {
    attribute: 'Water-Spot Behaviour',
    ppf: 'Standard rinse care',
    ceramic: 'Moderate spotting risk if left wet',
    graphene: 'Formulated to reduce spotting',
  },
  {
    attribute: 'Finish Options',
    ppf: 'Gloss or satin / matte',
    ceramic: 'Clear high gloss',
    graphene: 'Deep warm dark gloss',
  },
  {
    attribute: 'Typical Pairing',
    ppf: 'Front bumper, hood & fenders',
    ceramic: 'Full exterior over paint or PPF',
    graphene: 'Full exterior over dark paint or PPF',
  },
  {
    attribute: 'Price (Placeholder)',
    ppf: '$X,XXX – $X,XXX',
    ceramic: '$X,XXX – $X,XXX',
    graphene: '$X,XXX – $X,XXX',
  },
];

export interface ProcessGear {
  gear: '1' | '2' | '3' | '4';
  label: string;
  title: string;
  shortNote: string;
  detail: string;
}

export const PROCESS_GEARS: ProcessGear[] = [
  {
    gear: '1',
    label: 'Gear 1 · Intake',
    title: 'Walkaround & Paint Check',
    shortNote: 'Inspection under shop tubes',
    detail:
      'Every job starts on the bay floor. We inspect panel condition, discuss how you drive and store the car, and lock in exact scope and pricing before touching a wrench or polisher.',
  },
  {
    gear: '2',
    label: 'Gear 2 · Decon',
    title: 'Strip Wash & Clay Prep',
    shortNote: 'Safe hand wash & fallout removal',
    detail:
      'Gentle foam wash, iron decontamination, and clay bar treatment pull bonded brake dust and road film off the clear coat so film or coatings bond directly to clean paint.',
  },
  {
    gear: '3',
    label: 'Gear 3 · Refine',
    title: 'Machine Polish & Wipe',
    shortNote: 'Haze & swirl mark reduction',
    detail:
      'Targeted machine polishing sharpens reflection clarity across hoods, roofs, and quarters, followed by an alcohol panel wipe to leave bare, residue-free paint.',
  },
  {
    gear: '4',
    label: 'Gear 4 · Lock In',
    title: 'Install, Cure & Roll Out',
    shortNote: 'Protected handover in bay',
    detail:
      'Film is aligned edge-to-edge or coatings are laid panel by panel and cured indoors. Before pickup, we walk the finished paint under bright tubes and review simple wash care.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'rear-bay',
    src: STUDIO_MEDIA.galleryRear,
    alt: 'Fastback muscle car parked angled inside a concrete garage bay with racing orange stripe on the floor',
    label: 'Placeholder 01 · Bay Roll-Out',
    caption: 'Fastback rear quarter under shop tubes',
  },
  {
    id: 'front-stance',
    src: STUDIO_MEDIA.heroFront,
    alt: 'Low straight-on front view of a widebody black muscle car inside a dark concrete shop',
    label: 'Placeholder 02 · Front Stance',
    caption: 'Widebody matte finish in main bay',
  },
  {
    id: 'hood-scoop',
    src: STUDIO_MEDIA.specCeramic,
    alt: 'Jet-black muscle car hood scoop covered in tight water beads under shop LED strips',
    label: 'Placeholder 03 · Hydrophobic Macro',
    caption: 'Beading across dark hood scoop',
  },
  {
    id: 'rear-wheel',
    src: STUDIO_MEDIA.specGraphene,
    alt: 'Wide forged black wheel and meaty tire beside a glossy black muscle car quarter panel',
    label: 'Placeholder 04 · Wheel & Quarter',
    caption: 'Lower quarter depth and forged barrel',
  },
  {
    id: 'ppf-install',
    src: STUDIO_MEDIA.specPpf,
    alt: 'Technician smoothing clear PPF over the front fender of a dark muscle car in front of an orange tool chest',
    label: 'Placeholder 05 · Film Install',
    caption: 'Hand-laid clear film along fender line',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'ppf-vs-coating',
    question: 'What is the difference between PPF, ceramic, and graphene coating?',
    answer:
      'Paint protection film (PPF) is a physical transparent layer designed to help absorb light impacts and stone chips. Ceramic and graphene coatings are liquid chemical treatments that enhance surface gloss, slickness, and ease of cleaning, though they do not stop rock chips on their own. Many owners pair front-end PPF with a coating across the rest of the body.',
  },
  {
    id: 'pricing-quotes',
    question: 'How is final pricing determined?',
    answer:
      'All prices shown on this demo site are placeholders. Final quotes depend on vehicle size, panel complexity, current paint condition, and selected coverage. An in-person or photo inspection confirms exact scope and pricing before scheduling.',
  },
  {
    id: 'how-long',
    question: 'How long will my vehicle stay at the garage?',
    answer:
      'Timeframes vary with the package and level of paint preparation required. Once you share your vehicle details and preferred service via WhatsApp, the shop can confirm realistic drop-off and pickup dates.',
  },
  {
    id: 'new-cars',
    question: 'Do brand-new vehicles still need preparation before protection?',
    answer:
      'Yes. Even newly delivered cars can carry transport residue, light wash marks, or dealer-applied glaze. Decontamination and inspection are completed prior to any film or coating installation.',
  },
  {
    id: 'maintenance',
    question: 'How should I wash the car after pickup?',
    answer:
      'Skip automated brush washes and harsh alkaline degreasers. Hand washing with pH-neutral soap and clean microfiber towels keeps the finish performing as intended. Specific curing times and aftercare details are provided at handover.',
  },
];

export const NAV_LINKS = [
  {label: 'Home', to: '/', end: true},
  {label: 'Services', to: '/services', end: false},
  {label: 'Gallery', to: '/gallery', end: true},
  {label: 'About', to: '/about', end: true},
  {label: 'Contact', to: '/contact', end: true},
] as const;

export const FOOTER_EXTRA_LINKS = [
  {label: 'PPF Spec', to: '/services/ppf'},
  {label: 'Ceramic Coating', to: '/services/ceramic-coating'},
  {label: 'Graphene Coating', to: '/services/graphene-coating'},
  {label: 'Privacy Policy', to: '/privacy'},
] as const;
