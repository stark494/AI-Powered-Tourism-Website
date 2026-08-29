import { SavedTrip, NearByPlace, PilgrimageItinerary } from '../types';

export const SAMPLE_SAVED_TRIPS: SavedTrip[] = [
  {
    id: 'trip-varanasi-ayodhya-2025',
    title: 'Divine Kashi & Ayodhya Yatra with Parents',
    destinations: ['Varanasi', 'Ayodhya'],
    startDate: '2025-11-12',
    endDate: '2025-11-16',
    numTravelers: 4,
    budgetEstimateInr: 34500,
    savedPlaces: ['Kashi Vishwanath Corridor', 'Dashashwamedh Ghat Aarti', 'Ram Janmabhoomi Mandir', 'Hanuman Garhi'],
    status: 'Confirmed',
    notes: 'Booked Sugam Darshan for elderly parents. Battery cart booked for Ram Mandir entrance.',
    itinerary: {
      id: 'itin-sample-1',
      tripTitle: 'Sacred Kashi & Ayodhya 4-Day Pilgrimage',
      fromLocation: 'New Delhi',
      destinationNames: ['Varanasi', 'Ayodhya'],
      durationDays: 4,
      travelerType: 'Family',
      numTravelers: 4,
      budgetPace: 'Comfort',
      seniorFriendly: true,
      withChildren: false,
      preferences: ['Spiritual Darshan', 'Ganga Aarti', 'Satvik Cuisine', 'Minimal Stairs'],
      days: [
        {
          dayNumber: 1,
          title: 'Arrival in Varanasi & Evening Ganga Aarti',
          theme: 'Awakening in the City of Light',
          dayEstimatedCostInr: 8500,
          dayTravelNotes: 'Smooth check-in at Cantonment hotel followed by private CNG boat to Dashashwamedh Ghat.',
          activities: [
            {
              time: '01:30 PM',
              title: 'Check-in & Fresh up at Hotel',
              location: 'Cantonment, Varanasi',
              description: 'Settle into rooms, enjoy a light cup of herbal tulsi tea, and relax after the morning train/flight.',
              duration: '1.5 hrs',
              category: 'Rest',
              estimatedCostInr: 4000,
              seniorFriendlyTip: 'Ground floor or elevator-accessible rooms requested.'
            },
            {
              time: '04:30 PM',
              title: 'Heritage Boat Ride from Assi to Dashashwamedh',
              location: 'Assi Ghat Jetty',
              description: 'Board a pre-booked government eco-boat for a peaceful river cruise watching the ancient 84 ghats bathed in golden hour light.',
              duration: '2 hrs',
              category: 'Exploration',
              estimatedCostInr: 1500,
              seniorFriendlyTip: 'Life jackets provided, easy step-in wooden jetty.'
            },
            {
              time: '06:45 PM',
              title: 'Sacred Dashashwamedh Maha Ganga Aarti',
              location: 'Dashashwamedh Ghat',
              description: 'Witness the world-famous synchronized brass lamp offering by seven Vedic priests with resonant conch shells and incense.',
              duration: '1 hr',
              category: 'Ritual',
              estimatedCostInr: 500,
              aiRecommendation: 'Boat seating offers an unobstructed panoramic view away from the dense ghat crowd.'
            },
            {
              time: '08:15 PM',
              title: 'Satvik Banarasi Dinner & Kesar Milk',
              location: 'Godowlia Chowk',
              description: 'Savor piping hot Satvik Thali followed by traditional warm Kesar Pista milk in earthen kulhads.',
              duration: '1 hr',
              category: 'Satvik Meal',
              estimatedCostInr: 2500
            }
          ]
        },
        {
          dayNumber: 2,
          title: 'Sugam Kashi Vishwanath Darshan & Sarnath',
          theme: 'Jyotirlinga Blessings & Buddhist Peace',
          dayEstimatedCostInr: 7200,
          dayTravelNotes: 'Early morning VIP corridor access followed by an afternoon peaceful trip to Sarnath.',
          activities: [
            {
              time: '06:00 AM',
              title: 'Sugam Darshan at Shri Kashi Vishwanath Mandir',
              location: 'Kashi Vishwanath Corridor, Gate 4',
              description: 'Enter through the designated VIP gate with zero stairs using the ramp corridor for serene Jalabhishek on the sacred Jyotirlinga.',
              duration: '1.5 hrs',
              category: 'Darshan',
              estimatedCostInr: 1200,
              seniorFriendlyTip: 'Wheelchair available at Gate 4 with dedicated helper.'
            },
            {
              time: '08:30 AM',
              title: 'Traditional Breakfast at Ram Bhandar',
              location: 'Thatheri Bazar',
              description: 'Authentic Banarasi Poori-Sabzi served on leaf pattras with soft warm Jalebis.',
              duration: '45 mins',
              category: 'Satvik Meal',
              estimatedCostInr: 800
            },
            {
              time: '02:00 PM',
              title: 'Sarnath Deer Park & Dhamek Stupa',
              location: 'Sarnath (10 km from city)',
              description: 'Visit the peaceful deer park where Lord Buddha delivered his first sermon. Explore the ancient Ashokan Pillar and Museum.',
              duration: '2.5 hrs',
              category: 'Exploration',
              estimatedCostInr: 1200,
              seniorFriendlyTip: 'Smooth paved walking paths with golf carts available.'
            }
          ]
        },
        {
          dayNumber: 3,
          title: 'Journey to Ayodhya Dham & Sarayu Aarti',
          theme: 'Entering the Kingdom of Shri Ram',
          dayEstimatedCostInr: 9600,
          dayTravelNotes: 'Scenic 3-hour journey via Vande Bharat Express / AC Innova to Ayodhya Dham.',
          activities: [
            {
              time: '09:00 AM',
              title: 'Express Transit to Ayodhya Dham',
              location: 'Highway NH 330',
              description: 'Comfortable air-conditioned transit with a refreshment stop at a hygienic Highway Midway.',
              duration: '3 hrs',
              category: 'Transit',
              estimatedCostInr: 4500
            },
            {
              time: '04:30 PM',
              title: 'Hanuman Garhi Blessings & Kanak Bhawan',
              location: 'Ayodhya Town',
              description: 'Seek the blessings of Sankat Mochan Hanuman Garhi (the guardian of Ayodhya) and explore the gold-ornamented palace of Sita-Ram.',
              duration: '2 hrs',
              category: 'Darshan',
              estimatedCostInr: 600,
              seniorFriendlyTip: 'Side ramp approach available to avoid the 76 front stairs.'
            },
            {
              time: '07:00 PM',
              title: 'Evening Sarayu Maha Aarti at Ram Ki Paidi',
              location: 'Ram Ki Paidi Ghats',
              description: 'Behold the illuminated riverfront with 1,008 oil lamps, chanting priests, and reflection of ancient temple spires on the Sarayu.',
              duration: '1 hr',
              category: 'Ritual',
              estimatedCostInr: 500
            }
          ]
        },
        {
          dayNumber: 4,
          title: 'Grand Shri Ram Janmabhoomi Darshan & Return',
          theme: 'Blessings of Ram Lalla',
          dayEstimatedCostInr: 9200,
          dayTravelNotes: 'Dedicated electric cart to Ram Lalla sanctum followed by airport/railway transfer.',
          activities: [
            {
              time: '07:30 AM',
              title: 'Ram Janmabhoomi Temple Darshan',
              location: 'Ram Janmabhoomi Complex',
              description: 'Walk through the grand pink sandstone mandapams to receive the captivating morning darshan of Ram Lalla.',
              duration: '2 hrs',
              category: 'Darshan',
              estimatedCostInr: 500,
              seniorFriendlyTip: 'Board the free trust electric golf buggy at the entrance gate.'
            },
            {
              time: '11:00 AM',
              title: 'Pure Satvik Lunch at Kanak Rasoi',
              location: 'Ayodhya Main Road',
              description: 'Wholesome Awadhi Satvik cuisine prepared in pure desi ghee without onion or garlic.',
              duration: '1 hr',
              category: 'Satvik Meal',
              estimatedCostInr: 1800
            },
            {
              time: '02:00 PM',
              title: 'Prasadam Collection & Departure Transfer',
              location: 'Ayodhya Dham Junction / Airport',
              description: 'Collect packaged Ram Lalla and Hanuman Garhi laddoo prasadam boxes for family and board return flight/train.',
              duration: '2 hrs',
              category: 'Transit',
              estimatedCostInr: 2500
            }
          ]
        }
      ],
      budget: {
        transportation: 11000,
        accommodation: 12000,
        foodPrasadam: 5500,
        localTravel: 3500,
        poojaActivities: 2500,
        total: 34500
      },
      suggestedRoute: ['New Delhi', 'Varanasi', 'Sarnath', 'Ayodhya', 'New Delhi'],
      transitAdvice: 'Take Vande Bharat Express between Delhi and Varanasi (8 hrs) or direct 1-hr flights. Private AC taxi between Varanasi and Ayodhya is most convenient for senior citizens.',
      seniorCitizenGuidelines: [
        'Carry physical copy of Aadhaar card for quick Sugam / Senior citizen queue verification.',
        'Always request the free golf buggies inside the Ram Janmabhoomi complex.',
        'Opt for early morning darshan before 8:00 AM to avoid heat and mid-day queue fatigue.',
        'Keep essential prescription medicines and water bottles in a small handbag.'
      ],
      packingChecklist: [
        'Traditional clothing (Kurta Pyjama / Dhoti / Saree / Salwar Suit)',
        'Easy slip-on footwear (as shoes are removed at every temple)',
        'Cloth head-scarves / handkerchiefs',
        'Prescription medicines & electrolyte sachets',
        'Small brass/copper container for holy Ganga / Sarayu Jal',
        'Light shawl or cardigan for early morning Aarti breezes'
      ],
      etiquetteTips: [
        'Turn off phones or deposit them in digital lockers at temple gates.',
        'Maintain clockwise circumambulation (Parikrama) around shrines.',
        'Do not take photos of cremation rites at Manikarnika Ghat.'
      ],
      createdAt: '2025-05-10',
      aiVerified: true
    }
  },
  {
    id: 'trip-tirupati-balaji-2025',
    title: 'Weekend Divine Tirumala Balaji Darshan',
    destinations: ['Tirupati (Tirumala)'],
    startDate: '2025-10-20',
    endDate: '2025-10-22',
    numTravelers: 2,
    budgetEstimateInr: 16800,
    savedPlaces: ['Sri Venkateswara Swamy Temple', 'Padmavathi Temple', 'Swami Pushkarini'],
    status: 'Planning',
    notes: 'Special Entry Darshan ₹300 tickets confirmed for 10:00 AM slot.',
    itinerary: {
      id: 'itin-sample-2',
      tripTitle: 'Tirupati 2-Day Blissful Darshan',
      fromLocation: 'Bengaluru',
      destinationNames: ['Tirupati (Tirumala)'],
      durationDays: 2,
      travelerType: 'Couple',
      numTravelers: 2,
      budgetPace: 'Comfort',
      seniorFriendly: true,
      withChildren: false,
      preferences: ['Special Darshan', 'Temple Prasadam', 'Scenic Ghat Road'],
      days: [
        {
          dayNumber: 1,
          title: 'Arrival in Tirupati & Padmavathi Ammavari Darshan',
          theme: 'Blessings of Mother Goddess',
          dayEstimatedCostInr: 7800,
          activities: [
            {
              time: '11:00 AM',
              title: 'Arrival & Check-in at Hotel in Tirupati',
              location: 'Tirupati City Base',
              description: 'Check in, relax and refresh with South Indian filter coffee.',
              duration: '1 hr',
              category: 'Rest',
              estimatedCostInr: 3500
            },
            {
              time: '03:30 PM',
              title: 'Darshan at Sri Padmavathi Temple, Tiruchanur',
              location: 'Tiruchanur (5 km from city)',
              description: 'According to tradition, pilgrims must first seek the grace of Goddess Lakshmi/Padmavathi before climbing Tirumala hill.',
              duration: '2 hrs',
              category: 'Darshan',
              estimatedCostInr: 400
            },
            {
              time: '06:00 PM',
              title: 'Scenic Drive up the Seshachalam Ghat Road',
              location: 'Tirumala Ghat Road',
              description: 'Breathtaking 18 km drive winding through verdant hills and natural waterfalls.',
              duration: '1 hr',
              category: 'Transit',
              estimatedCostInr: 800
            }
          ]
        },
        {
          dayNumber: 2,
          title: 'Sri Venkateswara Swamy Darshan & Return',
          theme: 'Divine Grace of Lord Balaji',
          dayEstimatedCostInr: 9000,
          activities: [
            {
              time: '08:30 AM',
              title: 'Special Entry Darshan (₹300 Queue)',
              location: 'Vaikuntam Queue Complex, Tirumala',
              description: 'Pass through the majestic gold-plated Ananda Nilayam vimana to receive the darshan of Lord Venkateswara.',
              duration: '2.5 hrs',
              category: 'Darshan',
              estimatedCostInr: 600
            },
            {
              time: '12:00 PM',
              title: 'Collection of GI-Tagged Tirupati Laddoos',
              location: 'Potu Laddoo Counters',
              description: 'Collect the holy aromatic laddoos made with pure ghee, cashews, cardamom, and raisins.',
              duration: '30 mins',
              category: 'Ritual',
              estimatedCostInr: 600
            },
            {
              time: '01:00 PM',
              title: 'TTD Free Nitya Annadanam Prasadam',
              location: 'Matrusri Tarigonda Vengamamba Complex',
              description: 'Enjoy delicious piping hot Sambar Rice, Chutney, Payasam, and Buttermilk served to thousands with divine grace.',
              duration: '1 hr',
              category: 'Satvik Meal',
              estimatedCostInr: 0
            }
          ]
        }
      ],
      budget: {
        transportation: 4500,
        accommodation: 5500,
        foodPrasadam: 2800,
        localTravel: 2500,
        poojaActivities: 1500,
        total: 16800
      },
      suggestedRoute: ['Bengaluru', 'Tirupati', 'Tirumala', 'Bengaluru'],
      transitAdvice: 'Express buses and car rentals run 24x7 from Bengaluru and Chennai. Drive is smooth via 6-lane highway.',
      seniorCitizenGuidelines: ['Supatham gate for seniors provides immediate seating with minimum queue movement.'],
      packingChecklist: ['Mandatory traditional Indian clothes (Dhoti / Saree)', 'ID proof in original', 'Small backpack for Laddoo prasadam'],
      etiquetteTips: ['Adhere strictly to TTD dress code guidelines at all queue points.'],
      createdAt: '2025-05-12',
      aiVerified: true
    }
  }
];

export const MOCK_NEARBY_PLACES: NearByPlace[] = [
  {
    id: 'nb-1',
    name: 'Shri Kashi Vishwanath Dham',
    category: 'Temple',
    distanceKm: 0.2,
    rating: 4.9,
    address: 'Lahori Tola, Varanasi, UP',
    description: 'Supreme Jyotirlinga of Lord Shiva with riverfront corridor.',
    timings: '03:00 AM - 11:00 PM'
  },
  {
    id: 'nb-2',
    name: 'Dashashwamedh Ghat & Aarti Stage',
    category: 'Ghat',
    distanceKm: 0.4,
    rating: 4.9,
    address: 'Ghat Road, Godowlia, Varanasi',
    description: 'Sacred riverfront hosting daily evening Ganga Aarti with brass lamps.',
    timings: 'Open 24 hrs, Aarti at 06:45 PM'
  },
  {
    id: 'nb-3',
    name: 'Ram Bhandar Pure Satvik Sweets & Poori',
    category: 'Satvik Dining',
    distanceKm: 0.5,
    rating: 4.7,
    address: 'Thatheri Bazar, Varanasi',
    description: 'Heritage breakfast place serving famous Banarasi Kachori-Jalebi in pure ghee.',
    timings: '07:00 AM - 01:00 PM'
  },
  {
    id: 'nb-4',
    name: 'Shree Ramakrishna Advaita Ashrama',
    category: 'Ashram',
    distanceKm: 1.2,
    rating: 4.8,
    address: 'Luxa Road, Varanasi',
    description: 'Peaceful spiritual retreat with library, meditation hall, and charitable clinic.',
    timings: '06:00 AM - 08:30 PM'
  },
  {
    id: 'nb-5',
    name: 'Heritage Pilgrim Multi-Level Parking & Buggy Stand',
    category: 'Parking',
    distanceKm: 0.6,
    rating: 4.5,
    address: 'Godowlia Crossing, Varanasi',
    description: 'Modern government automated parking with e-rickshaws and battery buggies.',
    timings: '24 Hours'
  },
  {
    id: 'nb-6',
    name: 'Apex Super Specialty & Pilgrim Medical Unit',
    category: 'Hospital',
    distanceKm: 2.1,
    rating: 4.6,
    address: 'Durgakund Road, Varanasi',
    description: '24/7 emergency medical care, cardiac unit, and oxygen assistance for elderly pilgrims.',
    phone: '+91 542 277 8899'
  }
];

export const MOCK_TRIPS: PilgrimageItinerary[] = SAMPLE_SAVED_TRIPS.map(s => s.itinerary);

