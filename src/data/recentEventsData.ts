export interface RecentEventItem {
  id: string;
  title: string;
  chapter: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  eventUrl: string;
}

/** Latest 4 completed 2026 events sourced from https://rifah.org/events */
export const RECENT_EVENTS_2026: RecentEventItem[] = [
  {
    id: 'lucknow-marketing-sales-2026',
    title: 'Lucknow — Marketing and Sales Event',
    chapter: 'UP East',
    dateLabel: '17 December 2026',
    timeLabel: '02:00 PM',
    venue: 'Lucknow, UP East',
    eventUrl: 'https://rifah.org/events',
  },
  {
    id: 'udupi-bnm-2026',
    title: 'Udupi — Business Networking Meet',
    chapter: 'Karnataka',
    dateLabel: '16 December 2026',
    timeLabel: '06:30 PM',
    venue: 'Udupi Jilla Muslim Okkuta Hall, Karnataka',
    eventUrl: 'https://rifah.org/events',
  },
  {
    id: 'telangana-network-meet-2026',
    title: 'Telangana Members Network Meet',
    chapter: 'Telangana',
    dateLabel: '13 December 2026',
    timeLabel: '09:00 AM',
    venue: 'FTCCI, Lakdi Ka Pul, Hyderabad',
    eventUrl: 'https://rifah.org/events',
  },
  {
    id: 'maharashtra-sports-2026',
    title: 'Rifah Maharashtra Sports Event',
    chapter: 'Maharashtra',
    dateLabel: '11 December 2026',
    timeLabel: '11:00 AM',
    venue: 'Lonavala, Maharashtra',
    eventUrl: 'https://rifah.org/events',
  },
];
