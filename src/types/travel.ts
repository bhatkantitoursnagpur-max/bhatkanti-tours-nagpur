export interface BusinessInfo {
  name: string;
  tagline: string;
  location: string;
  email: string;
  whatsappNumber: string;
  whatsappDigits: string;
  defaultWhatsappMessage: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
}

export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  fallbackImage: string;
  bestTime: string;
  highlights: string[];
}

export interface ItineraryDay {
  day: string;
  title: string;
  details: string;
}

export interface TourPackage {
  id: string;
  destinationId: string;
  destination: string;
  name: string;
  duration: string;
  attractions: string[];
  suitableFor: string;
  travellerTags: string[];
  image: string;
  fallbackImage: string;
  summary: string;
  inclusionsNote: string;
  sampleItinerary: ItineraryDay[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  quickReplies?: string[];
  whatsappUrl?: string;
  referenceNumber?: string;
}
