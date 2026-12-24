import type {
  Destination,
  MembershipPlan,
  TempleModelMeta,
  Testimonial,
} from '../types';

export const OFFICIAL_CONTACT = {
  brandName: 'Divine Destinies India',
  address: 'Divine Destinies India, Sector 62, Noida, Delhi NCR - 201309, India',
  phone: '+91 98765 43210',
  email: 'contact@divinedestiniesindia.co',
  hours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  website: 'https://www.divinedestiniesindia.com/',
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    packageTitle: 'Darjeeling Himalayan Bliss & Tea Estates',
    durationLabel: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    region: 'himalayan',
    image: '/src/assets/images/dest_darjeeling_1798041958839.jpg',
    templeId: 'stupa',
    sacredSite: 'Ghoom Monastery & Peace Pagoda',
    bestSeason: 'Oct – Apr',
    altitudeOrClimate: '2,042 m · Crisp Himalayan Air',
    coordinates: {
      lat: '27.04° N',
      lng: '88.26° E',
      mapX: 446,
      mapY: 274,
    },
    highlights: [
      'Mount Kanchenjunga golden sunrise at Tiger Hill',
      'Ghoom Monastery chanting and prayer-wheel courtyard',
      'Guided tasting across heritage organic tea gardens',
      'Private AC Innova transfers & Himalayan resort stay',
    ],
    culturalEtiquette: [
      'Spin monastery prayer wheels clockwise and step softly inside prayer halls.',
      'Remove footwear before entering sanctums; carry a light warm shawl for dawn visits.',
      'Ask before photographing monks during morning chanting sessions.',
    ],
    summary:
      'Wake above warm amber valleys to watch first saffron light ignite Kanchenjunga, then unwind across mist-laced tea estates and timeless Eastern Himalayan monasteries.',
    singleTourBaseInr: 26500,
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Himalayan Ascent',
        description:
          'Private chauffeured transfer from Bagdogra Airport through winding cedar hills to your deluxe Darjeeling retreat with evening Darjeeling tea welcome.',
      },
      {
        day: 2,
        title: 'Tiger Hill Sunrise & Sacred Monasteries',
        description:
          'Early dawn ascent to Tiger Hill for golden Kanchenjunga vistas, followed by Batasia Loop, Ghoom Monastery, and the Japanese Peace Pagoda.',
      },
      {
        day: 3,
        title: 'Heritage Tea Estates & Colonial Walk',
        description:
          'Curated plantation tour and first-flush tea tasting session, Padmaja Naidu Himalayan Zoo, and sunset stroll along Mall Road.',
      },
      {
        day: 4,
        title: 'Leisure Breakfast & Departure',
        description:
          'Unrushed Himalayan breakfast overlooking the ridge followed by private airport drop-off with dedicated concierge support.',
      },
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    packageTitle: 'Goa Luxury Coastal Escape & Sunset Cruise',
    durationLabel: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    region: 'coastal',
    image: '/src/assets/images/dest_goa_1798041957701.jpg',
    templeId: 'dravidian',
    sacredSite: 'Shri Mangeshi Temple & Old Goa Basilica',
    bestSeason: 'Nov – Mar',
    altitudeOrClimate: 'Coastal · Warm Golden Evenings',
    coordinates: {
      lat: '15.29° N',
      lng: '74.12° E',
      mapX: 204,
      mapY: 500,
    },
    highlights: [
      'Luxury beachfront heritage resort stay with private veranda',
      'Mandovi River sunset cruise with traditional Goan music',
      'Historic Portuguese forts & Old Goa UNESCO basilicas',
      'Evening lamp-lighting at Shri Mangeshi hilltop temple',
    ],
    culturalEtiquette: [
      'Dress modestly (shoulders and knees covered) when visiting Old Goa basilicas and Shri Mangeshi Temple.',
      'Traditional lamps are lit at dusk; photography inside the inner temple sanctum is prohibited.',
      'Beachwear is reserved strictly for shoreline zones.',
    ],
    summary:
      'Golden Konkan shores meet Indo-Portuguese architecture and serene lantern-lit hilltop temples, paced for effortless coastal luxury and sunset river cruises.',
    singleTourBaseInr: 25900,
    itinerary: [
      {
        day: 1,
        title: 'Coastal Check-In & Sunset Veranda',
        description:
          'Airport meet-and-greet and private AC transfer to your beachfront resort. Relax with a coastal welcome drink as golden hour lights the Arabian coast.',
      },
      {
        day: 2,
        title: 'Heritage Forts & Mandovi River Cruise',
        description:
          'Visit Fort Aguada, Candolim coastline, and Panjim Latin Quarter, concluding with an evening golden sunset cruise on the Mandovi River.',
      },
      {
        day: 3,
        title: 'Old Goa Sacred Circuit & Spice Plantation',
        description:
          'Explore Basilica of Bom Jesus, aromatic Ponda spice estates, and attend peaceful evening oil-lamp prayers at Shri Mangeshi Temple.',
      },
      {
        day: 4,
        title: 'Morning Shoreline Walk & Departure',
        description:
          'Gourmet buffet breakfast, leisure morning by the palms, and seamless chauffeured transfer to Goa airport.',
      },
    ],
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    packageTitle: 'Kashmir Jewels: Srinagar, Gulmarg & Dal Lake',
    durationLabel: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    region: 'himalayan',
    image: '/src/assets/images/dest_kashmir_1798041959500.jpg',
    templeId: 'nagara',
    sacredSite: 'Shankaracharya Hilltop Temple',
    bestSeason: 'Mar – Oct · Dec – Feb (Snow)',
    altitudeOrClimate: '1,585 m · Alpine Valley',
    coordinates: {
      lat: '34.08° N',
      lng: '74.79° E',
      mapX: 215,
      mapY: 112,
    },
    highlights: [
      'Hand-carved cedarwood luxury houseboat stay on Dal Lake',
      'Gulmarg Gondola snow excursion across Apharwat slopes',
      'Mughal Gardens — Shalimar Bagh & Nishat Bagh terraces',
      'Shankaracharya stone temple overlooking golden Srinagar',
    ],
    culturalEtiquette: [
      'Deposit phones and leather items at the base checkpoint before climbing to Shankaracharya Temple.',
      'Accept warm saffron Kahwa tea graciously when welcomed into local houseboats and artisan workshops.',
      'Carry modest layered attire suitable for alpine breezes and sacred grounds.',
    ],
    summary:
      'Drift across mirror-calm amber waters in a carved cedarwood houseboat, ascend snow-dusted peaks in Gulmarg, and contemplate ancient stone serenity above Srinagar.',
    singleTourBaseInr: 36500,
    itinerary: [
      {
        day: 1,
        title: 'Srinagar Arrival & Cedarwood Houseboat',
        description:
          'Private chauffeur welcome at Srinagar Airport, check-in to a heritage Dal Lake houseboat, and a tranquil golden-hour Shikara glide.',
      },
      {
        day: 2,
        title: 'Shankaracharya Temple & Mughal Gardens',
        description:
          'Morning ascent to the ancient stone Shankaracharya shrine, followed by terraced Nishat Bagh, Shalimar Bagh, and Saffron field stops.',
      },
      {
        day: 3,
        title: 'Gulmarg Alpine Meadows & Gondola',
        description:
          'Full-day scenic excursion to Gulmarg with optional high-altitude Gondola ride over pine forests and sunlit Himalayan snow ridges.',
      },
      {
        day: 4,
        title: 'Pahalgam or Local Craft Heritage',
        description:
          'Explore Kashmiri walnut woodcraft, hand-knotted silk carpets, and lakeside boutique dining with warm saffron Kahwa.',
      },
      {
        day: 5,
        title: 'Lakeside Morning & Departure',
        description:
          'Floating flower market dawn optional tour, gourmet breakfast, and private airport departure transfer.',
      },
    ],
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    packageTitle: 'Sikkim Odyssey: Gangtok & Tsomgo Lake',
    durationLabel: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    region: 'himalayan',
    image: '/src/assets/images/dest_sikkim_1798041959886.jpg',
    templeId: 'stupa',
    sacredSite: 'Rumtek & Enchey Monasteries',
    bestSeason: 'Mar – May · Oct – Dec',
    altitudeOrClimate: '1,650 m · Pure Mountain Mist',
    coordinates: {
      lat: '27.33° N',
      lng: '88.61° E',
      mapX: 468,
      mapY: 254,
    },
    highlights: [
      'Sacred Rumtek Dharma Chakra & Enchey monastery visits',
      'High-altitude glacial excursion to Tsomgo Lake (3,753 m)',
      'Golden hour mountain views & Gangtok MG Marg promenade',
      'Protected-area permit handling arranged for foreign guests',
    ],
    culturalEtiquette: [
      'International visitors require Sikkim entry permits — our concierge prepares all documentation ahead of arrival.',
      'Walk clockwise around stupas (chortens) and maintain hushed tones near butter-lamp shrines.',
      'Refrain from touching sacred thangkas, drums, or bronze horns in monastery halls.',
    ],
    summary:
      'Step into incense-scented courtyards lined with polished brass prayer wheels, traverse sacred Himalayan passes, and experience Sikkim’s timeless Buddhist grace.',
    singleTourBaseInr: 28900,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Gangtok & Evening Promenade',
        description:
          'Scenic private transfer to Gangtok through Teesta valley gorges, followed by boutique resort check-in and relaxed evening on MG Marg.',
      },
      {
        day: 2,
        title: 'Tsomgo Glacial Lake Excursion',
        description:
          'Guided high-altitude drive to sacred Tsomgo Lake with dramatic mountain backdrops, yak trails, and warm local herbal tea stops.',
      },
      {
        day: 3,
        title: 'Rumtek Monastery & Spiritual Circuit',
        description:
          'Full heritage day visiting Rumtek Monastery, Do Drul Chorten stupa, Namgyal Institute of Tibetology, and Enchey Monastery.',
      },
      {
        day: 4,
        title: 'Farewell & Departure Transfer',
        description:
          'Buffet breakfast overlooking eastern Himalayan peaks followed by chauffeured departure transfer to Bagdogra or Pakyong.',
      },
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    packageTitle: 'Kerala Backwaters & Hill Slopes',
    durationLabel: '4 Days / 3 Nights',
    days: 4,
    nights: 3,
    region: 'coastal',
    image: '/src/assets/images/dest_kerala_1798041960381.jpg',
    templeId: 'dravidian',
    sacredSite: 'Ettumanoor & Padmanabhaswamy Tradition',
    bestSeason: 'Sep – Mar',
    altitudeOrClimate: 'Tropical · Palm Lagoons & Tea Hills',
    coordinates: {
      lat: '9.93° N',
      lng: '76.26° E',
      mapX: 244,
      mapY: 626,
    },
    highlights: [
      'Tranquil Alleppey kettuvallam houseboat cruise at sunset',
      'Emerald tea plantations and spice ridges of Munnar',
      'Ayurvedic herbal wellness welcome and brass oil-lamp rituals',
      'Dravidian temple murals and classical Kathakali showcase',
    ],
    culturalEtiquette: [
      'Traditional modest dress (mundu/dhoti or long skirt/saree) is required inside select classical Kerala temple sanctums.',
      'Remove footwear and leave bags outside carved wooden temple gateways.',
      'Enjoy freshly prepared vegetarian Sadya meals served traditionally on banana leaves.',
    ],
    summary:
      'Glide softly along gold-lit palm lagoons in a teakwood houseboat, breathe cardamom-scented breezes in Munnar, and witness living South Indian temple arts.',
    singleTourBaseInr: 29500,
    itinerary: [
      {
        day: 1,
        title: 'Cochin Arrival & Drive to Munnar Hills',
        description:
          'Private AC vehicle meets you at Cochin Airport for a lush ascent past waterfalls and spice gardens to your Munnar hillside villa.',
      },
      {
        day: 2,
        title: 'Tea Slopes, Echo Point & Classical Arts',
        description:
          'Morning tea museum walk, panoramic hill viewpoints, spice garden heritage trail, and optional evening Kathakali dance performance.',
      },
      {
        day: 3,
        title: 'Alleppey Backwater Houseboat Retreat',
        description:
          'Descend to Alleppey to board your private carved wooden kettuvallam houseboat with onboard Kerala chef and sunset lagoon dining.',
      },
      {
        day: 4,
        title: 'Backwater Dawn & Departure',
        description:
          'Quiet golden sunrise over palm-fringed canals, breakfast on deck, and private transfer back to Cochin Airport.',
      },
    ],
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    packageTitle: 'Rajasthan Royal Heritage & Desert Gold',
    durationLabel: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    region: 'heritage',
    image: '/src/assets/images/dest_rajasthan_1798041958669.jpg',
    templeId: 'nagara',
    sacredSite: 'Pushkar Brahma Shrine & Dilwara Marble Temples',
    bestSeason: 'Oct – Mar',
    altitudeOrClimate: 'Arid Heritage · Warm Days, Crisp Nights',
    coordinates: {
      lat: '26.91° N',
      lng: '75.78° E',
      mapX: 222,
      mapY: 282,
    },
    highlights: [
      'Grand sandstone palace courtyard stays lit by brass diyas',
      'Amber Fort, Hawa Mahal & royal Jaipur heritage circuit',
      'Golden desert dunes sunset excursion with folk musicians',
      'Ornate carved Nagara temple traditions & Pushkar sacred lake',
    ],
    culturalEtiquette: [
      'Cover shoulders and head lightly when participating in sacred ghat prayers near Pushkar Lake.',
      'Step down barefoot onto marble temple thresholds and avoid pointing feet toward shrines.',
      'Local guides help arrange ethical, private artisan studio visits with fair pricing.',
    ],
    summary:
      'Step into India’s golden age inside honey-sandstone forts, candlelit palace courtyards, soaring Rajput domes, and intricately sculpted Nagara marble temples.',
    singleTourBaseInr: 34900,
    itinerary: [
      {
        day: 1,
        title: 'Jaipur Royal Welcome & Evening Aarti',
        description:
          'Private chauffeured arrival at your heritage palace hotel, courtyard welcome ceremony, and lantern-lit traditional Rajasthani dinner.',
      },
      {
        day: 2,
        title: 'Amber Fort, City Palace & Hawa Mahal',
        description:
          'Guided architectural immersion through mirrored palace halls, astronomical Jantar Mantar, and ancient sandstone bazaar lanes.',
      },
      {
        day: 3,
        title: 'Pushkar Sacred Lake & Brahma Temple',
        description:
          'Journey to serene Pushkar Lake framed by 52 sacred ghats and the rare ancient Brahma shrine, concluding with dusk lamp offerings.',
      },
      {
        day: 4,
        title: 'Desert Dunes & Cultural Evening',
        description:
          'Golden hour across rolling amber sand dunes, live Rajasthani sitar and folk performance under a starlit desert canopy.',
      },
      {
        day: 5,
        title: 'Heritage Breakfast & Departure',
        description:
          'Leisure breakfast in the sandstone courtyard followed by private chauffeured transfer to Jaipur Airport.',
      },
    ],
  },
];

export const TEMPLE_MODELS: TempleModelMeta[] = [
  {
    id: 'nagara',
    name: 'Nagara Shikhara Temple',
    tradition: 'North Indian Nagara Tradition',
    period: 'c. 9th – 13th Century CE',
    linkedDestinations: ['Kashmir', 'Rajasthan'],
    summary:
      'Celebrated for its soaring curvilinear beehive spire (Shikhara) rising directly above the inner sanctum (Garbhagriha), crowned by a fluted stone Amalaka disc and gilded brass Kalasha.',
    architecturalNotes: [
      {
        label: 'Jagati Plinth',
        detail: 'Elevated stepped sandstone platform aligning the temple axis with the rising eastern sun.',
      },
      {
        label: 'Rekha Shikhara',
        detail: 'Ribbed parabolic spire symbolizing Mount Meru, flanked by clustered miniature urushringa turrets.',
      },
      {
        label: 'Amalaka & Kalasha',
        detail: 'Lotus-ribbed stone crown topped with a gleaming sacred water vessel cast in burnished gold.',
      },
      {
        label: 'Pillared Mandapa',
        detail: 'Shaded gathering pavilion welcoming travellers from every land in quiet carved symmetry.',
      },
    ],
  },
  {
    id: 'dravidian',
    name: 'Dravidian Gopuram Temple',
    tradition: 'South Indian Dravidian Tradition',
    period: 'c. 11th – 17th Century CE',
    linkedDestinations: ['Kerala', 'Goa'],
    summary:
      'Anchored by a monumental tapering pyramidal gateway tower (Gopuram) lined with rhythmic tiers of sculpted pavilions, crowned by a vaulted barrel roof and seven gilded finials.',
    architecturalNotes: [
      {
        label: 'Adhishthana Base',
        detail: 'Carved granite-sandstone foundation flanking a stepped sacred portal welcoming pilgrims inward.',
      },
      {
        label: 'Five Sculpted Talas',
        detail: 'Receding rhythmic stories lined with miniature kuta corner shrines and sala barrel roofs.',
      },
      {
        label: 'Sala Barrel Crown',
        detail: 'Graceful arched crest crowned with seven aligned burnished bronze-gold Kalashams.',
      },
      {
        label: 'Courtyard Tank',
        detail: 'Calm mirror-amber reflection basin framing the sanctuary with evening oil lamps.',
      },
    ],
  },
  {
    id: 'stupa',
    name: 'Himalayan Stupa & Monastery',
    tradition: 'Eastern Himalayan Buddhist Tradition',
    period: 'c. 14th – 18th Century CE',
    linkedDestinations: ['Darjeeling', 'Sikkim'],
    summary:
      'Harmonizing mountain serenity and cosmic geometry, the sacred Chorten rises from stepped square terraces through a gilded dome and thirteen enlightenment rings toward a brass parasol.',
    architecturalNotes: [
      {
        label: 'Cardinal Terraces',
        detail: 'Stepped earth-ochre foundations representing grounded stability across four compass directions.',
      },
      {
        label: 'Golden Anda Dome',
        detail: 'Luminous hemispherical vessel symbolizing awakened clarity bathed in high-altitude dawn light.',
      },
      {
        label: 'Harmika & 13 Rings',
        detail: 'Crowned watchtower transitioning into thirteen tapering conical rings of spiritual ascent.',
      },
      {
        label: 'Prayer Wheel Ring',
        detail: 'Perimeter colonnade of spun antique brass cylinders inscribed with timeless compassion mantras.',
      },
    ],
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'silver',
    name: 'Silver Holiday Membership',
    audience: 'Couples & Solo Explorers',
    priceInr: 19999,
    originalPriceInr: 24999,
    discountPercent: 20,
    maxTravellers: 2,
    durationNote: '1 Annual 4D/3N Tour · 365-Day Validity',
    hotelGrade: '3-Star / Deluxe Hotel Accommodations',
    transport: 'Private AC Chauffeured Vehicle',
    featured: false,
    inclusions: [
      '1 Annual 4-Day / 3-Night Tour for up to 2 travellers',
      '3-Star / Deluxe hotel stays with international comfort standards',
      'Daily Breakfast & Gourmet Dinner (MAP plan)',
      'Private AC chauffeured vehicle for transfers & sightseeing',
      'Dedicated Destination Support Executive',
      'No blackout date surcharges on standard departures',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Family Membership',
    audience: 'Most Popular · Families up to 4',
    priceInr: 36999,
    originalPriceInr: 44999,
    discountPercent: 18,
    maxTravellers: 4,
    durationNote: '1 Annual 4D/3N or 5D/4N Tour · 365-Day Validity',
    hotelGrade: '4-Star Premium Resort / Boutique Villa',
    transport: 'Dedicated AC Innova Crysta',
    featured: true,
    inclusions: [
      '1 Annual 4D/3N or 5D/4N Tour for up to 4 travellers',
      '4-Star Premium Resort or Boutique Heritage Villa stays',
      'Lavish daily buffet Breakfast & Dinner (MAP plan)',
      'Dedicated AC Innova Crysta for all transfers & sightseeing',
      '24/7 Priority Travel Concierge & Tour Manager',
      'Complimentary 1-time free rescheduling, welcome drink & fruit basket',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum VIP Royal Membership',
    audience: 'Discerning Groups up to 6',
    priceInr: 59999,
    originalPriceInr: 74999,
    discountPercent: 20,
    maxTravellers: 6,
    durationNote: '1 Annual Luxury Tour · 365-Day Validity',
    hotelGrade: '5-Star Palace & Luxury Resort Stays',
    transport: 'VIP Chauffeur Fleet & Dedicated Host',
    featured: false,
    inclusions: [
      '1 Annual bespoke tour entitlement for up to 6 travellers',
      '5-Star Heritage Palace and luxury resort accommodations',
      'All-inclusive gourmet meals tailored to dietary preferences',
      'Complimentary travel insurance & priority airport handling',
      'VIP itinerary planning for sacred sites & cultural hosts',
      'Zero peak-season surge guarantee across all 6 regions',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sengupta',
    quote:
      'Our 4-day Darjeeling trip was pure bliss! From the Tiger Hill sunrise to the luxurious resort and private Innova driver, everything was flawlessly arranged through our Gold membership.',
    author: 'Amitabh & Sneha Sengupta',
    tierLabel: 'Gold Members',
    city: 'Kolkata',
    destination: 'Darjeeling',
  },
  {
    id: 'verma',
    quote:
      'The Kashmir trip exceeded all our expectations. Staying on the cedarwood houseboat on Dal Lake and taking the Gulmarg gondola with our family was totally hassle-free.',
    author: 'Rajesh & Meera Verma',
    tierLabel: 'Platinum Members',
    city: 'New Delhi',
    destination: 'Kashmir',
  },
  {
    id: 'goa-review',
    quote:
      'Divine Destinies India made our anniversary trip to Goa so special. The beachfront resort was gorgeous, and the sunset Mandovi cruise was unforgettable.',
    author: 'Kavita & Rohan Deshmukh',
    tierLabel: 'Silver Members',
    city: 'Mumbai',
    destination: 'Goa',
  },
];

export const ORIGIN_COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'Netherlands',
  'Australia',
  'Singapore',
  'Japan',
  'South Korea',
  'United Arab Emirates',
  'Switzerland',
  'Sweden',
  'Brazil',
  'India',
  'Other Country',
];
