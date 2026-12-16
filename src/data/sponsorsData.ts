export interface SponsorEntry {
  id: string;
  name: string;
  tier: 'title' | 'co' | 'associate';
  /** Filename stem inside src/assets/sponsors/ (png, webp, svg, jpg) */
  assetKey: string;
  monogram: string;
}

export const TITLE_SPONSOR: SponsorEntry = {
  id: 'auto-idea',
  name: 'AUTO iDEA',
  tier: 'title',
  assetKey: 'auto-idea',
  monogram: 'Ai',
};

export const CO_SPONSORS: SponsorEntry[] = [
  {
    id: 'bright-lumiere',
    name: 'BRIGHT LUMIERE',
    tier: 'co',
    assetKey: 'bright-lumiere',
    monogram: 'BL',
  },
  {
    id: 'log',
    name: 'L.O.G',
    tier: 'co',
    assetKey: 'log',
    monogram: 'L.O.G',
  },
  {
    id: 'al-prince-home-care',
    name: 'AL-PRINCE HOME CARE',
    tier: 'co',
    assetKey: 'al-prince-home-care',
    monogram: 'AP',
  },
  {
    id: 'essar-steel-industries',
    name: 'ESSAR STEEL INDUSTRIES',
    tier: 'co',
    assetKey: 'essar-steel-industries',
    monogram: 'ES',
  },
  {
    id: 'trend',
    name: 'TREND',
    tier: 'co',
    assetKey: 'trend',
    monogram: 'TR',
  },
  {
    id: 'arcoking-doors',
    name: 'ARCOKING DOORS',
    tier: 'co',
    assetKey: 'arcoking-doors',
    monogram: 'AD',
  },
];

export const ASSOCIATE_SPONSORS: SponsorEntry[] = [
  {
    id: 'articarm',
    name: 'ArticaRM',
    tier: 'associate',
    assetKey: 'articarm',
    monogram: 'AR',
  },
  {
    id: 'yasin',
    name: 'YASIN',
    tier: 'associate',
    assetKey: 'yasin',
    monogram: 'YS',
  },
  {
    id: 'arr',
    name: 'A.R.R.',
    tier: 'associate',
    assetKey: 'arr',
    monogram: 'ARR',
  },
  {
    id: 'majestic-maharaja',
    name: 'MAJESTIC MAHARAJA',
    tier: 'associate',
    assetKey: 'majestic-maharaja',
    monogram: 'MM',
  },
  {
    id: 'jallani',
    name: 'JALLANI',
    tier: 'associate',
    assetKey: 'jallani',
    monogram: 'JL',
  },
  {
    id: 'apple-agency',
    name: 'APPLE AGENCY',
    tier: 'associate',
    assetKey: 'apple-agency',
    monogram: 'AA',
  },
  {
    id: 'anbu-group-of-companies',
    name: 'ANBU GROUP OF COMPANIES',
    tier: 'associate',
    assetKey: 'anbu-group-of-companies',
    monogram: 'AG',
  },
];
