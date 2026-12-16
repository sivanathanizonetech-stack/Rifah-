export interface HighlightStat {
  id: string;
  targetNumber?: number;
  suffix?: string;
  displayLabel?: string;
  title: string;
  subtitle: string;
  footnote?: string;
  iconName: 'users' | 'mic' | 'store' | 'award';
}

export const EVENT_DETAILS = {
  presenter: 'AUTO iDEA presents',
  eventName: 'RIFAH ANNUAL CONCLAVE 2027',
  shortName: 'RIFAH Annual Conclave 2027',
  organiser: 'RIFAH Chamber of Commerce and Industry',
  hostLine: 'Hosted by RIFAH Trichy',
  chapters: 'An-Noor Chapter & Al-Kamar Chapter',
  theme: 'Collaboration for Sustainability',
  taglines: [
    'Building Partnerships',
    'Empowering Entrepreneurs',
    'Creating a Sustainable Future',
  ],
  dateLabel: '10 January 2027 (Sunday)',
  isoDate: '2027-01-10T09:00:00+05:30',
  venueName: 'Grand Empire Convention Hall',
  venueLocality: 'Kattur, Tiruchirappalli.',
  venueFullAddress:
    '27, Thanjavur Road, Opp. LIC of India, Kumaran Nagar, Pappakurichi, Kattur, Tiruchirappalli, Tamil Nadu 620013',
  venueCoordinates: {
    lat: 10.7867,
    lng: 78.7416,
  },
  venueGoogleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Grand+Empire+Convention+Hall+Kattur+Tiruchirappalli',
  // Official destination URL for Frame 11 QR code; configure VITE_EVENT_URL before publishing.
  officialDestinationUrl: import.meta.env.VITE_EVENT_URL?.trim() || '',
};

export const ABOUT_FOCUS_ITEMS = [
  {
    id: 'networking',
    title: 'Business Networking',
    description:
      'Connecting regional and international entrepreneurs in an atmosphere of mutual trust and ethical commerce.',
  },
  {
    id: 'knowledge',
    title: 'Knowledge Sharing',
    description:
      'Practical wisdom from seasoned founders, corporate leaders, and specialist mentors across diverse sectors.',
  },
  {
    id: 'support',
    title: 'Entrepreneur Support',
    description:
      'Guidance, collaboration channels, and enterprise visibility tailored for emerging and scaling founders.',
  },
  {
    id: 'growth',
    title: 'Inclusive Growth',
    description:
      'Advancing sustainable value creation that uplifts businesses, communities, and the broader economic ecosystem.',
  },
];

export const CONCLAVE_HIGHLIGHTS: HighlightStat[] = [
  {
    id: 'participants',
    targetNumber: 700,
    suffix: '+',
    title: 'Business Participants',
    subtitle: 'Entrepreneurs, Traders & Industry Delegates',
    footnote: 'As advertised in the event poster; confirm final count.',
    iconName: 'users',
  },
  {
    id: 'speakers',
    targetNumber: 10,
    suffix: '',
    title: 'Eminent Speakers',
    subtitle: 'Visionary Leaders, Trainers & Mentors',
    iconName: 'mic',
  },
  {
    id: 'stalls',
    targetNumber: 25,
    suffix: '+',
    title: 'Exhibition Stalls',
    subtitle: 'Products, Services & Enterprise Showcase',
    iconName: 'store',
  },
  {
    id: 'awards',
    displayLabel: 'RIFAH',
    title: 'Awards',
    subtitle: 'Celebrating Excellence & Ethical Enterprise',
    iconName: 'award',
  },
];

export const NETWORKING_CARDS = [
  {
    id: 'leaders',
    title: 'Meet Industry Leaders',
    description:
      'Engage directly with respected business pioneers, chamber leaders, and distinguished guests across Tamil Nadu and beyond.',
    tag: 'Executive Access',
  },
  {
    id: 'partnerships',
    title: 'Partnership Opportunities',
    description:
      'Explore strategic alliances, distribution networks, and joint ventures grounded in shared ethics and reliability.',
    tag: 'Strategic Alliances',
  },
  {
    id: 'b2b',
    title: 'B2B Connections',
    description:
      'Discover vetted suppliers, buyers, and service partners across manufacturing, retail, healthcare, and technology.',
    tag: 'Direct Trade',
  },
  {
    id: 'exchange',
    title: 'Knowledge Exchange',
    description:
      'Share market insights, operational experience, and sustainable growth playbooks with fellow entrepreneurs.',
    tag: 'Peer Wisdom',
  },
];

export const SPONSORSHIP_TIERS = [
  {
    id: 'title-sponsor',
    tier: 'Title Sponsor',
    badge: 'Premier Partner',
    description:
      'Flagship headline presenter association across the RIFAH Annual Conclave 2027 invitation, main stage, and official communications.',
    highlights: [
      'Event presented in association with Title Sponsor',
      'Prime main-stage & backdrop brand presence',
      'Featured recognition in Sponsor Gallery',
    ],
  },
  {
    id: 'co-sponsor',
    tier: 'Co-Sponsor',
    badge: 'Key Partner',
    description:
      'Prominent executive brand visibility across conclave sessions, delegate communications, and curated networking touchpoints.',
    highlights: [
      'Featured Co-Sponsor brand placement',
      'Visibility across conclave collateral',
      'Priority exhibitor & delegate engagement',
    ],
  },
  {
    id: 'associate-sponsor',
    tier: 'Associate Sponsor',
    badge: 'Supporting Partner',
    description:
      'Strategic chamber partnership positioning your brand alongside thriving regional and national entrepreneurs.',
    highlights: [
      'Dedicated Associate Sponsor recognition',
      'Presence in official conclave gallery',
      'Direct access to B2B networking forums',
    ],
  },
];

export const INDIVIDUAL_BOOKINGS = [
  {
    id: 'exhibition-stall',
    title: 'Exhibition Stall',
    category: 'Showcase Space',
    prices: [{ label: 'Per Stall', amount: 10000, formatted: '₹10,000', unit: 'per stall' }],
    description:
      'Dedicated exhibition space at Grand Empire Convention Hall to showcase products, services, and brand literature to delegates.',
  },
  {
    id: 'outdoor-banner',
    title: 'Outdoor Banner Advertising',
    category: 'Venue Visibility',
    prices: [
      { label: 'Side-Facing Banner', amount: 5000, formatted: '₹5,000', unit: 'side-facing' },
      { label: 'Road-Facing Banner', amount: 10000, formatted: '₹10,000', unit: 'road-facing' },
    ],
    description:
      'High-visibility exterior banner placements along the convention venue approach and Thanjavur Road corridor.',
  },
  {
    id: 'led-wall',
    title: 'LED Wall Advertising',
    category: 'Digital Display',
    prices: [{ label: 'LED Screen Slot', amount: 5000, formatted: '₹5,000', unit: 'per placement' }],
    description:
      'High-impact digital brand display on the convention hall LED wall during summit sessions and networking intervals.',
  },
];
