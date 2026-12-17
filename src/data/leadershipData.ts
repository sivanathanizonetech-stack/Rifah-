export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  category: 'leadership' | 'speaker' | 'guest';
  initials: string;
  /** Optional asset filename placed under src/assets/guests/ */
  assetKey: string;
}

export const LEADERSHIP_PROFILES: PersonProfile[] = [
  {
    id: 'ameenul-hasan',
    name: 'S. Ameenul Hasan',
    role: 'National Chairman (event brochure designation)',
    category: 'leadership',
    initials: 'SAH',
    assetKey: 'national_chairman',
  },
  {
    id: 'younis-sait',
    name: 'Younis Sait',
    role: 'State President',
    category: 'leadership',
    initials: 'YS',
    assetKey: 'state_president',
  },
];

export const SPEAKER_PROFILES: PersonProfile[] = [
  {
    id: 'ms-asif-ali',
    name: 'Dr. M. S. Asif Ali',
    role: 'Managing Director, Majestic Maharaja Retail Pvt. Ltd.',
    category: 'speaker',
    initials: 'MSA',
    assetKey: 'asif_ali',
  },
  {
    id: 'prince-faraqualeeth-raja',
    name: 'Prince Faraqualeeth Raja',
    role: 'Trainer and Consultant.',
    category: 'speaker',
    initials: 'PFR',
    assetKey: 'prince',
  },
  {
    id: 'umer-muthar',
    name: 'Mr. Umer Muthar',
    role: 'Founder, Go Buttons.',
    category: 'speaker',
    initials: 'UM',
    assetKey: 'umer',
  },
  {
    id: 'reehana-ameer',
    name: 'Mrs. Reehana Ameer',
    role: 'Founder, SMAART Healthcare & SMAART Institute.',
    category: 'speaker',
    initials: 'RA',
    assetKey: 'reehana',
  },
];

export const GUEST_PROFILES: PersonProfile[] = [

  {
    id: 'ma-aleem',
    name: 'Prof. Dr. M. A. Aleem',
    role: 'Senior Neurologist, Epileptologist and Director, ABC Hospital.',
    category: 'guest',
    initials: 'MAA',
    assetKey: 'aleem',
  },
  {
    id: 'zameer-basha',
    name: 'Dr. A. Zameer Basha',
    role: 'SCuris Shanawaz Hospital.',
    category: 'guest',
    initials: 'AZB',
    assetKey: 'zameer',
  },
  {
    id: 'noor-mohamed',
    name: 'Noor Mohamed',
    role: 'Bharath Constructions.',
    category: 'guest',
    initials: 'NM',
    assetKey: 'noor',
  },
  {
    id: 'mohamed-rafi',
    name: 'Haji. Dr.M.N.Mohamed Rafi',
    role: 'B.E., D.Arch., D.Sc.,',
    category: 'guest',
    initials: 'MNR',
    assetKey: 'haji',
  },
  {
    id: 'muhammad-haneefa',
    name: 'Moulavi.Muhammad Haneefa Manbayee',
    role: 'State President Jamaat-e-Islami Hind , Tamil Nadu',
    category: 'guest',
    initials: 'MHM',
    assetKey: 'han',
  },
  {
    id: 'khaja-nazeemudeen',
    name: 'Dr. A.K. Khaja Nazeemudeen, D.Litt (USA)',
    role: 'Secretary & Correspondent, Jamal Mohamed College (Autonomous).',
    category: 'guest',
    initials: 'AKN',
    assetKey: 'khaja',
  },
];

