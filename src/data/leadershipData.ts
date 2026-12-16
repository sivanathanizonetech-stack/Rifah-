export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  category: 'leadership' | 'speaker' | 'guest';
  initials: string;
  /** Optional asset filename placed under src/assets/leaders, speakers, or guests */
  assetKey: string;
}

export const LEADERSHIP_PROFILES: PersonProfile[] = [
  {
    id: 'ameenul-hasan',
    name: 'S. Ameenul Hasan',
    role: 'National Chairman (event brochure designation)',
    category: 'leadership',
    initials: 'SAH',
    assetKey: 's-ameenul-hasan',
  },
  {
    id: 'younis-sait',
    name: 'Younis Sait',
    role: 'State President',
    category: 'leadership',
    initials: 'YS',
    assetKey: 'younis-sait',
  },
];

export const SPEAKER_PROFILES: PersonProfile[] = [
  {
    id: 'ms-asif-ali',
    name: 'Dr. M. S. Asif Ali',
    role: 'Managing Director, Majestic Maharaja Retail Pvt. Ltd.',
    category: 'speaker',
    initials: 'MSA',
    assetKey: 'dr-ms-asif-ali',
  },
  {
    id: 'prince-faraqualeeth-raja',
    name: 'Prince Faraqualeeth Raja',
    role: 'Trainer and Consultant.',
    category: 'speaker',
    initials: 'PFR',
    assetKey: 'prince-faraqualeeth-raja',
  },
  {
    id: 'umer-muthar',
    name: 'Mr. Umer Muthar',
    role: 'Founder, Go Buttons.',
    category: 'speaker',
    initials: 'UM',
    assetKey: 'umer-muthar',
  },
  {
    id: 'reehana-ameer',
    name: 'Mrs. Reehana Ameer',
    role: 'Founder, SMAART Healthcare & SMAART Institute.',
    category: 'speaker',
    initials: 'RA',
    assetKey: 'reehana-ameer',
  },
];

export const GUEST_PROFILES: PersonProfile[] = [
  {
    id: 'khaja-nazeemudeen',
    name: 'Dr. A.K. Khaja Nazeemudeen, D.Litt (USA)',
    role: 'Secretary & Correspondent, Jamal Mohamed College (Autonomous).',
    category: 'guest',
    initials: 'AKN',
    assetKey: 'dr-ak-khaja-nazeemudeen',
  },
  {
    id: 'ma-aleem',
    name: 'Prof. Dr. M. A. Aleem',
    role: 'Senior Neurologist, Epileptologist and Director, ABC Hospital.',
    category: 'guest',
    initials: 'MAA',
    assetKey: 'prof-dr-ma-aleem',
  },
  {
    id: 'zameer-basha',
    name: 'Dr. A. Zameer Basha',
    role: 'SCuris Shanawaz Hospital.',
    category: 'guest',
    initials: 'AZB',
    assetKey: 'dr-a-zameer-basha',
  },
  {
    id: 'noor-mohamed',
    name: 'Noor Mohamed',
    role: 'Bharath Constructions.',
    category: 'guest',
    initials: 'NM',
    assetKey: 'noor-mohamed',
  },
];
