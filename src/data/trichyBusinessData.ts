export type BusinessCategory =
  | 'Industrial & Manufacturing'
  | 'MSME & Associations'
  | 'Wholesale & Commercial Markets'
  | 'Business Parks';

export type MapCategory =
  | 'All'
  | 'Industrial Estates'
  | 'MSME Associations'
  | 'Commercial Markets'
  | 'Business Parks';

export interface TrichyBusinessLocation {
  id: string;
  name: string;
  category: BusinessCategory;
  mapCategory: Exclude<MapCategory, 'All'>;
  area: string;
  description: string;
  imageKey: 'industrial' | 'msme' | 'wholesale' | 'park';
  lat: number;
  lng: number;
  googleMapsUrl: string;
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
    
  },

];

export const MAP_CATEGORIES: MapCategory[] = [
  'All',
  'Industrial Estates',
  'MSME Associations',
  'Commercial Markets',
  'Business Parks',
];
