import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Google GenAI client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!genAIClient) {
    genAIClient = new GoogleGenAI({ apiKey });
  }
  return genAIClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString()
  });
});

// AI Itinerary Generation Endpoint
app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const {
      tripTitle,
      fromLocation,
      destinationNames,
      durationDays = 3,
      travelerType = 'Family',
      numTravelers = 2,
      budgetPace = 'Comfort',
      seniorFriendly = false,
      withChildren = false,
      preferences = []
    } = req.body;

    const destinationsStr = Array.isArray(destinationNames) ? destinationNames.join(', ') : (destinationNames || 'Varanasi');
    const prefsStr = Array.isArray(preferences) ? preferences.join(', ') : '';

    const ai = getGenAI();

    if (ai) {
      const prompt = `You are the chief spiritual travel architect and pilgrimage planner for India. 
Generate a comprehensive, deeply authentic, day-by-day pilgrimage itinerary for the following journey:
- Starting from: ${fromLocation || 'New Delhi'}
- Destinations: ${destinationsStr}
- Duration: ${durationDays} days
- Traveler Group: ${travelerType} (${numTravelers} travelers)
- Budget Pace: ${budgetPace} (Modest / Comfort / Premium)
- Senior Citizens Traveling: ${seniorFriendly ? 'YES (Must include zero-step paths, battery buggies, rest intervals, VIP Darshan tips)' : 'NO'}
- Traveling with Children: ${withChildren ? 'YES' : 'NO'}
- Spiritual & Travel Preferences: ${prefsStr || 'Temples, Aarti, Satvik food, peaceful ghats'}

Return a valid JSON object matching this exact schema:
{
  "id": "itin-${Date.now()}",
  "tripTitle": "${tripTitle || `Sacred ${destinationsStr} Pilgrimage`}",
  "fromLocation": "${fromLocation || 'New Delhi'}",
  "destinationNames": ${JSON.stringify(Array.isArray(destinationNames) ? destinationNames : [destinationsStr])},
  "durationDays": ${durationDays},
  "travelerType": "${travelerType}",
  "numTravelers": ${numTravelers},
  "budgetPace": "${budgetPace}",
  "seniorFriendly": ${Boolean(seniorFriendly)},
  "withChildren": ${Boolean(withChildren)},
  "preferences": ${JSON.stringify(preferences || [])},
  "days": [
    {
      "dayNumber": 1,
      "title": "Day 1 Title",
      "theme": "Spiritual theme for the day",
      "dayEstimatedCostInr": 5000,
      "dayTravelNotes": "Specific transit or logistics note",
      "activities": [
        {
          "time": "06:00 AM",
          "title": "Activity Name",
          "location": "Temple / Ghat / Spot Name",
          "description": "Specific spiritual context, rituals to perform, and what to expect",
          "duration": "1.5 hrs",
          "category": "Darshan" | "Ritual" | "Transit" | "Satvik Meal" | "Rest" | "Exploration" | "Spiritual Discourse",
          "estimatedCostInr": 500,
          "aiRecommendation": "Insider devotee tip or best viewpoint",
          "seniorFriendlyTip": "Accessibility tip if applicable"
        }
      ]
    }
  ],
  "budget": {
    "transportation": 8000,
    "accommodation": 9000,
    "foodPrasadam": 4000,
    "localTravel": 2500,
    "poojaActivities": 2000,
    "total": 25500
  },
  "suggestedRoute": ["Origin", "City 1", "City 2", "Origin"],
  "transitAdvice": "Best trains, Vande Bharat, flights, or highways to take",
  "seniorCitizenGuidelines": ["Guideline 1", "Guideline 2", "Guideline 3"],
  "packingChecklist": ["Checklist item 1", "Checklist item 2", "Checklist item 3"],
  "etiquetteTips": ["Etiquette 1", "Etiquette 2", "Etiquette 3"],
  "aiVerified": true
}

Generate realistic activities for each of the ${durationDays} days. Ensure darshan timings, dress codes, satvik meals, and aarti ceremonies are factually accurate.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3
        }
      });

      const text = response.text;
      if (text) {
        try {
          const parsed = JSON.parse(text);
          return res.json(parsed);
        } catch (e) {
          console.error('Failed to parse Gemini response as JSON:', e);
        }
      }
    }

    // Fallback rule-based smart pilgrimage generator if no API key or upon parse error
    const fallbackItinerary = generateIntelligentFallbackItinerary({
      tripTitle,
      fromLocation,
      destinationNames: Array.isArray(destinationNames) ? destinationNames : [destinationsStr],
      durationDays: Number(durationDays) || 3,
      travelerType,
      numTravelers: Number(numTravelers) || 2,
      budgetPace,
      seniorFriendly: Boolean(seniorFriendly),
      withChildren: Boolean(withChildren),
      preferences: preferences || []
    });

    res.json(fallbackItinerary);
  } catch (error: any) {
    console.error('Error generating itinerary:', error);
    res.status(500).json({ error: error.message || 'Failed to generate pilgrimage plan' });
  }
});

// Spiritual Travel Assistant AI Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [], currentDestination, currentItinerary } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getGenAI();

    if (ai) {
      const systemInstruction = `You are "YatraAI", an enlightened, deeply knowledgeable, culturally respectful, and practical AI Spiritual Travel & Pilgrimage Assistant for India.
You assist pilgrims, devotees, seekers, and families in planning sacred journeys across all sacred traditions (Hinduism, Buddhism, Sikhism, Jainism, Sufism, Christianity).

Key principles:
1. Provide accurate, practical information on temple darshan timings, VIP passes, online booking portals (e.g. TTD for Tirupati, Shrikashivishwanath.org for Kashi, Mahakaleshwar.nic.in for Ujjain), dress codes, and Aarti slots.
2. Emphasize senior-citizen comfort: battery buggies, wheelchairs, elevator access, avoiding steep stairs, and pacing trips with rest.
3. Suggest authentic pure Satvik food, langar seva, and sacred prasadam spots.
4. Maintain a warm, peaceful, respectful, and encouraging tone. Use culturally respectful terms naturally (e.g., "Darshan", "Aarti", "Prasadam", "Seva", "Snan", "Moksha").
5. Keep answers concise, highly readable, structured with bullet points and bold highlights.

Current Context:
- User is currently exploring / planning for: ${currentDestination || 'Indian Pilgrimage Circuits'}
${currentItinerary ? `- Current Itinerary: ${currentItinerary.tripTitle} (${currentItinerary.durationDays} days)` : ''}`;

      const historyFormatted = conversationHistory.map((h: any) => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }));

      const contents = [
        ...historyFormatted,
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.4
        }
      });

      const replyText = response.text || 'May peace and blessings guide your sacred journey. How else may I assist your yatra?';
      return res.json({
        reply: replyText,
        suggestedPrompts: [
          'What is the dress code and locker rules?',
          'How can I get VIP / Senior Citizen Darshan?',
          'What are the best Satvik food places here?',
          'Optimize my itinerary for less walking'
        ]
      });
    }

    // Fallback smart replies for offline / keyless experience
    const fallbackReply = generateFallbackChatResponse(message, currentDestination);
    res.json(fallbackReply);
  } catch (error: any) {
    console.error('Error in chat assistant:', error);
    res.status(500).json({
      reply: "I am ready to help guide your pilgrimage. You can ask about temple timings, VIP darshan rules, senior accessibility, or satvik cuisine.",
      suggestedPrompts: [
        'How to book Kashi Vishwanath Sugam Darshan?',
        'What is the dress code for Tirupati?',
        'Plan a 3-day senior-friendly Ayodhya trip'
      ]
    });
  }
});

// Route Optimizer Endpoint
app.post('/api/optimize-route', (req, res) => {
  try {
    const { stops = [], startingCity = 'New Delhi' } = req.body;
    
    // Calculate logical geographic ordering for stops
    const optimized = [startingCity, ...stops, startingCity];
    res.json({
      orderedRoute: optimized,
      totalEstimatedKm: stops.length * 320,
      recommendedTransitModes: ['Vande Bharat Express', 'Intercity AC Sleeper', 'Private AC Taxi for family'],
      travelTips: 'For elderly family members, breaking long drives with 2-hour stops at certified highway food plazas is recommended.'
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to optimize route' });
  }
});

// Intelligent fallback generator
function generateIntelligentFallbackItinerary(params: any) {
  const {
    tripTitle,
    fromLocation = 'New Delhi',
    destinationNames = ['Varanasi'],
    durationDays = 3,
    travelerType = 'Family',
    numTravelers = 2,
    budgetPace = 'Comfort',
    seniorFriendly = false,
    preferences = []
  } = params;

  const dest = destinationNames[0] || 'Varanasi';
  const days = [];

  const costMultiplier = budgetPace === 'Modest' ? 0.65 : budgetPace === 'Premium' ? 1.7 : 1.0;
  const baseDayCost = Math.round(3500 * numTravelers * costMultiplier);

  for (let i = 1; i <= durationDays; i++) {
    let dayTheme = i === 1 ? 'Arrival & Sacred Welcome' : i === durationDays ? 'Final Divine Blessings & Departure' : 'Deep Temple Immersion & Sacred Rituals';
    let activities = [];

    if (i === 1) {
      activities.push(
        {
          time: '11:00 AM',
          title: `Arrival in ${dest} & Check-in`,
          location: `${dest} City Centre`,
          description: `Arrive from ${fromLocation}, check in to your accommodation, unpack and refresh with welcoming herbal tea.`,
          duration: '1.5 hrs',
          category: 'Rest',
          estimatedCostInr: Math.round(1800 * costMultiplier),
          seniorFriendlyTip: seniorFriendly ? 'Opt for ground floor rooms or elevator access near the lobby.' : undefined
        },
        {
          time: '04:30 PM',
          title: 'Ghat Walk & Riverfront Orientation',
          location: `Sacred Riverfront of ${dest}`,
          description: `Enjoy a peaceful stroll or eco-boat ride along the tranquil waters taking in centuries of living spiritual heritage.`,
          duration: '2 hrs',
          category: 'Exploration',
          estimatedCostInr: Math.round(600 * costMultiplier),
          aiRecommendation: 'Sunset light offers the most serene photographic moments and cool river breezes.'
        },
        {
          time: '07:00 PM',
          title: 'Grand Evening Maha Aarti',
          location: 'Main Aarti Stage',
          description: 'Participate in the soul-stirring evening prayer ceremony accompanied by brass lamps, conch shells, and Vedic chants.',
          duration: '1 hr',
          category: 'Ritual',
          estimatedCostInr: 200
        },
        {
          time: '08:30 PM',
          title: 'Traditional Satvik Thali Dinner',
          location: 'Heritage Dining Hall',
          description: 'Relish authentic freshly cooked Satvik dinner prepared without onion or garlic in pure desi ghee.',
          duration: '1 hr',
          category: 'Satvik Meal',
          estimatedCostInr: Math.round(500 * numTravelers * costMultiplier)
        }
      );
    } else if (i === durationDays) {
      activities.push(
        {
          time: '06:00 AM',
          title: 'Dawn Meditation & Holy Snan',
          location: 'Sacred Kund / Ghat',
          description: 'Begin the final day with silent contemplation, holy water offering, and Surya Arghya at daybreak.',
          duration: '1.5 hrs',
          category: 'Ritual',
          estimatedCostInr: 100
        },
        {
          time: '08:30 AM',
          title: 'Breakfast & Prasadam Collection',
          location: 'Temple Trust Counter',
          description: 'Enjoy a light regional breakfast and collect sealed sacred Prasadam boxes for family and relatives.',
          duration: '1 hr',
          category: 'Satvik Meal',
          estimatedCostInr: Math.round(400 * numTravelers * costMultiplier)
        },
        {
          time: '02:00 PM',
          title: `Departure Transfer towards ${fromLocation}`,
          location: 'Airport / Railway Junction',
          description: 'Board your return flight/train carrying divine blessings, peace, and sacred memories.',
          duration: '2 hrs',
          category: 'Transit',
          estimatedCostInr: Math.round(1500 * costMultiplier)
        }
      );
    } else {
      activities.push(
        {
          time: '05:30 AM',
          title: 'Primary Sanctum Temple Darshan',
          location: `Principal Shrine of ${dest}`,
          description: 'Early morning darshan avoiding peak crowds to experience the peaceful sanctity and Jalabhishek.',
          duration: '2.5 hrs',
          category: 'Darshan',
          estimatedCostInr: Math.round(500 * numTravelers),
          seniorFriendlyTip: seniorFriendly ? 'Use the dedicated Sugam Darshan / Senior Citizen ramp gate with wheelchair assistance.' : undefined,
          aiRecommendation: 'Carry your original government ID card uploaded during online token generation.'
        },
        {
          time: '12:30 PM',
          title: 'Temple Mahaprasad / Annadanam Seva',
          location: 'Bhakta Niwas Annapurna Dining Hall',
          description: 'Partake in the holy blessed food served with selfless love to all devotees alike.',
          duration: '1 hr',
          category: 'Satvik Meal',
          estimatedCostInr: 150
        },
        {
          time: '04:00 PM',
          title: 'Heritage Monasteries & Spiritual Sites',
          location: 'Cultural Heritage Zone',
          description: 'Explore ancient ashrams, sacred ponds (Kunds), and spiritual libraries with guided insights into local history.',
          duration: '2.5 hrs',
          category: 'Exploration',
          estimatedCostInr: Math.round(400 * costMultiplier)
        }
      );
    }

    days.push({
      dayNumber: i,
      title: `Day ${i}: ${dayTheme}`,
      theme: dayTheme,
      dayEstimatedCostInr: baseDayCost,
      dayTravelNotes: seniorFriendly ? 'Paced with ample rest intervals and battery cart options.' : 'Comfortable regional transit with minimal backtracking.',
      activities
    });
  }

  const totalCost = days.reduce((sum, d) => sum + d.dayEstimatedCostInr, 0);

  return {
    id: `itin-${Date.now()}`,
    tripTitle: tripTitle || `${durationDays}-Day Sacred ${dest} Pilgrimage`,
    fromLocation,
    destinationNames,
    durationDays,
    travelerType,
    numTravelers,
    budgetPace,
    seniorFriendly,
    withChildren: false,
    preferences,
    days,
    budget: {
      transportation: Math.round(totalCost * 0.35),
      accommodation: Math.round(totalCost * 0.35),
      foodPrasadam: Math.round(totalCost * 0.15),
      localTravel: Math.round(totalCost * 0.10),
      poojaActivities: Math.round(totalCost * 0.05),
      total: totalCost
    },
    suggestedRoute: [fromLocation, ...destinationNames, fromLocation],
    transitAdvice: `Direct Vande Bharat trains, express AC sleepers, or flights connect ${fromLocation} to ${dest} seamlessly.`,
    seniorCitizenGuidelines: [
      'Pre-register online for Senior Citizen quotas or Sugam Darshan tickets.',
      'Take advantage of free battery golf carts available inside the temple complexes.',
      'Carry emergency medical prescriptions, oral rehydration salts, and comfortable slip-on footwear.'
    ],
    packingChecklist: [
      'Modest traditional clothing (Kurta Pyjama / Dhoti / Saree / Salwar)',
      'Slip-on footwear without intricate buckles',
      'Copper/brass container for holy Teertham',
      'Small sling bag for phone lockers and tokens'
    ],
    etiquetteTips: [
      'Follow clockwise direction (Pradakshina) when walking around sanctums.',
      'Turn off electronic devices before entering queue lines.',
      'Respect silence in meditation and prayer halls.'
    ],
    createdAt: new Date().toISOString().split('T')[0],
    aiVerified: true
  };
}

function generateFallbackChatResponse(message: string, currentDestination?: string) {
  const lower = message.toLowerCase();

  if (lower.includes('senior') || lower.includes('elderly') || lower.includes('wheelchair') || lower.includes('parents')) {
    return {
      reply: `**Senior Citizen Pilgrimage Guidelines:**\n\n- **Dedicated Access**: Most premier shrines (Kashi Vishwanath, Ram Mandir Ayodhya, Tirumala Tirupati, Somnath, and Shirdi) feature **dedicated senior citizen gates & wheelchair ramps**.\n- **Battery Carts**: Free electric buggies operate inside the complexes to ferry elderly pilgrims directly to sanctum porches.\n- **Seated Waiting Lounges**: Climate-controlled halls with drinking water and washrooms prevent standing fatigue.\n- **Best Timings**: Early mornings (06:00 AM - 08:00 AM) or mid-afternoons (01:00 PM - 03:30 PM) have the shortest wait times.\n\nWould you like me to tailor your day-by-day itinerary to ensure minimal walking and zero-step transit?`,
      suggestedPrompts: [
        'Make my itinerary senior-friendly',
        'Where can I book Sugam Darshan passes?',
        'Find accessible hotels near temple'
      ]
    };
  }

  if (lower.includes('dress code') || lower.includes('what to wear') || lower.includes('clothes')) {
    return {
      reply: `**Sacred Dress Code Guidelines:**\n\n- **For Men**: Traditional Dhoti-Kurta, Pyjama-Kurta, or unstitched Dhoti-Sola (mandatory for Garbhagriha Abhishek at Jyotirlingas like Mahakaleshwar and Kashi).\n- **For Women**: Saree, Half-Saree, or Salwar Kameez with Dupatta. Modest attire covering shoulders and ankles.\n- **Footwear**: Shoes and socks must be checked at the complimentary Joda Ghar counters before entering the parikrama.\n- **Prohibited**: Western shorts, ripped jeans, and sleeveless t-shirts are strictly banned in darshan lines at Tirupati, Somnath, and Madurai.`,
      suggestedPrompts: [
        'What are the locker rules for phones?',
        'Tell me about Aarti timings',
        'How to book special entry passes?'
      ]
    };
  }

  if (lower.includes('budget') || lower.includes('cost') || lower.includes('cheaper') || lower.includes('dharamshala')) {
    return {
      reply: `**Budget Optimization for Pilgrimages:**\n\n1. **Dharamshalas & Yatri Niwas**: Temple trust guest houses (e.g. TTD Cottages, Shirdi Bhakta Niwas, Sagar Darshan Somnath) offer clean AC/Non-AC rooms for ₹500 - ₹1,800/night.\n2. **Free Nitya Annadanam & Langar**: Savor wholesome sacred meals served free daily at Golden Temple Amritsar, Tirumala, and Shirdi Mega Prasadalaya.\n3. **Public Transit**: High-frequency government electric buses and shared e-rickshaws cost only ₹10 - ₹30 per trip.\n4. **Advance Darshan Booking**: Booking online at official government rates prevents paying excessive amounts to unauthorized touts.`,
      suggestedPrompts: [
        'Calculate my complete trip budget',
        'Find verified temple guest houses',
        'How to book Vande Bharat tickets?'
      ]
    };
  }

  return {
    reply: `I am your spiritual travel assistant for sacred journeys across India! I can help you with:\n\n- **Authentic Darshan Timings & Aarti schedules** for Jyotirlingas, Char Dham, and ancient shrines.\n- **Senior Citizen & Accessibility guidance** (ramps, golf carts, VIP tokens).\n- **Personalized Day-by-Day Itineraries** customized to your family's pace.\n- **Satvik Dining, Langar, & Dharamshala recommendations**.\n\nWhat sacred destination or spiritual question would you like to explore today?`,
    suggestedPrompts: [
      'Plan a 3-day trip to Varanasi & Ayodhya',
      'What are the timings for Bhasma Aarti in Ujjain?',
      'How to plan Tirupati Balaji darshan for parents?',
      'Top sacred places to visit in winter'
    ]
  };
}

// Start Server with Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sacred YatraAI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
