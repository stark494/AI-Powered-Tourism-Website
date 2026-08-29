import { Festival } from '../types';

export const FESTIVALS: Festival[] = [
  {
    id: 'maha-shivratri-varanasi-ujjain',
    name: 'Maha Shivratri',
    tradition: 'Hinduism',
    destinationId: 'varanasi',
    destinationName: 'Varanasi & Ujjain',
    monthTimeframe: 'February / March (Phalguna Krishna Chaturdashi)',
    significance: 'The supreme night of Lord Shiva celebrating the cosmic convergence of Shiva and Shakti. Devotees observe day and night fasting with nonstop Rudrabhishek.',
    crowdLevel: 'Extremely High',
    keyRituals: [
      'Four-Prahar nonstop Abhishek with Panchamrit and Bel leaves',
      'Midnight Maha Aarti and Bhasma Abhishek',
      'Shiv Barat (Grand celestial wedding procession through city streets)'
    ],
    travelAdvice: 'Book train tickets and hotel rooms at least 60-90 days in advance. Expect 4-6 hour queues at main sanctums unless VIP passes are secured.',
    accommodationAdvice: 'Stay near Cantonment in Varanasi or along Ujjain-Indore road for quicker highway access if ghat traffic closes.',
    aiTripRecommendation: 'Opt for early morning sunrise boat ride on the Ganga before the main Shiv Barat crowds flood Godowlia.',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'ram-navami-ayodhya',
    name: 'Shri Ram Navami & Deepotsav',
    tradition: 'Hinduism',
    destinationId: 'ayodhya',
    destinationName: 'Ayodhya',
    monthTimeframe: 'April (Chaitra Navami) & October/November (Diwali Deepotsav)',
    significance: 'Commemorates the auspicious birth of Bhagwan Shri Ram in Ayodhya. During Deepotsav, over 2.5 million earthen diyas are lit along the Sarayu riverfront.',
    crowdLevel: 'Extremely High',
    keyRituals: [
      'Surya Tilak ceremony: Sunlight routed via lenses onto Ram Lalla\'s forehead at 12:00 noon',
      'Holy Sarayu Snan at Ram Ki Paidi',
      'Grand Rath Yatra and Bhajan Sandhya at Ram Katha Park'
    ],
    travelAdvice: 'Special Vande Bharat & Amrit Bharat trains operate. Use the official government e-shuttle network within Ayodhya Dham.',
    accommodationAdvice: 'Book Tent City cottages or Dharamshalas via the authorized pilgrimage portal early.',
    aiTripRecommendation: 'Witness the Sarayu Maha Aarti and laser projection mapping at Ram Ki Paidi at 07:00 PM.',
    image: 'https://images.unsplash.com/photo-1707343843437-caacff5cfa74?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'guru-purab-amritsar',
    name: 'Prakash Purab (Guru Nanak Jayanti)',
    tradition: 'Sikhism',
    destinationId: 'amritsar',
    destinationName: 'Amritsar',
    monthTimeframe: 'November (Kartik Purnima)',
    significance: 'The birth anniversary of Sri Guru Nanak Dev Ji, founder of Sikhism. Golden Temple is illuminated with millions of golden lights and fireworks (Deepmala).',
    crowdLevel: 'High',
    keyRituals: [
      'Akhand Path (Continuous 48-hour reading of Guru Granth Sahib)',
      'Nagar Kirtan procession led by Panj Pyare',
      'Special midnight fireworks and continuous Langar distribution'
    ],
    travelAdvice: 'Fly into Amritsar International Airport or take the morning Vande Bharat from New Delhi.',
    accommodationAdvice: 'SGPC Sarai booking opens online. Alternatively book hotels on Heritage Street.',
    aiTripRecommendation: 'Participate in morning Palki Sahib Seva and taste warm fresh Karah Prasad in the crisp autumn air.',
    image: 'https://images.unsplash.com/photo-1596405344148-2d0ae5f30376?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'buddha-purnima-bodh-gaya',
    name: 'Buddha Purnima (Vesak)',
    tradition: 'Buddhism',
    destinationId: 'bodh-gaya',
    destinationName: 'Bodh Gaya',
    monthTimeframe: 'May (Vaisakha Purnima)',
    significance: 'Triple blessed day marking the Birth, Supreme Enlightenment, and Mahaparinirvana of Lord Gautama Buddha.',
    crowdLevel: 'High',
    keyRituals: [
      'Global peace procession by monks of 20+ countries',
      'Watering and offering fragrant flowers to the Bodhi Tree',
      'All-night silent Vipassana meditation under full moonlight'
    ],
    travelAdvice: 'Weather in May is warm; attend early morning (05:00 AM) and evening ceremonies.',
    accommodationAdvice: 'Monastery guest houses offer peaceful lodging with organic vegetarian dining.',
    aiTripRecommendation: 'Join the international chanting session at the Mahabodhi Mahavihara courtyard at 06:00 PM.',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'rath-yatra-puri',
    name: 'Puri Rath Yatra (Chariot Festival)',
    tradition: 'Hinduism',
    destinationId: 'puri',
    destinationName: 'Puri',
    monthTimeframe: 'June / July (Ashadha Shukla Dwitiya)',
    significance: 'The grandest festival on Earth where Lord Jagannath, Balabhadra, and Subhadra emerge from the temple on colossal wooden chariots to visit Gundicha Temple.',
    crowdLevel: 'Peak Kumbh Scale',
    keyRituals: [
      'Chhera Pahanra (King of Puri sweeping the chariot with a golden broom)',
      'Pulling of Nandighosha, Taladhwaja, and Darpadalana chariots by millions of devotees',
      'Bahuda Yatra (Return journey 9 days later) & Suna Besha (Golden Attire)'
    ],
    travelAdvice: 'Massive security and train arrangements. Book balcony seats on Grand Road for elderly devotees.',
    accommodationAdvice: 'Hotels on Grand Road / Bada Danda must be booked 6-8 months in advance.',
    aiTripRecommendation: 'Taste the heavenly 56-bhog Mahaprasad cooked in traditional clay pots.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'brahmotsavam-tirupati',
    name: 'Sri Venkateswara Annual Brahmotsavam',
    tradition: 'Hinduism',
    destinationId: 'tirupati',
    destinationName: 'Tirupati',
    monthTimeframe: 'September / October (9-Day Navaratri period)',
    significance: 'Instituted by Lord Brahma himself, Lord Malayappa Swamy rides nine different celestial vahanas (Garuda, Hanuman, Sesha, Gaja) around the four Mada Streets.',
    crowdLevel: 'Extremely High',
    keyRituals: [
      'Garuda Vahana Seva (5th night - attended by 300,000+ devotees)',
      'Rathotsavam (Golden Chariot procession)',
      'Chakrasnanam (Holy bath of Sudarshana Chakra in Swami Pushkarini lake)'
    ],
    travelAdvice: 'TTD issues strict traffic and token guidelines. Follow TTD social handles and app for real-time queue hours.',
    accommodationAdvice: 'Stay in Tirupati city down the hill and use the frequent electric ghat buses.',
    aiTripRecommendation: 'Book tickets 3 months ahead; ensure senior family members carry medical prescriptions.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
  }
];
