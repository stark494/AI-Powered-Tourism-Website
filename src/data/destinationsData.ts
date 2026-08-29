import { Destination } from '../types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'varanasi',
    slug: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    tagline: 'The Eternal City of Shiva & Sacred Ganges',
    religiousSignificance: 'One of the oldest continuously inhabited cities in the world, Varanasi is revered as the spiritual capital of India. Hindus believe that attaining liberation (Moksha) here frees one from the cycle of rebirth.',
    description: 'Varanasi (Kashi/Benares) is a mesmerizing tapestry of centuries-old rituals, sacred riverfront ghats, resonant temple bells, and spiritual fervor. Devotees gather at dusk for the monumental Ganga Aarti at Dashashwamedh Ghat, while early mornings invite silent contemplation during Subah-e-Banaras.',
    heroImage: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism', 'Buddhism', 'Jainism'],
    categories: ['Ancient Temples', 'Sacred Rivers & Ghats', 'Jyotirlingas', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Pleasant weather for Ghat walks)',
    idealDurationDays: 3,
    popularityScore: 98,
    seniorFriendlyScore: 4,
    tags: ['Kashi Vishwanath', 'Ganga Aarti', 'Assi Ghat', 'Sarnath', 'Moksha'],
    climate: 'Winter: 10°C - 24°C, Summer: 28°C - 42°C, Monsoon: Moderate',
    howToReach: {
      air: 'Lal Bahadur Shastri International Airport (VNS) connects directly to Delhi, Mumbai, Bengaluru, Hyderabad, and international destinations.',
      train: 'Varanasi Junction (BSB), Banaras (BSBS), and Pt. Deen Dayal Upadhyaya Junction (DDU) are major railway hubs.',
      road: 'Well-connected via NH 19 from Prayagraj (120 km), Ayodhya (200 km), and Patna (250 km).'
    },
    localTransportation: ['E-Rickshaws for lane access', 'Government CNG Boats & Heritage Cruise', 'App Cabs for long distances', 'Wheelchair assistance via Sugam Darshan portal'],
    culturalEtiquette: [
      'Dress modestly covering shoulders and knees when visiting temples and ghats.',
      'Photography is strictly prohibited inside the sanctum sanctorum of Kashi Vishwanath.',
      'Remove footwear at designated stalls before entering temple premises.',
      'Respect funeral ceremonies at Manikarnika and Harishchandra Ghats without photography.'
    ],
    safetyTips: [
      'Book authorized government guides or audio guides at Sarnath and Kashi Corridor.',
      'Fix boat rates beforehand or buy pre-fixed tickets at government jetty counters.',
      'Keep hydrated during afternoon walking tours in the galis.'
    ],
    mustTrySatvikFood: ['Banarasi Kachori Sabzi & Jalebi at Ram Bhandar', 'Thandai with Kesar & Dry Fruits', 'Malaiyo (Winter saffron froth dessert)', 'Tamatar Chaat & Chura Matar'],
    recommendedStayTypes: ['Heritage Haveli along Ghats', 'Pilgrim Dharamshalas near Godowlia', '4-Star hotels in Cantonment area for senior citizens'],
    coordinates: { lat: 25.3176, lng: 82.9739 },
    featuredTemples: ['kashi-vishwanath', 'sankat-mochan', 'annapurna-temple', 'durga-kund'],
    ghatsOrSpots: ['Dashashwamedh Ghat', 'Assi Ghat', 'Manikarnika Ghat', 'Panchganga Ghat', 'Sarnath Deer Park']
  },
  {
    id: 'ayodhya',
    slug: 'ayodhya',
    name: 'Ayodhya',
    state: 'Uttar Pradesh',
    country: 'India',
    tagline: 'The Sacred Birthplace of Bhagwan Shri Ram',
    religiousSignificance: 'The ancient capital of the Kosala Kingdom and the revered birthplace of Lord Rama. Ayodhya is mentioned in the Ramayana as one of the seven sacred Moksha-bestowing cities (Sapta Puri).',
    description: 'Nestled along the holy Sarayu River, Ayodhya has transformed into a world-class pilgrimage destination anchored by the grand Ram Janmabhoomi Mandir, Kanak Bhawan, Hanuman Garhi, and the serene illuminated Ram Ki Paidi ghats.',
    heroImage: 'https://images.unsplash.com/photo-1707343843437-caacff5cfa74?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism', 'Jainism'],
    categories: ['Ancient Temples', 'Sacred Rivers & Ghats', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'All Year Round, Best from October to March',
    idealDurationDays: 2,
    popularityScore: 97,
    seniorFriendlyScore: 5,
    tags: ['Ram Mandir', 'Hanuman Garhi', 'Sarayu Aarti', 'Kanak Bhawan', 'Ram Ki Paidi'],
    climate: 'Pleasant winter (12°C - 25°C), Hot summer (30°C - 42°C)',
    howToReach: {
      air: 'Maharishi Valmiki International Airport (AYJ) has direct flights to major Indian metro hubs.',
      train: 'Ayodhya Dham Junction (AY) and Ayodhya Cantt (AYC) feature state-of-the-art pilgrim concourses.',
      road: 'Express highway connectivity from Lucknow (135 km), Varanasi (200 km), and Gorakhpur (140 km).'
    },
    localTransportation: ['Electric Battery Buses & Golf Carts in Pilgrim Zone', 'E-Rickshaws', 'Solar Eco-Boats on Sarayu'],
    culturalEtiquette: [
      'Electronic devices (mobiles, smartwatches) must be deposited in digital lockers before entering Ram Janmabhoomi complex.',
      'Traditional Indian attire recommended (Kurta-Pyjama / Dhoti for men, Saree / Salwar for women).',
      'Hanuman Garhi has stairs; senior citizen ramp/support path is available on the side.'
    ],
    safetyTips: [
      'Pre-book Aarti passes online on the Shri Ram Janmabhoomi Teerth Kshetra portal for confirmed seating.',
      'Use the free battery cart services inside the 70-acre temple complex for elderly relatives.'
    ],
    mustTrySatvikFood: ['Sarayu Prasadam Laddoo', 'Pure Satvik Thali at Kanak Rasoi', 'Bedmi Poori with Aloo Ki Sabzi'],
    recommendedStayTypes: ['Teerth Kshetra Yatri Niwas', 'Tent City Luxury Cottages', 'Pilgrim Guest Houses'],
    coordinates: { lat: 26.7922, lng: 82.1998 },
    featuredTemples: ['ram-janmabhoomi', 'hanuman-garhi', 'kanak-bhawan', 'nageshwarnath'],
    ghatsOrSpots: ['Ram Ki Paidi', 'Guptar Ghat', 'Dashrath Mahal', 'Surya Kund']
  },
  {
    id: 'ujjain',
    slug: 'ujjain',
    name: 'Ujjain',
    state: 'Madhya Pradesh',
    country: 'India',
    tagline: 'City of Mahakal & Sacred Kumbh Mela',
    religiousSignificance: 'Home to Mahakaleshwar, one of the 12 Jyotirlingas and the only South-facing (Dakshinmukhi) Jyotirlinga. Regarded as the navel of the Earth in Hindu astronomy and one of the four sacred Kumbh Mela sites.',
    description: 'Situated on the banks of the sacred Kshipra River, Ujjain is a vibrant pilgrimage hub where time stands still. The dawn Bhasma Aarti at Mahakaleshwar and the newly developed Mahakal Lok corridor offer an unforgettable spiritual immersion.',
    heroImage: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism', 'Jainism'],
    categories: ['Ancient Temples', 'Jyotirlingas', 'Sacred Rivers & Ghats'],
    bestTimeToVisit: 'September to March (Ideal for Bhasma Aarti & Temple circuits)',
    idealDurationDays: 2,
    popularityScore: 94,
    seniorFriendlyScore: 4,
    tags: ['Mahakaleshwar', 'Bhasma Aarti', 'Mahakal Lok', 'Kal Bhairav', 'Kshipra Snan'],
    climate: 'Pleasant winter (10°C - 26°C), Moderate monsoon, Warm summer',
    howToReach: {
      air: 'Devi Ahilyabai Holkar Airport, Indore (IDR) is just 55 km away (1 hour drive).',
      train: 'Ujjain Junction (UJN) is a well-connected major stop on Delhi-Mumbai trunk line.',
      road: '4-lane expressway from Indore (55 km), Omkareshwar (135 km), and Bhopal (190 km).'
    },
    localTransportation: ['Mahakal Lok E-Shuttles', 'Auto Rickshaws', 'App Taxis from Indore'],
    culturalEtiquette: [
      'Strict dress code for Garbhagriha Bhasma Aarti: Men must wear pure unstitched Dhoti-Sola; Women must wear Saree.',
      'Book Bhasma Aarti passes in advance through the official temple trust website.'
    ],
    safetyTips: [
      'Keep your booking confirmation printout and original Aadhaar/Passport handy.',
      'Be cautious of unauthorized intermediaries promising VIP darshan.'
    ],
    mustTrySatvikFood: ['Ujjaini Poha-Jalebi', 'Dal Bafla with pure Desi Ghee', 'Garadu (Winter delicacy)'],
    recommendedStayTypes: ['Mahakal Dharamshala', 'MP Tourism Hotels', 'Indore-Ujjain Highway Resorts'],
    coordinates: { lat: 23.1765, lng: 75.7885 },
    featuredTemples: ['mahakaleshwar', 'kal-bhairav', 'harsiddhi-mata', 'chintaman-ganesh'],
    ghatsOrSpots: ['Ram Ghat', 'Mahakal Lok Corridor', 'Sandipani Ashram', 'Mangalnath']
  },
  {
    id: 'rishikesh',
    slug: 'rishikesh',
    name: 'Rishikesh & Haridwar',
    state: 'Uttarakhand',
    country: 'India',
    tagline: 'Yoga Capital of the World & Gateway to Char Dham',
    religiousSignificance: 'Where the holy Ganga emerges from the Himalayas into the Indo-Gangetic plains. Haridwar is one of the four Kumbh Mela sites and Rishikesh is the global epicenter for meditation, yoga, and Vedic wisdom.',
    description: 'Surrounded by pine-scented hills, holy ashrams, and the sapphire waters of Mother Ganga, Haridwar and Rishikesh provide an unmatched synthesis of Vedic rituals, evening Ganga Aarti at Har Ki Pauri and Triveni Ghat, and tranquil spiritual retreats.',
    heroImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism', 'Multi-Faith'],
    categories: ['Sacred Rivers & Ghats', 'Ashrams & Retreats', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'September to April (Pleasant mountain air, clear waters)',
    idealDurationDays: 3,
    popularityScore: 96,
    seniorFriendlyScore: 4,
    tags: ['Har Ki Pauri', 'Ram Jhula', 'Triveni Ghat Aarti', 'Beatles Ashram', 'Neelkanth'],
    climate: 'Cool winters (6°C - 20°C), Pleasant spring and autumn',
    howToReach: {
      air: 'Jolly Grant Airport, Dehradun (DED) is 20 km from Rishikesh and 35 km from Haridwar.',
      train: 'Yog Nagari Rishikesh (YNRK) & Haridwar Junction (HW) connect to all major cities via Vande Bharat & Shatabdi.',
      road: 'Direct 4-lane highway from Delhi (230 km, ~4.5 hours).'
    },
    localTransportation: ['Shared Vikram Autos', 'E-Rickshaws', 'Pedestrian Ropeways & Suspension Bridges'],
    culturalEtiquette: [
      'Both Haridwar and Rishikesh are strictly vegetarian and alcohol-free sacred zones.',
      'Take care when bathing in the swift Ganga current; use safety chains at Har Ki Pauri.'
    ],
    safetyTips: [
      'Ropeway (Udan Khatola) is available for Mansa Devi and Chandi Devi temples for seniors.',
      'Respect ashram meditation hours and dress respectfully.'
    ],
    mustTrySatvikFood: ['Chotiwala Thali', 'Haridwar Aloo Poori at Mohanji Pooriwale', 'Ayurvedic herbal teas'],
    recommendedStayTypes: ['Riverside Yoga Ashrams (Parmarth Niketan)', 'Spiritual Wellness Resorts', 'Haridwar Ghat Guest Houses'],
    coordinates: { lat: 30.0869, lng: 78.2676 },
    featuredTemples: ['mansa-devi', 'chandi-devi', 'neelkanth-mahadev', 'bharat-mandir'],
    ghatsOrSpots: ['Har Ki Pauri', 'Triveni Ghat', 'Ram Jhula', 'Lakshman Jhula area', 'Vashistha Cave']
  },
  {
    id: 'amritsar',
    slug: 'amritsar',
    name: 'Amritsar',
    state: 'Punjab',
    country: 'India',
    tagline: 'The Radiant Golden Temple & Home of Langar Seva',
    religiousSignificance: 'The supreme spiritual and cultural center of Sikhism, founded in 1577 by Guru Ram Das Ji. The Golden Temple (Sri Harmandir Sahib) welcomes people of all faiths, castes, and backgrounds.',
    description: 'Amritsar embodies devotion, community service (Seva), and sacred tranquility. The gold-leafed Harmandir Sahib sits at the center of the holy Amrit Sarovar, while the 24/7 Langar kitchen serves over 100,000 free nourishing meals daily to all visitors.',
    heroImage: 'https://images.unsplash.com/photo-1596405344148-2d0ae5f30376?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Sikhism', 'Hinduism'],
    categories: ['Ancient Temples', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Crisp Punjabi winter, festive illuminations)',
    idealDurationDays: 2,
    popularityScore: 97,
    seniorFriendlyScore: 5,
    tags: ['Golden Temple', 'Harmandir Sahib', 'Langar Seva', 'Akal Takht', 'Durgiana Temple'],
    climate: 'Cool winter (4°C - 20°C), Hot summer, Moderate monsoon',
    howToReach: {
      air: 'Sri Guru Ram Dass Jee International Airport (ATQ) has domestic and international flights (London, Dubai, Singapore).',
      train: 'Amritsar Junction (ASR) connects directly with Delhi (via Vande Bharat & Shatabdi), Mumbai, Kolkata.',
      road: 'Grand Trunk Road / NH 44 connects smoothly to Chandigarh (230 km) and Delhi (450 km).'
    },
    localTransportation: ['Free SGPC Pilgrim Shuttles from Railway Station', 'E-Rickshaws in Heritage Street', 'Golf Carts inside Parikrama for elderly'],
    culturalEtiquette: [
      'All visitors must cover their heads with a scarf/rumaal before entering the complex.',
      'Remove shoes and socks and wash feet in the shallow holy water basin (Charan Ganga).',
      'No tobacco, alcohol, or leather products permitted.'
    ],
    safetyTips: [
      'Free wheelchairs with volunteers are readily available at the information office.',
      'Witness the night Palki Sahib ceremony (Guru Granth Sahib procession) around 9:30 PM.'
    ],
    mustTrySatvikFood: ['Holy Guru Ka Langar', 'Karah Prasad with pure Ghee', 'Amritsari Kulcha with Chole', 'Sweet Lassi at Ahuja Lassi'],
    recommendedStayTypes: ['SGPC Sarai (Guru Arjan Dev Niwas)', 'Heritage Boutique hotels near Town Hall', '4-Star properties in Ranjit Avenue'],
    coordinates: { lat: 31.6200, lng: 74.8765 },
    featuredTemples: ['golden-temple', 'akal-takht', 'durgiana-temple', 'ram-tirth'],
    ghatsOrSpots: ['Amrit Sarovar', 'Heritage Street', 'Jallianwala Bagh', 'Gobindgarh Fort']
  },
  {
    id: 'tirupati',
    slug: 'tirupati',
    name: 'Tirupati (Tirumala)',
    state: 'Andhra Pradesh',
    country: 'India',
    tagline: 'Abode of Sri Venkateswara Swamy in the Seshachalam Hills',
    religiousSignificance: 'One of the most visited and venerated Vaishnavite temples in the world, dedicated to Lord Venkateswara (Balaji), a form of Vishnu believed to save mankind from the trials of Kali Yuga.',
    description: 'Perched high in the sacred Seven Hills of Tirumala, this grand Dravidian temple radiates unmatched energy and devotion. Millions line up chanting "Govinda Govinda" to catch a glimpse of the Lord adorned with diamonds and gold.',
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism'],
    categories: ['Ancient Temples', 'Hill Shrines'],
    bestTimeToVisit: 'September to February (Pleasant hill climate)',
    idealDurationDays: 2,
    popularityScore: 99,
    seniorFriendlyScore: 5,
    tags: ['Tirumala Balaji', 'Seshachalam Hills', 'Tirupati Laddoo', 'Padmavathi Temple', 'Govinda'],
    climate: 'Pleasant on hills (18°C - 30°C), warmer at base',
    howToReach: {
      air: 'Tirupati Airport (TIR) at Renigunta has flights from Hyderabad, Chennai, Bengaluru, Delhi.',
      train: 'Tirupati Main (TPTY) & Renigunta Junction (RU) are major railway nodes.',
      road: '3.5 hours from Chennai (140 km), 4.5 hours from Bengaluru (250 km).'
    },
    localTransportation: ['TTD Ghat Road Free Electric Buses', 'APSRTC High Frequency Buses', 'Pre-paid Taxis to Tirumala Hill'],
    culturalEtiquette: [
      'Strict traditional dress code: Dhoti/Kurta or Pyjama for men; Saree or Half-Saree or Churidar with Dupatta for women.',
      'Western outfits (jeans, t-shirts, shorts) are strictly prohibited in the Darshan queue.'
    ],
    safetyTips: [
      'Book Special Entry Darshan (₹300) or Senior Citizen Darshan tokens weeks in advance on the official TTD Devasthanams portal.',
      'Senior citizens have a dedicated, comfortable entry gate with seated waiting halls.'
    ],
    mustTrySatvikFood: ['World-famous GI-tagged Tirupati Laddoo Prasadam', 'TTD Nitya Annadanam (Free sacred meals for all)', 'South Indian Tiffin: Ghee Roast Dosa & Filter Coffee'],
    recommendedStayTypes: ['TTD Cottages & Guest Houses in Tirumala', 'Modern Star Hotels in Tirupati city at hill base'],
    coordinates: { lat: 13.6288, lng: 79.4192 },
    featuredTemples: ['tirupati-balaji', 'padmavathi-temple', 'govindaraja-swamy', 'kapila-theertham'],
    ghatsOrSpots: ['Swami Pushkarini', 'Silathoranam Natural Rock Arch', 'Akasa Ganga', 'Papavinasam']
  },
  {
    id: 'mathura-vrindavan',
    slug: 'mathura-vrindavan',
    name: 'Mathura & Vrindavan',
    state: 'Uttar Pradesh',
    country: 'India',
    tagline: 'The Enchanting Land of Krishna Leela & Braj Bhumi',
    religiousSignificance: 'Mathura is the sacred Janmabhoomi (birthplace) of Lord Krishna, while nearby Vrindavan, Govardhan, and Barsana are where Krishna performed his divine pastimes (Leelas) with Radha and the Gopis.',
    description: 'The twin holy towns resonate with spontaneous chants of "Radhe Radhe!" at every corner. From the ancient Krishna Janmasthan to the lively Banke Bihari temple, illuminated Prem Mandir, and the serene Yamuna ghats, Braj Bhumi is soaked in pure devotion.',
    heroImage: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism'],
    categories: ['Ancient Temples', 'Sacred Rivers & Ghats', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Special during Janmashtami & Holi)',
    idealDurationDays: 3,
    popularityScore: 95,
    seniorFriendlyScore: 4,
    tags: ['Banke Bihari', 'Krishna Janmabhoomi', 'Prem Mandir', 'ISKCON Vrindavan', 'Govardhan Parikrama'],
    climate: 'Winter: 8°C - 24°C, Summer: 30°C - 44°C',
    howToReach: {
      air: 'Nearest airports: Agra (60 km) and Delhi Indira Gandhi International (160 km).',
      train: 'Mathura Junction (MTJ) is a primary junction on the Delhi-Mumbai / Delhi-Chennai routes.',
      road: 'Yamuna Expressway provides a fast 2.5-hour drive from Delhi NCR.'
    },
    localTransportation: ['E-Rickshaws everywhere in Vrindavan galis', 'E-Buses connecting Mathura & Vrindavan (12 km)', 'Battery Carts at Prem Mandir'],
    culturalEtiquette: [
      'Keep spectacles, sunglasses, and snacks safely zipped inside bags due to playful monkeys around Banke Bihari.',
      'Banke Bihari temple has a curtain drawn every few minutes (parda) to prevent visitors from fainting in ecstatic devotion.'
    ],
    safetyTips: [
      'Visit Banke Bihari either early morning at opening or late afternoon to avoid the mid-day rush.',
      'Use registered battery rickshaws for Govardhan Parikrama if walking 21 km is strenuous for seniors.'
    ],
    mustTrySatvikFood: ['Mathura Peda (GI tagged)', 'Bedai-Jalebi breakfast', 'Makhan Mishri Prasadam', 'Vrindavan Rabdi & Kesar Milk'],
    recommendedStayTypes: ['ISKCON MVT Guesthouse', 'Ashrams along Raman Reti', 'Modern resorts on Vrindavan-Chhatikara road'],
    coordinates: { lat: 27.4924, lng: 77.6737 },
    featuredTemples: ['banke-bihari', 'krishna-janmabhoomi', 'prem-mandir', 'iskcon-vrindavan', 'radha-raman'],
    ghatsOrSpots: ['Vishram Ghat', 'Keshi Ghat', 'Nidhivan', 'Seva Kunj', 'Govardhan Hill']
  },
  {
    id: 'bodh-gaya',
    slug: 'bodh-gaya',
    name: 'Bodh Gaya',
    state: 'Bihar',
    country: 'India',
    tagline: 'The Seat of Enlightenment of Gautama Buddha',
    religiousSignificance: 'The holiest Buddhist pilgrimage site in the world, where Prince Siddhartha attained supreme enlightenment (Bodhi) under the sacred Bodhi Tree around 500 BCE.',
    description: 'A serene sanctuary of world peace, Bodh Gaya features the majestic UNESCO World Heritage Mahabodhi Temple, the sacred Bodhi Tree, the Diamond Throne (Vajrasana), and stunning monasteries built by Buddhist communities from Japan, Thailand, Tibet, Bhutan, Sri Lanka, and Vietnam.',
    heroImage: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Buddhism', 'Hinduism'],
    categories: ['Ancient Temples', 'Ashrams & Retreats', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Peaceful, cool meditation weather)',
    idealDurationDays: 2,
    popularityScore: 92,
    seniorFriendlyScore: 5,
    tags: ['Mahabodhi Temple', 'Bodhi Tree', 'Great Buddha Statue', 'Vipassana', 'Vishnupad Gaya'],
    climate: 'Mild winter (10°C - 24°C), Summer hot, Monsoon lush green',
    howToReach: {
      air: 'Gaya International Airport (GAY) is 10 km away with flights from Bangkok, Colombo, and Delhi.',
      train: 'Gaya Junction (GAYA) is 16 km from Bodh Gaya, with Rajdhani/Vande Bharat connectivity.',
      road: 'Well connected via Grand Trunk Road from Varanasi (250 km, 4.5 hrs) and Patna (110 km).'
    },
    localTransportation: ['E-Rickshaws', 'Bicycles for rent', 'Walking pathways with wheelchair ramps everywhere'],
    culturalEtiquette: [
      'Maintain noble silence in the inner meditation courtyard around the Bodhi Tree.',
      'Remove shoes at the temple entrance; socks are allowed on the marble walkways.',
      'Mobiles must be deposited at the free counter before entering the Mahabodhi complex.'
    ],
    safetyTips: [
      'Wheelchairs and friendly security attendants are readily available at the main gate.',
      'Combine your visit with Pind Daan rituals at Vishnupad Temple in Gaya city (12 km).'
    ],
    mustTrySatvikFood: ['Tibetan Butter Tea & Momos', 'Bihari Litti Chokha with Desi Ghee', 'Satvik Buddhist Herbal Soups'],
    recommendedStayTypes: ['Monastery Guest Houses', 'Root Institute Buddhist Retreat', '4-Star Pilgrim Hotels'],
    coordinates: { lat: 24.6961, lng: 84.9869 },
    featuredTemples: ['mahabodhi-temple', 'great-buddha-statue', 'vishnupad-gaya', 'thai-monastery'],
    ghatsOrSpots: ['Sacred Bodhi Tree', 'Muchalinda Lake', 'Sujata Kuti', 'Dungeshwari Caves']
  },
  {
    id: 'somnath-dwarka',
    slug: 'somnath-dwarka',
    name: 'Somnath & Dwarka',
    state: 'Gujarat',
    country: 'India',
    tagline: 'The First Jyotirlinga & the Golden Kingdom of Krishna',
    religiousSignificance: 'Somnath stands as the first among the 12 sacred Jyotirlingas, overlooking the Arabian Sea. Dwarka is one of the four cardinal Char Dhams established by Adi Shankaracharya and the ancient kingdom of Krishna.',
    description: 'Set along the dramatic Arabian Sea coastline of Saurashtra, this divine circuit unites the primordial power of Lord Shiva at Somnath with the royal glory of the Dwarkadhish Temple (Jagat Mandir) in Dwarka and the island of Beyt Dwarka.',
    heroImage: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism'],
    categories: ['Ancient Temples', 'Jyotirlingas', 'Char Dham', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Pleasant coastal breezes)',
    idealDurationDays: 4,
    popularityScore: 93,
    seniorFriendlyScore: 5,
    tags: ['Somnath Jyotirlinga', 'Dwarkadhish', 'Beyt Dwarka', 'Nageshwar Jyotirlinga', 'Sound & Light Show'],
    climate: 'Pleasant coastal climate (15°C - 28°C in winter)',
    howToReach: {
      air: 'Nearest airports: Rajkot (Hirasar) International Airport, Porbandar, or Jamnagar Airport.',
      train: 'Veraval Junction (VRL) for Somnath and Dwarka (DWK) are connected via express trains.',
      road: 'Coastal highway connectivity via Porbandar (Somnath to Dwarka is ~230 km, 4.5 hrs scenic drive).'
    },
    localTransportation: ['Sudarshan Setu bridge bus/shuttle to Beyt Dwarka', 'E-Rickshaws & Temple Taxis', 'Somnath Trust Battery Carts'],
    culturalEtiquette: [
      'Both temples enforce strict security: all mobile phones, bags, and electronic smart keys must be placed in free trust lockers.',
      'Attend the majestic evening Sound and Light Show (Jay Somnath) at the seaside amphitheater.'
    ],
    safetyTips: [
      'Senior citizens and disabled pilgrims have dedicated ramped entryways with complimentary golf cart transfers.',
      'Sudarshan Setu (India\'s longest cable-stayed bridge) now provides direct road access to Beyt Dwarka island without ferry boat delays.'
    ],
    mustTrySatvikFood: ['Authentic Gujarati Thali with Khichdi Kadhi', 'Dwarkadhish Temple Makhan Bhog', 'Kathiyawadi Dhokla & Fafda'],
    recommendedStayTypes: ['Shree Somnath Trust Sagar Darshan Guest House', 'Dwarka Devasthanam Dharamshalas', 'Coastal Pilgrimage Resorts'],
    coordinates: { lat: 20.8880, lng: 70.4012 },
    featuredTemples: ['somnath-temple', 'dwarkadhish-temple', 'nageshwar-jyotirlinga', 'rukmini-devi-temple'],
    ghatsOrSpots: ['Triveni Sangam Somnath', 'Gomti Ghat Dwarka', 'Sudama Setu', 'Bhalka Tirth']
  },
  {
    id: 'puri',
    slug: 'puri',
    name: 'Puri',
    state: 'Odisha',
    country: 'India',
    tagline: 'The Sacred Abode of Lord Jagannath & the Grand Rath Yatra',
    religiousSignificance: 'One of the four sacred Char Dham pilgrimage sites, where Lord Jagannath (Lord of the Universe), along with Balabhadra and Subhadra, blesses devotees. Famous for the world-renowned annual Rath Yatra (Chariot Festival).',
    description: 'Puri sits on the Bay of Bengal and is celebrated for the 12th-century Jagannath Temple, the world\'s largest traditional kitchen (Ananda Bazar) serving the heavenly Mahaprasad, and the spiritual Golden Beach.',
    heroImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism'],
    categories: ['Ancient Temples', 'Char Dham', 'Sacred Rivers & Ghats'],
    bestTimeToVisit: 'October to March (Pleasant ocean breeze), June/July for Rath Yatra',
    idealDurationDays: 3,
    popularityScore: 94,
    seniorFriendlyScore: 4,
    tags: ['Jagannath Temple', 'Chhappan Bhog Mahaprasad', 'Rath Yatra', 'Golden Beach', 'Konark Sun Temple'],
    climate: 'Coastal warm; winter is cool & breezy (16°C - 27°C)',
    howToReach: {
      air: 'Biju Patnaik International Airport, Bhubaneswar (BBI) is 60 km away (~1 hour drive via NH 316).',
      train: 'Puri Railway Station (PURI) connects directly with Kolkata (Howrah), Delhi, Chennai, and Mumbai.',
      road: 'Scenic Marine Drive connects Bhubaneswar to Puri and Konark.'
    },
    localTransportation: ['Cycle Rickshaws & E-Rickshaws on Grand Road (Bada Danda)', 'Prepaid Taxis', 'Battery Carts'],
    culturalEtiquette: [
      'Strict entry rules: Non-Hindus are traditionally not allowed inside the inner temple; they can view Patitapabana at the Lion Gate (Singhadwara).',
      'Do not carry leather items (belts, wallets) inside the temple.'
    ],
    safetyTips: [
      'Purchase the authentic 56-dish Mahaprasad (Abhada) directly inside the temple\'s Ananda Bazar.',
      'Seniors can hire registered temple Sevayats or use the battery-cart access corridor on Bada Danda.'
    ],
    mustTrySatvikFood: ['Lord Jagannath Mahaprasad (Kanika, Dalma, Khechudi, Poda Pitha)', 'Puri Khaja (sweet crispy pastry)', 'Fresh Chenna Poda'],
    recommendedStayTypes: ['OTDC Panthanivas', 'Sea-facing Heritage Hotels on VIP Road', 'Pilgrim Dharamshalas near Swargadwar'],
    coordinates: { lat: 19.8135, lng: 85.8312 },
    featuredTemples: ['jagannath-temple', 'gundicha-temple', 'lokanath-temple', 'konark-sun-temple'],
    ghatsOrSpots: ['Swargadwar Beach', 'Chakratirtha', 'Narendra Pokhari Tank', 'Raghurajpur Heritage Craft Village']
  },
  {
    id: 'madurai-rameswaram',
    slug: 'madurai-rameswaram',
    name: 'Madurai & Rameswaram',
    state: 'Tamil Nadu',
    country: 'India',
    tagline: 'Meenakshi Temple Marvel & the Southern Jyotirlinga',
    religiousSignificance: 'Madurai is home to the architectural wonder Meenakshi Amman Temple. Rameswaram is a sacred Char Dham and home to Ramanathaswamy Temple, where Lord Rama worshipped Shiva after the Lanka war.',
    description: 'This southern pilgrimage journey combines the towering carved Gopurams of Madurai with the holy island of Rameswaram, connected by the iconic Pamban Bridge over the turquoise Indian Ocean.',
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Hinduism'],
    categories: ['Ancient Temples', 'Jyotirlingas', 'Char Dham', 'Heritage Pilgrimage'],
    bestTimeToVisit: 'October to March (Pleasant tropical weather)',
    idealDurationDays: 3,
    popularityScore: 95,
    seniorFriendlyScore: 4,
    tags: ['Meenakshi Amman', 'Ramanathaswamy', '22 Holy Theerthams', 'Pamban Bridge', 'Dhanushkodi'],
    climate: 'Tropical warm; winter is mild (20°C - 30°C)',
    howToReach: {
      air: 'Madurai International Airport (IXM) has flights from Chennai, Bengaluru, Mumbai, Dubai, Singapore.',
      train: 'Madurai Junction (MDU) & Rameswaram (RMM) feature dedicated pilgrim express trains.',
      road: 'Superb 4-lane highway from Madurai to Rameswaram (170 km, 3.5 hrs drive).'
    },
    localTransportation: ['AC Tourist Taxis', 'Auto Rickshaws', 'Special Theertham Bathing Guides'],
    culturalEtiquette: [
      'Strict dress code: Traditional Indian attire (Dhoti, Saree, Salwar). Jeans and shorts are strictly banned.',
      'Mobile phones are strictly prohibited inside Meenakshi Amman Temple; use the digital locker facility.'
    ],
    safetyTips: [
      'The 22 holy well baths (Theerthams) inside Ramanathaswamy Temple are managed with change rooms.',
      'Battery cars are available for elderly pilgrims from Rameswaram bus stand to temple gates.'
    ],
    mustTrySatvikFood: ['Traditional South Indian Banana Leaf Meals', 'Madurai Jigarthanda dessert', 'Temple Puliyodarai (Tamarind Rice) Prasadam'],
    recommendedStayTypes: ['TTDC Hotel Tamil Nadu', 'Spiritual Ashrams near West Tower', 'Modern star hotels in Madurai city'],
    coordinates: { lat: 9.9252, lng: 78.1198 },
    featuredTemples: ['meenakshi-amman', 'ramanathaswamy-temple', 'koodal-azhagar', 'kothandaramaswamy'],
    ghatsOrSpots: ['Agni Theertham', 'Pamban Bridge Viewpoint', 'Dhanushkodi Ram Setu Point', 'Thirumalai Nayakkar Mahal']
  },
  {
    id: 'shirdi-nashik',
    slug: 'shirdi-nashik',
    name: 'Shirdi & Nashik',
    state: 'Maharashtra',
    country: 'India',
    tagline: 'Abode of Sai Baba & Trimbakeshwar Jyotirlinga',
    religiousSignificance: 'Shirdi is the sacred samadhi shrine of Sri Sai Baba, who taught universal love and faith ("Sabka Malik Ek"). Nashik is situated along the sacred Godavari River and is home to the Trimbakeshwar Jyotirlinga.',
    description: 'A deeply peaceful pilgrimage combining the serene devotion of Shirdi Sai Baba with the ancient Vedic spiritual energy of Nashik (Panchavati, where Rama, Sita, and Lakshmana stayed during exile) and Trimbakeshwar Jyotirlinga at the base of Brahmagiri mountain.',
    heroImage: 'https://images.unsplash.com/photo-1596405344148-2d0ae5f30376?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
    ],
    traditions: ['Multi-Faith', 'Hinduism', 'Sufism'],
    categories: ['Ancient Temples', 'Jyotirlingas', 'Ashrams & Retreats'],
    bestTimeToVisit: 'September to March (Pleasant climate, ideal for darshan)',
    idealDurationDays: 3,
    popularityScore: 96,
    seniorFriendlyScore: 5,
    tags: ['Sai Baba Samadhi', 'Trimbakeshwar', 'Panchavati', 'Godavari Aarti', 'Shani Shingnapur'],
    climate: 'Mild winter (12°C - 27°C), pleasant monsoon',
    howToReach: {
      air: 'Shirdi International Airport (SAG) is 14 km from temple; Nashik Airport (Ozar) has domestic flights.',
      train: 'Sainagar Shirdi (SNSI) & Nashik Road (NK) connect with Mumbai, Delhi, Bengaluru, Hyderabad.',
      road: 'Samruddhi Mahamarg Expressway connects Mumbai to Shirdi in 3.5 hours.'
    },
    localTransportation: ['Shirdi Sansthan Free Electric Shuttles', 'App Cabs', 'Auto Rickshaws'],
    culturalEtiquette: [
      'Sai Baba temple welcomes people of all religions and walks of life.',
      'Pre-book Kakad Aarti or VIP Darshan passes on the official Shri Saibaba Sansthan Trust portal.'
    ],
    safetyTips: [
      'Shirdi Sansthan offers unmatched wheelchair accessibility, ramps, and elderly assistance at all gates.',
      'Enjoy the free nutritious Prasada at the Mega Solar Prasadalaya, one of the world\'s largest solar kitchens.'
    ],
    mustTrySatvikFood: ['Sai Prasadalaya Boondi & Mahaprasad', 'Maharashtrian Pithla Bhakri', 'Nashik Misal Pav (Mild Satvik version available)'],
    recommendedStayTypes: ['Sai Sansthan Bhakta Niwas', 'Star Pilgrim Hotels along Nagar-Manmad road', 'Nashik Godavari riverfront hotels'],
    coordinates: { lat: 19.7645, lng: 74.4762 },
    featuredTemples: ['sai-baba-samadhi', 'trimbakeshwar-temple', 'kala-ram-temple', 'muktidham'],
    ghatsOrSpots: ['Dwarkamai', 'Chavadi', 'Ram Kund Nashik', 'Panchavati Sita Gufa', 'Shani Shingnapur (70 km)']
  }
];
