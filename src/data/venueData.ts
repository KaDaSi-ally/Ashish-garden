export type OccasionType =
  | 'Wedding'
  | 'Reception'
  | 'Ring Ceremony'
  | 'Mehendi & Sangeet'
  | 'Family Stay';

export type GuestCountBand =
  | 'Under 150 guests'
  | '150 to 350 guests'
  | '350 to 550 guests'
  | '550 to 800 guests';

export type SpaceTabId = 'lawn-banquet' | 'guest-rooms' | 'catering-decor';

export type GalleryCategoryId = 'all' | 'night' | 'stage' | 'rooms';

export type ImageAspectRatio = '16/9' | '4/3';

export interface VenuePhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  lightingLabel: string;
  areaLabel: string;
  categories: Exclude<GalleryCategoryId, 'all'>[];
  aspectRatio: ImageAspectRatio;
  suggestedOccasion: OccasionType;
}

export interface SpaceTabItem {
  id: SpaceTabId;
  label: string;
  eyebrow: string;
  heading: string;
  summary: string;
  photo: VenuePhoto;
  specs: { label: string; value: string }[];
  flowNote: string;
}

export interface PolicyItem {
  id: string;
  question: string;
  summary: string;
  details: string;
}

export const OCCASION_OPTIONS: OccasionType[] = [
  'Wedding',
  'Reception',
  'Ring Ceremony',
  'Mehendi & Sangeet',
  'Family Stay',
];

export const GUEST_COUNT_OPTIONS: GuestCountBand[] = [
  'Under 150 guests',
  '150 to 350 guests',
  '350 to 550 guests',
  '550 to 800 guests',
];

export const VENUE_PHOTOS: Record<string, VenuePhoto> = {
  heroLawn: {
    id: 'hero-lawn',
    src: '/images/hero-main-lawn.jpg',
    alt: 'Ashish Garden twilight marriage lawn and illuminated banquet pavilion in Chandausi',
    title: 'Main Lawn and Banquet Pavilion at Dusk',
    caption:
      'Open manicured lawn facing the illuminated pavilion, laid out for grand wedding entries and evening gatherings.',
    lightingLabel: 'Evening Lighting',
    areaLabel: 'Grand Lawn',
    categories: ['night'],
    aspectRatio: '16/9',
    suggestedOccasion: 'Wedding',
  },
  nightReception: {
    id: 'night-reception',
    src: '/images/gallery-night-reception.jpg',
    alt: 'Evening wedding reception tables under warm overhead string lights on the Ashish Garden lawn',
    title: 'Warm String Lights for Evening Receptions',
    caption:
      'Overhead warm bulbs and round table seating keep dinner service calm and well lit after sunset.',
    lightingLabel: 'Night Lighting',
    areaLabel: 'Reception Lawn',
    categories: ['night'],
    aspectRatio: '4/3',
    suggestedOccasion: 'Reception',
  },
  stageMandap: {
    id: 'stage-mandap',
    src: '/images/gallery-stage-mandap.jpg',
    alt: 'Floral wedding mandap and stage draped in warm ivory cloth with brass urli bowls at Ashish Garden',
    title: 'Floral Mandap and Stage Framing',
    caption:
      'Wide level lawn staging accommodates traditional mandaps, varmala stages, and clear sightlines for family seating.',
    lightingLabel: 'Twilight & Night',
    areaLabel: 'Stage & Mandap',
    categories: ['stage', 'night'],
    aspectRatio: '4/3',
    suggestedOccasion: 'Wedding',
  },
  daytimeLawn: {
    id: 'daytime-lawn',
    src: '/images/gallery-daytime-lawn.jpg',
    alt: 'Daytime ceremony seating arranged across the sunlit green lawn and shaded veranda',
    title: 'Daytime Ceremony and Shaded Veranda',
    caption:
      'Natural shade along the perimeter trees and covered pavilion keeps morning rituals and afternoon pheras comfortable.',
    lightingLabel: 'Daylight View',
    areaLabel: 'Stage & Mandap',
    categories: ['stage'],
    aspectRatio: '4/3',
    suggestedOccasion: 'Ring Ceremony',
  },
  guestRoom: {
    id: 'guest-room',
    src: '/images/space-ac-guest-room.jpg',
    alt: 'Air-conditioned family guest room with crisp white linens, wood headboard, and natural daylight',
    title: 'Air-Conditioned Family Guest Suite',
    caption:
      'Quiet AC rooms on the same grounds let elders, bridal families, and outstation relatives rest steps from the lawn.',
    lightingLabel: 'Daylight Interior',
    areaLabel: 'Guest Rooms',
    categories: ['rooms'],
    aspectRatio: '4/3',
    suggestedOccasion: 'Family Stay',
  },
  banquetDining: {
    id: 'banquet-dining',
    src: '/images/space-banquet-dining.jpg',
    alt: 'Indoor banquet hall with brass chafing buffet line, warm chandeliers, and wide guest aisle',
    title: 'Covered Banquet Hall and Buffet Flow',
    caption:
      'Wide dining aisles separate buffet counters from seated tables so elders and large groups move without crowding.',
    lightingLabel: 'Indoor Lighting',
    areaLabel: 'Banquet & Dining',
    categories: ['night', 'stage'],
    aspectRatio: '4/3',
    suggestedOccasion: 'Reception',
  },
};

export const GALLERY_LIST: VenuePhoto[] = [
  VENUE_PHOTOS.nightReception,
  VENUE_PHOTOS.stageMandap,
  VENUE_PHOTOS.daytimeLawn,
  VENUE_PHOTOS.guestRoom,
  VENUE_PHOTOS.banquetDining,
  VENUE_PHOTOS.heroLawn,
];

export const GALLERY_FILTERS: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'All Views' },
  { id: 'night', label: 'Night Lighting' },
  { id: 'stage', label: 'Stage & Mandap' },
  { id: 'rooms', label: 'Guest Rooms' },
];

export const SPEC_BAR_ITEMS = [
  {
    label: 'Event Capacity',
    value: '700 Seated / 800 Floating',
    note: 'Lawn and banquet combined',
  },
  {
    label: 'Guest Rooms',
    value: 'AC Rooms Available',
    note: 'On-site bridal and family stay',
  },
  {
    label: 'Parking',
    value: '100+ Cars',
    note: 'Dedicated compound parking',
  },
  {
    label: 'Starting Tariff',
    value: '₹39,500+',
    note: 'Varies by date and occasion',
  },
] as const;

export const SPACE_TABS: SpaceTabItem[] = [
  {
    id: 'lawn-banquet',
    label: 'Grand Lawn & Banquet',
    eyebrow: '01. Event Grounds',
    heading: 'One open lawn and covered hall built for smooth guest flow',
    summary:
      'Host a full Chandausi wedding without splitting guests across distant addresses. The open lawn handles baraat welcome, stage, and mandap while the adjoining banquet hall provides covered seating and weather backup.',
    photo: VENUE_PHOTOS.banquetDining,
    specs: [
      { label: 'Seating Capacity', value: 'Up to 700 seated guests' },
      { label: 'Floating Capacity', value: 'Up to 800 floating guests' },
      { label: 'Best Suited For', value: 'Weddings, Receptions, Ring Ceremonies, Sangeet' },
      { label: 'Guest Circulation', value: 'Separate entry, stage zone, and buffet corridor' },
      { label: 'Parking Access', value: '100+ cars parked inside dedicated venue grounds' },
    ],
    flowNote:
      'Elders can walk directly between the covered hall, dining tables, and main lawn without crossing vehicle lanes.',
  },
  {
    id: 'guest-rooms',
    label: 'Guest Rooms & Comfort',
    eyebrow: '02. On-Site Stays',
    heading: 'Air-conditioned rooms for bridal prep and outstation family',
    summary:
      'When relatives travel from Moradabad, Sambhal, or nearby towns, keeping everyone on the same property saves hours of coordination. Rooms sit steps away from the ceremony area so elders can rest whenever needed.',
    photo: VENUE_PHOTOS.guestRoom,
    specs: [
      { label: 'Climate Control', value: 'Split AC rooms ready for summer and humid evenings' },
      { label: 'Ideal Use', value: 'Bridal dressing, groom family prep, overnight stays' },
      { label: 'Room Access', value: 'Short walk from both banquet hall and main lawn' },
      { label: 'Standalone Bookings', value: 'Available with wedding bookings or family stays' },
      { label: 'Visiting Hours', value: 'Inspect rooms in person daily, 9:00 AM to 7:00 PM' },
    ],
    flowNote:
      'Ask during your date inquiry how many AC rooms you want held alongside your wedding or reception booking.',
  },
  {
    id: 'catering-decor',
    label: 'Catering & Decor Flexibility',
    eyebrow: '03. Planning Freedom',
    heading: 'Clear setup rules without surprise vendor charges',
    summary:
      'Every family has its own halwai, catering preferences, and floral style. We confirm lighting, stage space, kitchen utility access, and setup hours upfront during your visit so wedding day runs on schedule.',
    photo: VENUE_PHOTOS.stageMandap,
    specs: [
      { label: 'Stage & Mandap', value: 'Open lawn and hall layouts support custom floral stages' },
      { label: 'Catering Setup', value: 'Dedicated buffet zones and service area for smooth plates' },
      { label: 'Lighting Options', value: 'Warm ambient night lighting across lawn and pavilion' },
      { label: 'Starting Tariff', value: 'Venue bookings start from ₹39,500' },
      { label: 'Setup Coordination', value: 'Load-in timing confirmed in writing when booking' },
    ],
    flowNote:
      'Bring your decorator or catering requirements on a site visit and walk the exact kitchen, power, and stage points with our desk.',
  },
];

export const VENUE_POLICIES: PolicyItem[] = [
  {
    id: 'booking-steps',
    question: 'How do we check a date and confirm a booking?',
    summary: 'WhatsApp check first, then a quick visit in Chandausi to lock your date.',
    details:
      'Send your preferred date, occasion, and approximate guest count on WhatsApp or call +91 94110 95581. Once we confirm availability, visit Ashish Garden between 9:00 AM and 7:00 PM to walk the lawn, banquet hall, and AC rooms, finalize your package starting from ₹39,500, and block your date with an advance receipt.',
  },
  {
    id: 'catering-decor',
    question: 'What are the rules for catering, halwai, and stage decor?',
    summary: 'Flexible setup with clear kitchen access and setup timelines agreed upfront.',
    details:
      'You can plan traditional family menus, live chaat counters, and custom floral mandaps or stage decor. Exact kitchen space, power load, music cutoff time, and decorator setup hours are written down clearly during booking so there are no last-minute surprises on event day.',
  },
  {
    id: 'parking-access',
    question: 'Is there enough parking for baraat vehicles and outstation cars?',
    summary: 'Dedicated space for 100+ cars near Hero Agency, Ashok Nagar.',
    details:
      'Ashish Garden has dedicated parking capacity for 100+ cars right on the venue approach in Pragati Vihar Colony. Because we are right near Hero Agency in Ashok Nagar, outstation drivers from Chandausi bypass and nearby towns find the gate easily without narrow lane bottlenecks.',
  },
  {
    id: 'visiting-hours',
    question: 'When can our family visit the lawn and inspect the AC rooms?',
    summary: 'Open daily from 9:00 AM to 7:00 PM for walk-ins and scheduled visits.',
    details:
      'Our venue office is open every day from 9:00 AM to 7:00 PM. If you want to see evening lighting or inspect rooms before an ongoing event starts, message us on WhatsApp before leaving so someone is ready to walk you through all spaces.',
  },
];

export const FACTUAL_TRUST_STRENGTHS = [
  {
    label: 'Large Gathering Capacity',
    detail: '700 seated and 800 floating guests across lawn and banquet hall.',
  },
  {
    label: 'Dedicated 100+ Car Parking',
    detail: 'Off-street compound parking near Hero Agency, Ashok Nagar.',
  },
  {
    label: 'On-Site AC Guest Rooms',
    detail: 'Comfortable family rooms steps away from ceremony areas.',
  },
  {
    label: 'Transparent Starting Tariff',
    detail: 'Clear bookings starting from ₹39,500 with daily 9:00 AM to 7:00 PM visits.',
  },
] as const;
