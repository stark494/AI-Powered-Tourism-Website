export type ReligionTradition = 
  | 'Hinduism' 
  | 'Buddhism' 
  | 'Sikhism' 
  | 'Jainism' 
  | 'Sufism' 
  | 'Christianity'
  | 'Multi-Faith';

export type DestinationCategory = 
  | 'Ancient Temples'
  | 'Sacred Rivers & Ghats'
  | 'Ashrams & Retreats'
  | 'Jyotirlingas'
  | 'Char Dham'
  | 'Hill Shrines'
  | 'Heritage Pilgrimage';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  state: string;
  country: string;
  tagline: string;
  religiousSignificance: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  traditions: ReligionTradition[];
  categories: DestinationCategory[];
  bestTimeToVisit: string;
  idealDurationDays: number;
  popularityScore: number; // 1 - 100
  seniorFriendlyScore: number; // 1 - 5
  tags: string[];
  climate: string;
  howToReach: {
    air: string;
    train: string;
    road: string;
  };
  localTransportation: string[];
  culturalEtiquette: string[];
  safetyTips: string[];
  mustTrySatvikFood: string[];
  recommendedStayTypes: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  featuredTemples: string[]; // Temple IDs
  ghatsOrSpots: string[];
}

export interface Temple {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  destinationName: string;
  state: string;
  mainDeity: string;
  tradition: ReligionTradition;
  image: string;
  galleryImages?: string[];
  summary: string;
  historyAndSignificance: string;
  timings: string;
  aartiTimings: {
    name: string;
    time: string;
    description?: string;
  }[];
  dressCode: {
    men: string;
    women: string;
    general: string;
  };
  entryFee: string;
  vipDarshanInfo: string;
  accessibility: {
    wheelchairAvailable: boolean;
    batteryCars: boolean;
    rampAccess: boolean;
    elevators: boolean;
    seniorCitizenQueue: boolean;
    walkingDistanceMeters: number;
    notes: string;
  };
  majorFestivals: string[];
  rulesAndEtiquette: string[];
  nearbyPlaces: string[];
  nearbyAccommodation: string;
  aiTips: string;
  isVerified: boolean;
}

export interface Festival {
  id: string;
  name: string;
  tradition: ReligionTradition;
  destinationId: string;
  destinationName: string;
  monthTimeframe: string;
  significance: string;
  crowdLevel: 'Moderate' | 'High' | 'Extremely High' | 'Peak Kumbh Scale';
  keyRituals: string[];
  travelAdvice: string;
  accommodationAdvice: string;
  aiTripRecommendation: string;
  image: string;
}

export interface ActivityItem {
  time: string;
  title: string;
  location: string;
  description: string;
  duration: string;
  category: 'Darshan' | 'Ritual' | 'Transit' | 'Satvik Meal' | 'Rest' | 'Exploration' | 'Spiritual Discourse';
  estimatedCostInr: number;
  aiRecommendation?: string;
  seniorFriendlyTip?: string;
  image?: string;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  theme: string;
  activities: ActivityItem[];
  dayEstimatedCostInr: number;
  dayTravelNotes?: string;
}

export interface BudgetBreakdown {
  transportation: number;
  accommodation: number;
  foodPrasadam: number;
  localTravel: number;
  poojaActivities: number;
  total: number;
}

export interface PilgrimageItinerary {
  id: string;
  tripTitle: string;
  fromLocation: string;
  destinationNames: string[];
  durationDays: number;
  travelerType: 'Solo' | 'Couple' | 'Family' | 'Seniors' | 'Group';
  numTravelers: number;
  budgetPace: 'Modest' | 'Comfort' | 'Premium';
  seniorFriendly: boolean;
  withChildren: boolean;
  preferences: string[];
  days: DayPlan[];
  budget: BudgetBreakdown;
  suggestedRoute: string[];
  transitAdvice: string;
  seniorCitizenGuidelines: string[];
  packingChecklist: string[];
  etiquetteTips: string[];
  createdAt: string;
  aiVerified: boolean;
}

export interface SavedTrip {
  id: string;
  title: string;
  destinations: string[];
  startDate?: string;
  endDate?: string;
  numTravelers: number;
  budgetEstimateInr: number;
  savedPlaces: string[];
  itinerary: PilgrimageItinerary;
  status: 'Planning' | 'Confirmed' | 'Completed';
  notes?: string;
}

export interface RouteStop {
  id: string;
  city: string;
  state: string;
  recommendedDays: number;
  distanceFromPreviousKm?: number;
  travelTimeFromPrevious?: string;
  transitOptions?: string[];
  mustVisitSites: string[];
}

export interface NearByPlace {
  id: string;
  name: string;
  category: 'Temple' | 'Ghat' | 'Satvik Dining' | 'Ashram' | 'Hospital' | 'Parking' | 'Transit';
  distanceKm: number;
  rating: number;
  address: string;
  description: string;
  timings?: string;
  phone?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
  itineraryPreview?: Partial<PilgrimageItinerary>;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
  preferences: {
    spiritualInterests: string[];
    preferredTraditions: ReligionTradition[];
    walkingTolerance: 'Low' | 'Medium' | 'High';
    dietaryPreference: 'Strict Satvik' | 'Pure Veg' | 'Jain Food' | 'Any';
    seniorCitizenTraveling: boolean;
  };
}
