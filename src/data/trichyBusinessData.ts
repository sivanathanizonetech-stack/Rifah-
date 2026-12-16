export type BusinessCategory =
  | 'Industrial & Manufacturing'
  | 'MSME & Associations'
  | 'Wholesale & Commercial Markets'
  | 'Business Parks'
  | 'Startups & Coworking';

export type MapCategory =
  | 'All'
  | 'Industrial Estates'
  | 'MSME Associations'
  | 'Commercial Markets'
  | 'Business Parks'
  | 'Coworking & Startups';

export interface TrichyBusinessLocation {
  id: string;
  name: string;
  category: BusinessCategory;
  mapCategory: Exclude<MapCategory, 'All'>;
  area: string;
  description: string;
  imageKey: 'industrial' | 'msme' | 'wholesale' | 'park' | 'coworking';
  lat: number;
  lng: number;
  googleMapsUrl: string;
  accessNote: string;
}

export const TRICHY_BUSINESS_LOCATIONS: TrichyBusinessLocation[] = [
  {
    id: 'sidco-thuvakudi',
    name: 'SIDCO Industrial Estate, Thuvakudi',
    category: 'Industrial & Manufacturing',
    mapCategory: 'Industrial Estates',
    area: 'Thuvakudi / Valavanthankottai Corridor',
    description:
      'Established TANSIDCO industrial cluster along the eastern NH corridor supporting precision fabrication, heavy engineering ancillaries, and industrial manufacturing units.',
    imageKey: 'industrial',
    lat: 10.79,
    lng: 78.83,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=10.79,78.83',
    accessNote: 'Industrial estate zone along the Tiruchirappalli–Thanjavur highway corridor; individual private factories require prior business appointment.',
  },
  {
    id: 'sidco-mathur',
    name: 'Mathur TANSIDCO Industrial Estate',
    category: 'Industrial & Manufacturing',
    mapCategory: 'Industrial Estates',
    area: 'Mathur, Southern Industrial Corridor',
    description:
      'Prominent small and medium enterprise industrial estate (~10 km from Trichy Airport) housing general engineering, fabrication, and furniture manufacturing enterprises.',
    imageKey: 'industrial',
    lat: 10.755,
    lng: 78.732,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Mathur+Industrial+Estate+Tiruchirappalli',
    accessNote: 'Managed industrial estate corridor; private manufacturing units operate by scheduled business visit.',
  },
  {
    id: 'tiditssia-ariyamangalam',
    name: 'TIDITSSIA & Ariyamangalam SIDCO Complex',
    category: 'MSME & Associations',
    mapCategory: 'MSME Associations',
    area: 'SIDCO Complex, Ariyamangalam',
    description:
      'Headquarters of the Tiruchirappalli District Tiny and Small Scale Industries Association (TIDITSSIA), anchoring MSME advocacy, industrial coordination, and supplier linkages.',
    imageKey: 'msme',
    lat: 10.80,
    lng: 78.75,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=TIDITSSIA+Ariyamangalam+Tiruchirappalli',
    accessNote: 'Central MSME association office inside the Ariyamangalam SIDCO Industrial Estate.',
  },
  {
    id: 'gandhi-market-big-bazaar',
    name: 'Gandhi Market & Big Bazaar Commercial District',
    category: 'Wholesale & Commercial Markets',
    mapCategory: 'Commercial Markets',
    area: 'Tharanallur & Fort Commercial Core',
    description:
      'Historic wholesale and retail trade nerve centre of Tiruchirappalli handling regional agricultural produce, textiles, spices, and wholesale distribution.',
    imageKey: 'wholesale',
    lat: 10.8158,
    lng: 78.698,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=10.8158,78.6980',
    accessNote: 'Open public commercial & wholesale district in central Tiruchirappalli.',
  },
  {
    id: 'elcot-it-park-navalpattu',
    name: 'ELCOT IT Park, Navalpattu',
    category: 'Business Parks',
    mapCategory: 'Business Parks',
    area: 'Navalpattu, Pudukkottai Highway',
    description:
      'Special Economic Zone (SEZ) and technology business park campus supporting IT/ITES firms, software delivery centres, and technology-enabled enterprises in Trichy.',
    imageKey: 'park',
    lat: 10.7353,
    lng: 78.7662,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=10.7353,78.7662',
    accessNote: 'Campus entry governed by SEZ security & prior company visitor pass.',
  },
  {
    id: 'thillai-nagar-coworking',
    name: 'Thillai Nagar Commercial & Coworking Hub',
    category: 'Startups & Coworking',
    mapCategory: 'Coworking & Startups',
    area: 'Thillai Nagar, Central Tiruchirappalli',
    description:
      'Active commercial and shared-workspace district home to coworking operators (including Trichy Coworks), business consultancies, and early-stage ventures.',
    imageKey: 'coworking',
    lat: 10.815,
    lng: 78.685,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Thillai+Nagar+Tiruchirappalli',
    accessNote: 'Central commercial district (~8 km from Grand Empire Convention Hall, Kattur).',
  },
];

export const MAP_CATEGORIES: MapCategory[] = [
  'All',
  'Industrial Estates',
  'MSME Associations',
  'Commercial Markets',
  'Business Parks',
  'Coworking & Startups',
];
