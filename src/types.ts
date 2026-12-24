export type Language = 'en' | 'es' | 'fr' | 'de' | 'ja' | 'hi';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'INR';

export type TempleId = 'nagara' | 'dravidian' | 'stupa';

export type LightingMood = 'dawn' | 'golden' | 'dusk';

export type CameraPreset = 'hero' | 'elevated' | 'sanctum';

export type DestinationRegion = 'himalayan' | 'heritage' | 'coastal';

export type MembershipTierId = 'silver' | 'gold' | 'platinum';

export type BookingMode = 'membership' | 'single_tour';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  packageTitle: string;
  durationLabel: string;
  days: number;
  nights: number;
  region: DestinationRegion;
  image: string;
  templeId: TempleId;
  sacredSite: string;
  bestSeason: string;
  altitudeOrClimate: string;
  coordinates: {
    lat: string;
    lng: string;
    /** Normalized SVG coordinates on the 640x720 stylized India map */
    mapX: number;
    mapY: number;
  };
  highlights: string[];
  culturalEtiquette: string[];
  summary: string;
  itinerary: ItineraryDay[];
  singleTourBaseInr: number;
}

export interface MembershipPlan {
  id: MembershipTierId;
  name: string;
  audience: string;
  priceInr: number;
  originalPriceInr: number;
  discountPercent: number;
  maxTravellers: number;
  durationNote: string;
  hotelGrade: string;
  transport: string;
  featured: boolean;
  inclusions: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  tierLabel: string;
  city: string;
  destination: string;
}

export interface TempleModelMeta {
  id: TempleId;
  name: string;
  tradition: string;
  period: string;
  linkedDestinations: string[];
  summary: string;
  architecturalNotes: {
    label: string;
    detail: string;
  }[];
}

export interface BookingAddOns {
  multilingualGuide: boolean;
  airportMeetGreet: boolean;
  sacredRitualPass: boolean;
}

export interface BookingFormData {
  mode: BookingMode;
  tierId: MembershipTierId;
  destinationId: string;
  travellers: number;
  departureDate: string;
  fullName: string;
  email: string;
  phone: string;
  originCountry: string;
  preferredLanguage: Language;
  dietaryNote: string;
  specialRequests: string;
  addOns: BookingAddOns;
}

export interface BookingValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  originCountry?: string;
  departureDate?: string;
  travellers?: string;
}

export interface PriceBreakdown {
  baseInr: number;
  discountInr: number;
  addOnsInr: number;
  totalInr: number;
  annualTripPayableInr: number;
  perTravellerInr: number;
}

export interface SavedBooking {
  reference: string;
  createdAt: string;
  currency: Currency;
  status: 'Confirmed Inquiry' | 'Cancelled';
  data: BookingFormData;
  pricing: PriceBreakdown;
}
