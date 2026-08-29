import { Temple } from '../types';

export const TEMPLES: Temple[] = [
  {
    id: 'kashi-vishwanath',
    slug: 'kashi-vishwanath',
    name: 'Shri Kashi Vishwanath Jyotirlinga Temple',
    destinationId: 'varanasi',
    destinationName: 'Varanasi',
    state: 'Uttar Pradesh',
    mainDeity: 'Lord Shiva (Vishwanatha - Ruler of the Universe)',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    summary: 'The heart of spiritual Kashi, housing one of the 12 supreme Jyotirlingas. Connected directly to the sacred Ganga through the magnificent Kashi Vishwanath Corridor.',
    historyAndSignificance: 'Mentioned extensively in the Skanda Purana, the temple represents the eternal light of Shiva. Reconstructed in 1780 by Queen Ahilyabai Holkar of Indore and expanded in 2021 with the riverfront Dham Corridor.',
    timings: '03:00 AM to 11:00 PM (Gates open early for Mangala Aarti)',
    aartiTimings: [
      { name: 'Mangala Aarti', time: '03:00 AM - 04:00 AM', description: 'Deeply auspicious first dawn worship of the Jyotirlinga' },
      { name: 'Bhog Aarti', time: '11:15 AM - 12:20 PM', description: 'Sacred mid-day offering and decoration' },
      { name: 'Sandhya Aarti', time: '07:00 PM - 08:15 PM', description: 'Resonant evening Vedic chant offering with bells' },
      { name: 'Shringar / Ratri Aarti', time: '09:00 PM - 10:15 PM', description: 'Night embellishment and floral decoration' },
      { name: 'Shayan Aarti', time: '10:30 PM - 11:00 PM', description: 'Bedtime lullaby hymns before temple rest' }
    ],
    dressCode: {
      men: 'Dhoti-Kurta or Pyjama-Kurta for Sparsh Darshan / Garbhagriha entry. Clean traditional attire for general queues.',
      women: 'Saree, Salwar Kameez with Dupatta. Modest attire covering shoulders and legs.',
      general: 'No leather belts, western shorts, or tight clothing permitted in the inner Sanctum.'
    },
    entryFee: 'Free for general darshan queue. Sugam Darshan (VIP priority pass): ₹300 per person. Mangala Aarti pass: ₹500 - ₹1,000.',
    vipDarshanInfo: 'Book Sugam Darshan or Aarti passes online via the official shrikashivishwanath.org portal. Senior citizens can use Gate No. 4 (Chhattadwar / VIP Corridor).',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 150,
      notes: 'The new Corridor features smooth marble ramps, golf carts from the Ganga ghat gate, and dedicated senior citizen holding lounges with water and seating.'
    },
    majorFestivals: ['Maha Shivratri', 'Shravan Maas Mondays', 'Dev Deepawali', 'Rangbhari Ekadashi'],
    rulesAndEtiquette: [
      'Mobile phones, cameras, smartwatches, and leather goods must be deposited in electronic lockers outside Gate 4.',
      'Ganga Jal can be brought in metal or clean plastic containers for Jalabhishek.',
      'Respect the queue speed inside the Sanctum Sanctorum.'
    ],
    nearbyPlaces: ['Annapurna Devi Temple (adjacent)', 'Dundi Raj Ganesh', 'Dashashwamedh Ghat', 'Manikarnika Ghat'],
    nearbyAccommodation: 'Kashi Vishwanath Yatri Niwas (inside corridor), Cantonment Hotels (Taj Ganges, Radisson), Godowlia Dharamshalas.',
    aiTips: 'Book Mangala Aarti passes 30 days prior. If visiting in summer, go either before 7:30 AM or after 7:30 PM when marble floors are cooler.',
    isVerified: true
  },
  {
    id: 'ram-janmabhoomi',
    slug: 'ram-janmabhoomi',
    name: 'Shri Ram Janmabhoomi Mandir',
    destinationId: 'ayodhya',
    destinationName: 'Ayodhya',
    state: 'Uttar Pradesh',
    mainDeity: 'Bhagwan Shri Ram Lalla Virajman (5-year-old child form of Rama)',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1707343843437-caacff5cfa74?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80'
    ],
    summary: 'The monumental Nagara-style stone temple built at the sacred birthplace of Lord Rama in Ayodhya, consecrated with global devotion.',
    historyAndSignificance: 'Built entirely without steel using carved pink Bansi Paharpur sandstone, it honors the divine avatar of Maryada Purushottam Lord Rama. The 51-inch black granite idol sculpted by Arun Yogiraj represents childlike innocence and radiant divinity.',
    timings: '06:30 AM to 09:30 PM (Darshan continues smoothly in 4 time slots)',
    aartiTimings: [
      { name: 'Jagaran / Shringar Aarti', time: '06:30 AM', description: 'Morning awakening and decoration' },
      { name: 'Bhog Aarti', time: '12:00 PM', description: 'Mid-day food offering to Ram Lalla' },
      { name: 'Sandhya Aarti', time: '07:30 PM', description: 'Evening lamps and stuti hymns' }
    ],
    dressCode: {
      men: 'Decent traditional Indian clothing (Kurta Pyjama, Dhoti).',
      women: 'Saree, Salwar Kameez, long skirts.',
      general: 'Modest respectful clothing.'
    },
    entryFee: 'Free entry for all devotees. Free token passes issued by Trust for smooth crowd management.',
    vipDarshanInfo: 'Passes for Aarti or special wheelchair access can be generated free/reserved on srjbtkshetra.org using government ID.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 250,
      notes: 'State-of-the-art Pilgrim Facilitation Centre (PFC) provides 500+ free wheelchairs, electric buggy carts for seniors, and climate-controlled shaded waiting bays.'
    },
    majorFestivals: ['Ram Navami', 'Deepotsav Ayodhya', 'Diwali', 'Hanuman Jayanti'],
    rulesAndEtiquette: [
      'Digital devices, pens, belts with metal buckles, earphones must be safely stored in the high-tech PFC locker bay (free).',
      'Free Elaichi Dana and Pedas are given as Prasadam upon exit.'
    ],
    nearbyPlaces: ['Hanuman Garhi', 'Kanak Bhawan', 'Dashrath Mahal', 'Sarayu River Ram Ki Paidi'],
    nearbyAccommodation: 'Teerth Kshetra Sugam Niwas, Tent City Brahma Kund, Ayodhya Dham Hotels.',
    aiTips: 'The best time to visit for minimal wait times is between 1:00 PM - 3:30 PM on weekdays. Electric carts take elderly passengers right up to the Mandir staircase.',
    isVerified: true
  },
  {
    id: 'mahakaleshwar',
    slug: 'mahakaleshwar',
    name: 'Shri Mahakaleshwar Jyotirlinga Temple',
    destinationId: 'ujjain',
    destinationName: 'Ujjain',
    state: 'Madhya Pradesh',
    mainDeity: 'Lord Shiva (Mahakal - Lord of Time and Death)',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=800&q=80',
    summary: 'The legendary Dakshinmukhi (South-facing) Jyotirlinga in Ujjain, world-famous for its dawn Bhasma Aarti performed with sacred holy ashes.',
    historyAndSignificance: 'Mentioned by Kalidasa in Meghaduta, Mahakaleshwar sits at the intersection of the Tropic of Cancer and the ancient prime meridian of Hindu geography. The vast Mahakal Lok corridor depicts Shiva Leelas in grand sculptures.',
    timings: '04:00 AM to 11:00 PM (Bhasma Aarti starts at 04:00 AM)',
    aartiTimings: [
      { name: 'Bhasma Aarti', time: '04:00 AM - 06:00 AM', description: 'Sacred ash worship with damru & conch shells' },
      { name: 'Naivedya Aarti', time: '10:30 AM - 11:30 AM', description: 'Morning food offering' },
      { name: 'Sandhya Aarti', time: '05:00 PM - 06:00 PM', description: 'Evening twilight worship' },
      { name: 'Shayan Aarti', time: '10:30 PM - 11:00 PM', description: 'Night floral Aarti' }
    ],
    dressCode: {
      men: 'Pure unstitched cotton/silk Dhoti-Sola (no stitched vests) for inner Garbhagriha Bhasma Aarti.',
      women: 'Traditional Saree (no salwar suits or western wear) for Garbhagriha Bhasma Aarti.',
      general: 'Traditional Indian clothing for normal viewing gallery darshan.'
    },
    entryFee: 'General Darshan: Free. Protocol / VIP Darshan token: ₹250. Bhasma Aarti advance booking: ₹200 (online) or free daily offline token quota.',
    vipDarshanInfo: 'VIP tickets and Bhasma Aarti slots can be booked on mahakaleshwar.nic.in up to 30 days prior.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 200,
      notes: 'Mahakal Lok features electric buggies to ferry seniors across the 900-meter corridor directly to the temple porch.'
    },
    majorFestivals: ['Maha Shivratri', 'Shravan Sawan Sawari (Royal Palanquin Procession)', 'Simhastha Kumbh Mela', 'Nagchandreshwar on Nag Panchami'],
    rulesAndEtiquette: [
      'Garbhagriha entry requires following strict sanitation and attire codes.',
      'Carry original Aadhaar/Government ID matching your online Aarti booking confirmation.'
    ],
    nearbyPlaces: ['Kal Bhairav Temple', 'Harsiddhi Mata Shaktipeeth', 'Sandipani Ashram', 'Ram Ghat on Kshipra'],
    nearbyAccommodation: 'Mahakal Dharamshala, MP Tourism Shipra Hotel, Indore-Ujjain Expressway stays.',
    aiTips: 'If you could not get online Bhasma Aarti tickets, visit the offline counter near Gate 4 at 07:00 AM on the prior morning with your Aadhaar card.',
    isVerified: true
  },
  {
    id: 'golden-temple',
    slug: 'golden-temple',
    name: 'Sri Harmandir Sahib (Golden Temple)',
    destinationId: 'amritsar',
    destinationName: 'Amritsar',
    state: 'Punjab',
    mainDeity: 'Guru Granth Sahib Ji (Eternal Living Guru of Sikhism)',
    tradition: 'Sikhism',
    image: 'https://images.unsplash.com/photo-1596405344148-2d0ae5f30376?auto=format&fit=crop&w=800&q=80',
    summary: 'The sanctum sanctorum of Sikh faith, surrounded by the healing Amrit Sarovar. Known for 24/7 Gurbani Kirtan and the world\'s largest free Langar.',
    historyAndSignificance: 'Designed with four open doors symbolizing unconditional welcome to all four varnas and faiths. Guru Arjan Dev Ji installed the Adi Granth here in 1604. Maharaja Ranjit Singh adorned the sanctum with 400 kg of pure gold leaf in 1830.',
    timings: 'Open 24 hours every day, 365 days a year',
    aartiTimings: [
      { name: 'Prakash Ceremony (Dawn)', time: '04:00 AM - 05:00 AM', description: 'Guru Granth Sahib carried in golden palanquin from Akal Takht to sanctum' },
      { name: 'Asa Di Var Kirtan', time: '05:30 AM - 07:30 AM', description: 'Early morning divine classical Raag kirtan' },
      { name: 'Rehras Sahib (Sunset)', time: '06:30 PM - 07:15 PM', description: 'Evening prayer as sanctum lights illuminate Sarovar' },
      { name: 'Sukhasan Ceremony (Night)', time: '09:30 PM - 10:15 PM', description: 'Night procession retiring the Holy Scripture to Akal Takht' }
    ],
    dressCode: {
      men: 'Head must be covered (scarf/patka/turban provided free). Modest clothes (no shorts).',
      women: 'Head covered with dupatta/scarf. Modest clothes.',
      general: 'Shoes and socks must be checked at the free Joda Ghar; walk through foot-washing trough.'
    },
    entryFee: 'Completely free for everyone. Langar and drinking water (Chhabil) are served free round the clock.',
    vipDarshanInfo: 'All souls stand together in equal humility. No separate paid VIP tickets exist.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: false,
      walkingDistanceMeters: 100,
      notes: 'Free wheelchairs and Sewadar volunteers are located at the entrance to guide senior citizens smoothly down the marble bridge to the sanctum.'
    },
    majorFestivals: ['Gurpurab (Guru Nanak Jayanti & Guru Gobind Singh Jayanti)', 'Baisakhi', 'Bandi Chhor Divas (Diwali)', 'Hola Mohalla'],
    rulesAndEtiquette: [
      'No photography or videography inside the inner Sanctum.',
      'Maintain serene silence while listening to live Raag Kirtan.',
      'Partake in Langar while sitting in equal rows (Pangat) on the floor matting.'
    ],
    nearbyPlaces: ['Akal Takht', 'Durgiana Temple', 'Jallianwala Bagh (200m)', 'Gobindgarh Fort'],
    nearbyAccommodation: 'SGPC Sarai Yatri Niwas (Guru Arjan Dev Niwas), Boutique hotels on Heritage Walk.',
    aiTips: 'Experiencing the Palki Sahib night procession at 9:30 PM followed by fresh hot Karah Prasad is deeply moving. Visit the Langar kitchen (Seva) to chop vegetables or wash dishes.',
    isVerified: true
  },
  {
    id: 'tirupati-balaji',
    slug: 'tirupati-balaji',
    name: 'Sri Venkateswara Swamy Temple (Tirumala)',
    destinationId: 'tirupati',
    destinationName: 'Tirupati (Tirumala)',
    state: 'Andhra Pradesh',
    mainDeity: 'Lord Venkateswara / Balaji / Srinivasa',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    summary: 'The holy shrine on the 7th hill of Seshachalam, visited by over 75,000 pilgrims daily seeking the blessings of Lord Venkateswara.',
    historyAndSignificance: 'Regarded as the Kali Yuga Vaikuntham. Ancient kings from the Pallava, Chola, and Vijayanagara empires (especially Sri Krishnadevaraya) donated fabulous jewels and golden vimanas.',
    timings: '03:00 AM to 01:30 AM next day (Continuous Darshan cycles)',
    aartiTimings: [
      { name: 'Suprabhatam', time: '03:00 AM - 03:30 AM', description: 'Dawn waking hymn recited by scholars and family of saint Annamacharya' },
      { name: 'Thomala Seva', time: '03:30 AM - 04:30 AM', description: 'Floral garland decoration of the Lord' },
      { name: 'Koluvu & Archana', time: '04:30 AM - 05:30 AM', description: 'Daily account presentation and 1008 holy name chant' },
      { name: 'Ekantha Seva', time: '01:30 AM', description: 'Midnight lullaby before temple sanctum rest' }
    ],
    dressCode: {
      men: 'Traditional White Dhoti with Shirt/Uttariyam, or Pyjama-Kurta.',
      women: 'Saree, Half-Saree, or Churidar with Dupatta.',
      general: 'Strictly NO jeans, shorts, bermudas, miniskirts, or western sleeveless tops.'
    },
    entryFee: 'Sarvadarshanam (Free Token Queue): Free. Special Entry Darshan (SED): ₹300 per head.',
    vipDarshanInfo: 'Special slot for Senior Citizens (65+ yrs) & Disabled pilgrims (free with valid Aadhaar/proof) through dedicated Supatham gate twice daily (10:00 AM & 03:00 PM).',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 100,
      notes: 'Dedicated Senior Citizen queue bypassing the massive multi-tiered queue complexes. Seated AC holding halls with free hot milk, sambar rice, and water.'
    },
    majorFestivals: ['Sri Venkateswara Brahmotsavam (9 days in Sep/Oct)', 'Vaikunta Ekadashi', 'Rathasapthami', 'Ugadi'],
    rulesAndEtiquette: [
      'Carry your printed SED ticket along with the ORIGINAL Aadhaar card uploaded during booking.',
      'Mobile phones and luggage must be deposited at the free TTD scanning luggage counters outside the queue lines.'
    ],
    nearbyPlaces: ['Sri Padmavathi Ammavari Temple (Tiruchanur)', 'Swami Pushkarini', 'Silathoranam', 'Kapila Theertham'],
    nearbyAccommodation: 'TTD Cottages in Tirumala, Grand Ridge Tirupati, Fortune Select Grand Ridge, Marasa Sarovar.',
    aiTips: 'Book the ₹300 SED quota online exactly when released on the 24th of each month on ttdevasthanams.ap.gov.in. Senior citizen tokens can be booked for parents without rushing.',
    isVerified: true
  },
  {
    id: 'mahabodhi-temple',
    slug: 'mahabodhi-temple',
    name: 'Mahabodhi Temple Complex',
    destinationId: 'bodh-gaya',
    destinationName: 'Bodh Gaya',
    state: 'Bihar',
    mainDeity: 'Gautama Buddha (Enlightened One)',
    tradition: 'Buddhism',
    image: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80',
    summary: 'A UNESCO World Heritage Site marking the spot where Siddhartha Gautama attained supreme enlightenment under the sacred Bodhi Tree.',
    historyAndSignificance: 'Emperor Ashoka built the original stupa in the 3rd century BCE. The current 55-meter grand pyramidal temple dates back to the 5th-6th century Gupta period and stands as one of the oldest all-brick structures in eastern India.',
    timings: '05:00 AM to 09:00 PM (Daily)',
    aartiTimings: [
      { name: 'Morning Chanting & Meditation', time: '05:30 AM - 07:00 AM', description: 'Monks from across the world chant Pali Suttas' },
      { name: 'Evening Lamp Offering', time: '06:00 PM - 07:30 PM', description: 'Thousands of butter lamps illuminate the Bodhi Tree' }
    ],
    dressCode: {
      men: 'Modest respectful clothing covering shoulders and knees.',
      women: 'Modest respectful clothing.',
      general: 'Remove shoes at the gate; socks are allowed on the clean stone walkways.'
    },
    entryFee: 'Free entry for all. Camera / Video token: ₹100 / ₹300.',
    vipDarshanInfo: 'No VIP barriers; open peaceful meditation courtyards for all nationalities.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: false,
      rampAccess: true,
      elevators: false,
      seniorCitizenQueue: false,
      walkingDistanceMeters: 80,
      notes: 'Fully paved flat grounds with stone ramps leading directly to the Diamond Throne and Bodhi Tree parikrama.'
    },
    majorFestivals: ['Buddha Purnima (Vesak)', 'Kalachakra Festival', 'Kagyu Monlam Chenmo', 'International Tipitaka Chanting'],
    rulesAndEtiquette: [
      'Maintain noble silence around the Bodhi Tree meditation area.',
      'Mobile phones must be deposited in the secure token lockers at the main entrance gate.'
    ],
    nearbyPlaces: ['80-foot Great Buddha Statue', 'Thai Monastery', 'Royal Bhutan Monastery', 'Muchalinda Lake'],
    nearbyAccommodation: 'Root Institute, Mahayana Guest House, The Bodhi Palace Resort.',
    aiTips: 'Meditate in the serene shade of the Bodhi Tree during dawn (05:30 AM). Monks often share blessed Bodhi leaves that fall naturally.',
    isVerified: true
  },
  {
    id: 'banke-bihari',
    slug: 'banke-bihari',
    name: 'Shri Banke Bihari Mandir',
    destinationId: 'mathura-vrindavan',
    destinationName: 'Mathura & Vrindavan',
    state: 'Uttar Pradesh',
    mainDeity: 'Lord Krishna (Banke Bihari - the one bent in three places)',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1590077428593-a55bb07c4665?auto=format&fit=crop&w=800&q=80',
    summary: 'The most beloved Krishna temple in Vrindavan, consecrated by the mystic musician Swami Haridas through the pure melody of Raag Samadhi.',
    historyAndSignificance: 'Swami Haridas manifested the unified divine form of Radha-Krishna (Banke Bihari) at Nidhivan in the 16th century. To this day, no bells are rung in the temple to avoid disturbing the playful child Lord.',
    timings: 'Summer: 07:45 AM - 12:00 PM & 05:30 PM - 09:30 PM | Winter: 08:45 AM - 01:00 PM & 04:30 PM - 08:30 PM',
    aartiTimings: [
      { name: 'Shringar Aarti', time: '08:00 AM (Summer) / 09:00 AM (Winter)', description: 'Darshan of Thakur Ji decorated in yellow pitambar' },
      { name: 'Rajbhog Aarti', time: '11:45 AM (Summer) / 12:45 PM (Winter)', description: 'Grand mid-day bhog offering' },
      { name: 'Shayan Aarti', time: '09:15 PM (Summer) / 08:15 PM (Winter)', description: 'Night darshan before curtains close' }
    ],
    dressCode: {
      men: 'Casual decent clothing, Kurta Pyjama, or Dhoti.',
      women: 'Saree, Salwar Suit, long dresses.',
      general: 'Secure your spectacles/glasses before entering temple lane!'
    },
    entryFee: 'Free entry for all devotees.',
    vipDarshanInfo: 'Senior citizens and differently-abled pilgrims can use the VIP exit gate passage during regular opening hours.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: false,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 180,
      notes: 'Due to narrow heritage galis, E-rickshaws take pilgrims up to 150m from gate. Wheelchairs can be requested from trust sevadars.'
    },
    majorFestivals: ['Janmashtami (Only day Mangala Aarti happens at 01:45 AM)', 'Holi & Phoolon Ki Holi', 'Jhulan Yatra', 'Akshaya Tritiya (Charan Darshan)'],
    rulesAndEtiquette: [
      'Beware of temple monkeys: keep all glasses, food, and mobiles inside bags.',
      'The curtain is pulled closed and open every 2 minutes so devotees don\'t faint from divine ecstasy.'
    ],
    nearbyPlaces: ['Nidhivan', 'Radha Raman Temple', 'Prem Mandir', 'ISKCON Vrindavan', 'Keshi Ghat on Yamuna'],
    nearbyAccommodation: 'ISKCON MVT Guesthouse, Nidhivan Sarovar Portico, Brij View Suites.',
    aiTips: 'Visit right when gates open (around 08:45 AM in winter) to enjoy smooth darshan before peak tour bus crowds arrive.',
    isVerified: true
  },
  {
    id: 'somnath-temple',
    slug: 'somnath-temple',
    name: 'Shree Somnath Jyotirlinga Temple',
    destinationId: 'somnath-dwarka',
    destinationName: 'Somnath & Dwarka',
    state: 'Gujarat',
    mainDeity: 'Lord Shiva (Somnath - Protector of Moon God Chandra)',
    tradition: 'Hinduism',
    image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=800&q=80',
    summary: 'The eternal First Jyotirlinga, rising majestically where the Arabian Sea washes the sacred shores of Prabhas Patan.',
    historyAndSignificance: 'Described in the Rigveda, Somnath survived repeated destruction across centuries, symbolizing the indestructible resilience of Indian spiritual heritage. Reconstructed in Chalukyan architectural style by Sardar Vallabhbhai Patel in 1951.',
    timings: '06:00 AM to 10:00 PM (Aarti thrice daily, Sound & Light show at 08:00 PM)',
    aartiTimings: [
      { name: 'Pratah Aarti', time: '07:00 AM', description: 'Morning oceanfront Aarti' },
      { name: 'Madhyahna Aarti', time: '12:00 PM', description: 'Noon offering' },
      { name: 'Sandhya Aarti', time: '07:00 PM', description: 'Grand evening Aarti accompanied by ocean tides' }
    ],
    dressCode: {
      men: 'Traditional clothing (Dhoti, Kurta Pyjama). Jeans/T-shirts permitted in outer complex.',
      women: 'Saree, Salwar Kameez, long formal wear.',
      general: 'Modest clothing. Electronic devices strictly prohibited inside perimeter.'
    },
    entryFee: 'Free entry for all. Sound and Light show: ₹30 - ₹50.',
    vipDarshanInfo: 'VIP Darshan pass available for ₹200 at trust counter or somnath.org.',
    accessibility: {
      wheelchairAvailable: true,
      batteryCars: true,
      rampAccess: true,
      elevators: true,
      seniorCitizenQueue: true,
      walkingDistanceMeters: 90,
      notes: 'Shree Somnath Trust provides complimentary battery carts, smooth non-slip marble ramps, and priority entry for senior citizens.'
    },
    majorFestivals: ['Maha Shivratri', 'Shravan Somvar', 'Kartik Purnima Fair', 'Somnath Sangeet Mahotsav'],
    rulesAndEtiquette: [
      'Deposit phones, cameras, leather belts, and car keys in the computerized locker room (free).',
      'Do not miss the Baan Stambh (Arrow Pillar) indicating an unobstructed sea line straight to Antarctica.'
    ],
    nearbyPlaces: ['Bhalka Tirth (Where Krishna ascended)', 'Triveni Sangam Ghat', 'Geeta Mandir', 'Prabhas Patan Museum'],
    nearbyAccommodation: 'Sagar Darshan Guest House (Trust Sea-View Rooms), Lilavati Guest House, The Fern Residency.',
    aiTips: 'Book sea-view rooms at Sagar Darshan 45 days ahead. The evening 8:00 PM Sound & Light show narrated in Amitabh Bachchan\'s voice is unmissable.',
    isVerified: true
  }
];
