export const VENUE_CONFIG = {
  name: 'Ashish Garden',
  wordmark: 'ASHISH GARDEN',
  shortLocation: 'Pragati Vihar Colony, Chandausi',
  fullAddress:
    'Pragati Vihar Colony, Near Hero Agency, Ashok Nagar, Chandausi, 244412, Uttar Pradesh',
  landmark: 'Near Hero Agency, Ashok Nagar',
  cityStatePin: 'Chandausi, 244412, Uttar Pradesh',
  phoneDisplay: '+91 94110 95581',
  whatsappNumber: '919411095581',
  telHref: 'tel:+919411095581',
  visitingHours: '9:00 AM to 7:00 PM daily',
  startingTariff: '₹39,500',
  startingTariffNote: 'Bookings from ₹39,500',
  capacitySeated: '700 Seated',
  capacityFloating: '800 Floating',
  parkingCapacity: '100+ Cars',
  guestRoomsSummary: 'AC Rooms Available',
  ratingScore: '4.1',
  reviewCount: '722+',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ashish+Garden+Pragati+Vihar+Colony+Near+Hero+Agency+Ashok+Nagar+Chandausi+244412+Uttar+Pradesh',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${VENUE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
