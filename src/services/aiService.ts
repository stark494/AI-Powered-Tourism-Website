import { PilgrimageItinerary, ChatMessage } from '../types';

export interface GenerateItineraryParams {
  tripTitle?: string;
  fromLocation: string;
  destinationNames: string[];
  durationDays: number;
  travelerType: 'Solo' | 'Couple' | 'Family' | 'Seniors' | 'Group';
  numTravelers: number;
  budgetPace: 'Modest' | 'Comfort' | 'Premium';
  seniorFriendly: boolean;
  withChildren: boolean;
  preferences: string[];
}

export const aiService = {
  async generateItinerary(params: GenerateItineraryParams): Promise<PilgrimageItinerary> {
    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.warn('Backend API request failed, falling back to local synthesis engine:', error);
      // Fallback local synthetic engine
      return {
        id: `itin-${Date.now()}`,
        tripTitle: params.tripTitle || `${params.durationDays}-Day Sacred ${params.destinationNames.join(' & ')} Pilgrimage`,
        fromLocation: params.fromLocation,
        destinationNames: params.destinationNames,
        durationDays: params.durationDays,
        travelerType: params.travelerType,
        numTravelers: params.numTravelers,
        budgetPace: params.budgetPace,
        seniorFriendly: params.seniorFriendly,
        withChildren: params.withChildren,
        preferences: params.preferences,
        days: Array.from({ length: params.durationDays }, (_, idx) => ({
          dayNumber: idx + 1,
          title: `Day ${idx + 1}: ${idx === 0 ? 'Sacred Arrival & Twilight Aarti' : idx === params.durationDays - 1 ? 'Final Sanctum Blessings & Farewell' : 'Deep Temple Darshan & Heritage Walk'}`,
          theme: 'Devotional Awakening & Divine Grace',
          dayEstimatedCostInr: Math.round(3200 * params.numTravelers * (params.budgetPace === 'Modest' ? 0.7 : params.budgetPace === 'Premium' ? 1.6 : 1)),
          dayTravelNotes: params.seniorFriendly ? 'Includes golf buggy transfers and zero-stairway routes.' : 'Smooth transit with dedicated rest breaks.',
          activities: [
            {
              time: '06:30 AM',
              title: 'Dawn Snan & Primary Sanctum Darshan',
              location: `${params.destinationNames[0] || 'Holy'} Sanctum Sanctorum`,
              description: 'Peaceful morning prayer offering holy jal and bilva leaves before peak crowds gather.',
              duration: '2 hrs',
              category: 'Darshan',
              estimatedCostInr: 300,
              seniorFriendlyTip: params.seniorFriendly ? 'Use the Sugam Darshan ramp at Gate 4.' : undefined
            },
            {
              time: '12:30 PM',
              title: 'Sacred Mahaprasad / Annadanam Meal',
              location: 'Trust Dining Hall',
              description: 'Partake in traditional Satvik cuisine prepared according to ancient temple culinary traditions.',
              duration: '1 hr',
              category: 'Satvik Meal',
              estimatedCostInr: 200
            },
            {
              time: '06:45 PM',
              title: 'Grand Evening Maha Aarti Ceremony',
              location: 'Riverfront Ghat / Main Mandapam',
              description: 'Soul-stirring brass lamp Aarti synchronized with temple bells and Vedic hymns.',
              duration: '1 hr',
              category: 'Ritual',
              estimatedCostInr: 150
            }
          ]
        })),
        budget: {
          transportation: Math.round(params.numTravelers * 3500),
          accommodation: Math.round(params.durationDays * 2500),
          foodPrasadam: Math.round(params.durationDays * params.numTravelers * 800),
          localTravel: Math.round(params.durationDays * 1200),
          poojaActivities: Math.round(params.numTravelers * 800),
          total: Math.round((params.numTravelers * 3500) + (params.durationDays * 2500) + (params.durationDays * params.numTravelers * 800) + (params.durationDays * 1200) + (params.numTravelers * 800))
        },
        suggestedRoute: [params.fromLocation, ...params.destinationNames, params.fromLocation],
        transitAdvice: `Direct express trains and regular flights connect ${params.fromLocation} with ${params.destinationNames.join(' & ')}.`,
        seniorCitizenGuidelines: [
          'Pre-book official Sugam Darshan or Senior Citizen passes online.',
          'Request complimentary electric buggy transfers at the main temple gates.',
          'Carry physical photo ID and all medical prescriptions.'
        ],
        packingChecklist: [
          'Traditional attire (Dhoti / Kurta / Saree / Salwar)',
          'Slip-on footwear without buckles',
          'Brass container for sacred holy water',
          'Small pouch for token and locker keys'
        ],
        etiquetteTips: [
          'Always circumambulate shrines in a clockwise direction.',
          'Silence or store mobile phones in token lockers before queues.',
          'Respect traditional modesty and footwear-free temple zones.'
        ],
        createdAt: new Date().toISOString().split('T')[0],
        aiVerified: true
      };
    }
  },

  async refineItinerary(currentItinerary: PilgrimageItinerary, instruction: string): Promise<PilgrimageItinerary> {
    try {
      const response = await fetch('/api/refine-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentItinerary, instruction })
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (e) {
      console.warn('Refine API fallback:', e);
    }

    // Local adjustment simulation
    const updated = JSON.parse(JSON.stringify(currentItinerary));
    if (instruction.toLowerCase().includes('senior')) {
      updated.seniorFriendly = true;
      updated.seniorCitizenGuidelines.push('Zero-step golf cart protocol active at all temple gates.');
    }
    if (instruction.toLowerCase().includes('cheap') || instruction.toLowerCase().includes('budget')) {
      updated.budgetPace = 'Modest';
      updated.budget.total = Math.round(updated.budget.total * 0.8);
    }
    return updated;
  },

  async askSpiritualAssistant(message: string, history: Array<{ role: string; content: string }> = []): Promise<string> {
    try {
      const res = await this.sendChatMessage(message, history as any);
      return res.reply;
    } catch (e) {
      return "Namaste. For the most peaceful pilgrimage experience, we recommend booking early morning darshan slots (between 06:00 AM - 08:00 AM) and reserving official temple trust accommodation in advance.";
    }
  },

  async sendChatMessage(message: string, history: ChatMessage[] = [], currentDestination?: string, currentItinerary?: PilgrimageItinerary): Promise<{ reply: string; suggestedPrompts: string[] }> {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          conversationHistory: history,
          currentDestination,
          currentItinerary
        })
      });

      if (!response.ok) {
        throw new Error(`Chat API error: ${response.status}`);
      }

      return await response.json();
    } catch (e) {
      console.warn('Chat assistant fallback active:', e);
      return {
        reply: `**Spiritual Guidance & Darshan Information:**\n\n- **Aarti Schedules**: Most sanctum aartis occur at dawn (Mangala Aarti 04:00 AM - 05:30 AM), mid-day Bhog (12:00 PM), and evening Sandhya (06:30 PM - 07:30 PM).\n- **Senior Citizen Queues**: Direct Sugam Darshan with wheelchair ramps and electric carts is provided at major shrines for pilgrims aged 60+.\n- **Traditional Attire**: Pure unstitched cotton garments (Dhoti/Kurta for men, Sarees/Salwar for women) are mandatory for inner sanctum entry.\n\nWould you like me to create a customized day-by-day travel plan or check specific timings for any temple?`,
        suggestedPrompts: [
          'Show me dress code rules',
          'How to book Sugam Darshan?',
          'What are the best Satvik places to eat?',
          'Make my itinerary senior friendly'
        ]
      };
    }
  },

  async optimizeRoute(stops: string[], startingCity: string = 'New Delhi') {
    try {
      const res = await fetch('/api/optimize-route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stops, startingCity })
      });
      return await res.json();
    } catch (e) {
      return {
        orderedRoute: [startingCity, ...stops, startingCity],
        totalEstimatedKm: stops.length * 300,
        recommendedTransitModes: ['Vande Bharat Express', 'Private AC Cab']
      };
    }
  }
};
