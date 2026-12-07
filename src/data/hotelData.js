export const WHATSAPP_NUMBER = '919272304451';
export const PHONE_DISPLAY = '+91 9272304451';
export const PHONE_HREF = 'tel:+919272304451';
export const EMAIL_ADDRESS = 'hotelsaimahima@gmail.com';
export const HOTEL_ADDRESS =
  'Hotel Sai Mahima, Near 2 No Gate, Sun N Sand Road, Shiv Nagar, Shirdi, 423109, Maharashtra';

export const QUICK_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Hotel Sai Mahima, I have a quick enquiry.'
)}`;

export const NAV_LINKS = [
  { label: 'Amenities', href: '#amenities' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_LINKS = [
  { label: 'Home', href: '#top' },
  ...NAV_LINKS,
];

// Exact Hero Slideshow sequence from Section 7 with responsive focal framing
export const HERO_SLIDES = [
  {
    src: '/images/front6.jpg',
    alt: 'Hotel Sai Mahima Shirdi exterior facade',
    positionClass: 'object-[50%_48%] md:object-[50%_58%]',
  },
  {
    src: '/images/Reception2.jpg',
    alt: 'Warm welcome reception and lounge at Hotel Sai Mahima',
    positionClass: 'object-[50%_46%] md:object-center',
  },
  {
    src: '/images/room3g.jpg',
    alt: 'Deluxe Double Bed suite at Hotel Sai Mahima',
    positionClass: 'object-[42%_52%] md:object-center',
  },
  {
    src: '/images/room1e.jpg',
    alt: 'Deluxe Triple Bed with Balcony bedroom view',
    positionClass: 'object-[42%_52%] md:object-center',
  },
  {
    src: '/images/room2b.jpg',
    alt: 'Illuminated mirror and luxury room interior',
    positionClass: 'object-[54%_50%] md:object-center',
  },
];

// Exact 8 Photo Cards from Section 2 Part A & Section 7
export const AMENITY_CARDS = [
  {
    title: '24/7 Front Desk',
    description: 'Round-the-clock assistance & warm welcome',
    image: '/images/Reception7.jpg',
  },
  {
    title: 'Free Covered Parking',
    description: 'Secure, private on-site guest parking',
    image: '/images/parking.jpg',
  },
  {
    title: 'Elevator / Lift',
    description: 'Easy, wheelchair-accessible access to all floors',
    image: '/images/lift.jpg',
  },
  {
    title: 'Daily Housekeeping',
    description: 'Spotless, freshly maintained rooms every day',
    image: '/images/room2j.jpg',
  },
  {
    title: 'In-Room Tea & Coffee',
    description: 'Electric kettle with complimentary tea, coffee & mugs',
    image: '/images/kettle.jpg',
  },
  {
    title: 'Mini Fridge & Lounge Corner',
    description: 'In-room mini refrigerator & spacious wardrobe',
    image: '/images/miniFridge.jpg',
  },
  {
    title: 'Flat-Screen Smart TV',
    description: 'Modern Smart TV with streaming support in every room',
    image: '/images/tv.jpg',
  },
  {
    title: '24/7 CCTV Surveillance',
    description: 'Round-the-clock monitored security across the property',
    image: '/images/Reception6.jpg',
  },
];

// Expandable Essential Utility Pills from Section 2 Part B
export const ESSENTIAL_UTILITIES = [
  { label: 'Air Conditioning', icon: 'wind' },
  { label: 'High-Speed Free WiFi', icon: 'wifi' },
  { label: '24/7 CCTV & Key Card Security', icon: 'shield' },
  { label: '24/7 Power Backup', icon: 'zap' },
];

// Rooms Overview & Detailed Room Sections (Exact image sequences from Section 7)
export const ROOMS = [
  {
    id: 'room-triple-balcony',
    name: 'Deluxe Triple Bed with Balcony',
    description:
      'Spacious luxury room thoughtfully designed with warm modern furnishings, ambient cove lighting, and a private balcony—ideal for families seeking comfort and city views.',
    size: 'Room Size: 334 sq.ft (31 m²)',
    coverImage: '/images/room1c.jpg',
    overviewTags: ['Balcony', 'AC', 'WiFi', 'Smart TV', 'City View'],
    slides: [
      {
        image: '/images/room1b.jpg',
        feature: 'Private Balcony Access & Lounge',
      },
      {
        image: '/images/room1c.jpg',
        feature: 'Mini Refrigerator & Wardrobe',
      },
      {
        image: '/images/room1e.jpg',
        feature: 'Extra-Large King Bed',
      },
      {
        image: '/images/room1a.jpg',
        feature: 'Modern Smart TV, Illuminated Mirror & AC',
      },
      {
        image: '/images/washroom.jpg',
        feature: 'Spotless Luxury Washroom',
      },
      {
        image: '/images/room1.jpg',
        feature: 'Pull-Out Sofa Bed for 3rd Guest',
      },
    ],
    features: [
      'Private Balcony',
      '1 Extra-Large King Bed',
      '1 Sofa Bed',
      'City View',
      'AC',
      'Smart TV',
      'Free High-Speed WiFi',
      'Electric Kettle',
      'Mini Refrigerator',
      'Seating Area',
      'Wardrobe & Full-Size Mirror',
      'Private Bathroom',
    ],
  },
  {
    id: 'room-triple',
    name: 'Deluxe Triple Bed',
    description:
      'Generously proportioned family room featuring refined modern interiors, plush bedding, and a dedicated seating corner for a relaxed, peaceful stay in Shirdi.',
    size: 'Room Size: 280 sq.ft (26 m²)',
    coverImage: '/images/room2f.jpg',
    overviewTags: ['City View', 'Spacious Family Room', 'AC', 'WiFi', 'Smart TV'],
    slides: [
      {
        image: '/images/room2c.jpg',
        feature: 'Spacious Family Room & Sofa Bed',
      },
      {
        image: '/images/room2g.jpg',
        feature: 'Extra-Large King Bed & Lounge',
      },
      {
        image: '/images/washroom1.jpg',
        feature: 'Spotless Luxury Washroom',
      },
      {
        image: '/images/room2h.jpg',
        feature: 'Modern Smart TV, AC & Seating',
      },
      {
        image: '/images/room2a.jpg',
        feature: 'Illuminated Full-Size Mirror & Intercom',
      },
      {
        image: '/images/room2.jpg',
        feature: 'Wardrobe, Electric Kettle & Mini Fridge',
      },
    ],
    features: [
      '1 Extra-Large King Bed',
      '1 Sofa Bed',
      'City View',
      'AC',
      'Smart TV',
      'Free High-Speed WiFi',
      'Electric Kettle',
      'Mini Refrigerator',
      'Seating Area',
      'Wardrobe & Full-Size Mirror',
      'Private Bathroom',
    ],
  },
  {
    id: 'room-double',
    name: 'Deluxe Double Bed',
    description:
      'Elegantly appointed double room with contemporary decor, soft ambient lighting, and a cozy seating area—perfect for couples or solo travelers.',
    size: 'Room Size: 192 sq.ft (18 m²)',
    coverImage: '/images/room3m.jpg',
    overviewTags: ['AC', 'Smart TV', 'WiFi', 'Seating Area'],
    slides: [
      {
        image: '/images/room3g.jpg',
        feature: 'Extra-Large King Bed & Seating Area',
      },
      {
        image: '/images/room3i.jpg',
        feature: 'Modern Smart TV & Illuminated Arch Mirror',
      },
      {
        image: '/images/room3a.jpg',
        feature: 'Plush King Bed & Dual Wardrobes',
      },
      {
        image: '/images/room3b.jpg',
        feature: 'Tea & Coffee Bar with AC',
      },
      {
        image: '/images/washroom2.jpg',
        feature: 'Spotless Luxury Washroom',
      },
      {
        image: '/images/room3.jpg',
        feature: 'Mini Fridge, Kettle & Key-Card Security',
      },
    ],
    features: [
      '1 Extra-Large King Bed',
      'City View',
      'AC',
      'Smart TV',
      'Free High-Speed WiFi',
      'Electric Kettle',
      'Mini Refrigerator',
      'Seating Area',
      'Wardrobe & Full-Size Mirror',
      'Private Bathroom',
    ],
  },
];

// Exact 10 Reviews from Section 5
export const GUEST_REVIEWS = [
  {
    name: 'Sankalp Naidu',
    tag: 'Family',
    quote:
      'The entire property, including the rooms, is exceptionally clean and well-maintained. The hospitality and service were outstanding... It is a very kids-friendly hotel, and within easy walking distance from the temple.',
  },
  {
    name: 'Anish Mody (Mumbai)',
    tag: 'Family',
    quote:
      'The rooms are very neat, clean, and well-maintained. The staff is extremely polite and helpful. Very close to the holy Sai Baba Temple with parking available.',
  },
  {
    name: 'Rajiv Kumar',
    tag: null,
    quote:
      'Conveniently located just a 5-minute walk from the temple. The rooms were well-maintained, clean, and comfortable throughout our stay. The cab services arranged by the hotel were also very economical.',
  },
  {
    name: 'Rohit Tukrul',
    tag: 'Holiday',
    quote:
      "A luxury place to stay. Had a great experience—the rooms were very clean and top-notch service. Must book a stay when visiting Shirdi; it's just 200m away from Samadhi Mandir.",
  },
  {
    name: 'Partha Biswas',
    tag: null,
    quote:
      'Staff was very cooperative and adjusted our early check-in very professionally. They also arranged our travel at a very reasonable rate. Really very satisfying experience.',
  },
  {
    name: 'Vivek Kattekola',
    tag: null,
    quote:
      'The room we were in was a triple bedroom and it was very spacious, clean, and fresh. The staff was very friendly and cooperative. Great experience, will visit again!',
  },
  {
    name: 'Hemanth Kumar',
    tag: null,
    quote:
      'Very neat, clean rooms with modern fixtures. Service is prompt and walkable distance from the temple. Will visit again.',
  },
  {
    name: 'Anu PR',
    tag: 'Friends',
    quote:
      'Clean rooms, great service, friendly staff, excellent breakfast. The best thing is walkable distance to Sai temple.',
  },
  {
    name: 'Rohan Singh',
    tag: 'Repeat Guest',
    quote:
      'Amazing service, stayed here for the 2nd time with my family. Clean and spacious room with very good price.',
  },
  {
    name: 'Saish',
    tag: 'Holiday',
    quote:
      'Hotel Sai Mahima is clean, comfortable, and very close to Sai Baba Temple, making darshan very convenient. A great choice for a peaceful stay in Shirdi.',
  },
];

// Nearby Landmarks from Section 6
export const NEARBY_LANDMARKS = [
  {
    name: 'Shri Saibaba Samadhi Mandir',
    distance: '200 m (2 min walk)',
  },
  {
    name: 'Sai Teerth Theme Park',
    distance: '600 m',
  },
  {
    name: 'Shirdi Bus Stand',
    distance: '5 min (760 m)',
  },
  {
    name: 'Sainagar Railway Station',
    distance: '10 min (2.9 km)',
  },
  {
    name: 'Shirdi Airport',
    distance: '15 min (14 km)',
  },
];
