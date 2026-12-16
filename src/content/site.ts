/**
 * All homepage copy and contact details live here.
 * Text is reproduced exactly as in the Claude Design export.
 * Placeholder values (marked TODO) still need real content.
 */

export const contact = {
  whatsappNumber: "917347039229", // digits only, with country code
  phoneHref: "+917347039229",
  phoneDisplay: "+91 73470 39229",
  email: "hello@thegardenias.com",
  instagram: "@thegardenias.asr",
  instagramUrl: "https://www.instagram.com/thegardenias.asr/",
};

export const whatsappHref = `https://wa.me/${contact.whatsappNumber}`;

/**
 * Site links are written from the site root ("/", "/stays/", "/#about") so they work
 * from every page; withBasePath() adds the deployment prefix when rendering.
 */
export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Stays", href: "/stays/" },
  { label: "About", href: "/about/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const allStaysHref = "/stays/";
/** Each stay's own page. */
export const stayHref = (slug: string) => `/stays/${slug}/`;

/**
 * Photos: put files in /public/images and reference them as "/images/<file>".
 * A slot whose file is missing shows the design's plain striped placeholder.
 */
export const images = {
  hero: { src: "/images/stays/tulip-cottage/dusk.webp", alt: "Tulip Cottage veranda and lawn at dusk" },
  showcase: [
    { src: "/images/showcase-1.webp", alt: "Villa with rose mural, private pool and lawn at dusk", wide: true }, // full width, 21:9 landscape
    { src: "/images/showcase-2.webp", alt: "Garden lawn with picnic table and seating" }, // 4:3
    { src: "/images/showcase-3.webp", alt: "Bedroom with garden view" }, // 4:3
  ],
};

/**
 * "Made for" section videos: put files in /public/videos (MP4, portrait 9:16 reels,
 * short loops, ideally under ~5 MB each). Missing files show the placeholder.
 */
export const occasionVideos = [
  { src: "/videos/occasion-haldi.mp4", label: "Haldi celebration" },
  { src: "/videos/occasion-1.mp4", label: "The Gardenias, video 1" },
  { src: "/videos/occasion-2.mp4", label: "The Gardenias, video 2" },
  { src: "/videos/occasion-3.mp4", label: "The Gardenias, video 3" },
  { src: "/videos/occasion-4.mp4", label: "The Gardenias, video 4" },
  { src: "/videos/occasion-5.mp4", label: "The Gardenias, video 5" },
  { src: "/videos/occasion-6.mp4", label: "Private pool villa in Amritsar" },
  { src: "/videos/occasion-7.mp4", label: "Hosting functions at The Magnolias" },
  { src: "/videos/occasion-8.mp4", label: "Morning yoga at The Gardenias" },
  { src: "/videos/occasion-9.mp4", label: "Evenings at the villa" },
  { src: "/videos/occasion-10.mp4", label: "Poolside birthday celebration" },
  { src: "/videos/occasion-11.mp4", label: "Birthday at the villa" },
  { src: "/videos/occasion-12.mp4", label: "A private escape" },
];

/** Guest Stories: testimonial reels (9:16, with sound; visitors unmute with the speaker button). */
export const testimonialVideos = [
  { src: "/videos/testimonial-1.mp4", label: "Guest story 1" },
  { src: "/videos/testimonial-2.mp4", label: "Guest story 2: Magnolia Farms" },
  { src: "/videos/testimonial-3.mp4", label: "Guest story 3: Magnolia Farms" },
  { src: "/videos/testimonial-4.mp4", label: "Guest story 4" },
  { src: "/videos/testimonial-5.mp4", label: "Guest story 5" },
  { src: "/videos/testimonial-6.mp4", label: "Guest story 6: Magnolia" },
];

export type ImageSlot = { src: string; alt: string };

export type Stay = {
  /** Used in the All stays page URL hash, e.g. /stays/#lavender-house */
  slug: string;
  name: string;
  /** Homepage slider line under the name. */
  location: string;
  description: string;
  /** One-line lead on the stay's own page. */
  tagline: string;
  /** This stay's listings, shown as logos at the end of its page. 'platform' matches a bookingPlatforms name. */
  listings?: { platform: string; url: string }[];
  /** "What's included" on the stay's own page; defaultAmenities when left out. */
  highlights?: string[];
  /** Photo shown beside each amenity in "What's included"; amenities left out cycle through the stay's photos. */
  amenityPhotos?: Record<string, string>;
  /** "Good to know" on the stay's own page; stayPolicies when left out. */
  policies?: { q: string; a: string }[];
  /** Homepage slider photo (4:3). */
  image: ImageSlot;
  /* --- All stays page --- */
  type: "Villa" | "Farmstay" | "Cottage" | "Apartment";
  area: string;
  sleeps: number;
  bedrooms: number;
  baths: number;
  /** Price per night in rupees; with several rates, the lowest of them ("From ₹…"). */
  price: number;
  /** Rates per night when the stay can be booked in parts (e.g. the whole villa or a single room). */
  rates?: { label: string; price: number }[];
  /** Map pin position (approximate). */
  lat: number;
  lng: number;
  /** Card photos (4:3, up to 3). Missing files show the striped placeholder. */
  photos: string[];
};

// TODO: real locations, descriptions and 4:3 photos for every stay except Lavender House.
// Lavender, Magnolia and Rosewood details come from their MakeMyTrip and Booking.com listings.
// TODO: map positions, and Tulip/Lilly areas and sleeps/bedrooms/baths, are SAMPLE values from the
// All stays design brief; replace with real details before launch.
// Descriptions, areas and bedroom counts come from the client's property cards.
export const stays: Stay[] = [
  {
    name: "Lavender House",
    slug: "lavender-house",
    amenityPhotos: {
      "Private villa": "/images/stays/lavender-house/entrance.webp",
      "Private pool": "/images/stays/lavender-house/pool.webp",
      "Three bedrooms": "/images/stays/lavender-house/bedroom-canopy.webp",
      "Full kitchen": "/images/stays/lavender-house/kitchen.webp",
      "Luxury interiors": "/images/stays/lavender-house/bedroom-green.webp",
      "Lavish living area": "/images/stays/lavender-house/living.webp",
      "Calm surroundings": "/images/stays/lavender-house/terrace.webp",
      "Prime location": "/images/around/golden-temple.webp",
      "Caretaker on site": "/images/stays/lavender-house/bath-marble.webp",
    },
    listings: [
      { platform: "Goibibo", url: "https://www.goibibo.com/hotels/the-lavender-house-by-gardenias-hotel-in-amritsar-202602111324107477/" },
      { platform: "MakeMyTrip", url: "https://www.makemytrip.com/hotels/the_lavender_house_by_gardenias-details-amritsar.html" },
      { platform: "Airbnb", url: "https://www.airbnb.co.in/rooms/1616530924215958625" },
    ],
    tagline: "Amritsar’s quietest weekend address: your own pool, your own rooms, your own pace.",
    highlights: [
      "Private villa",
      "Private pool",
      "Three bedrooms",
      "Full kitchen",
      "Luxury interiors",
      "Lavish living area",
      "Calm surroundings",
      "Prime location",
      "Caretaker on site",
    ],
    policies: [
      { q: "Check-in & check-out", a: "Check-in from 2 pm, check-out by 11 am." },
      {
        q: "House rules",
        a: "The primary guest must be at least 18. Couples and groups are welcome, and local IDs are accepted. Pets are not allowed.",
      },
      { q: "ID at check-in", a: "Passport, Aadhaar or driving licence." },
      { q: "Cancellation", a: "Free cancellation until 24 hours before check-in." },
    ],
    type: "Villa",
    area: "Nangli",
    sleeps: 10,
    bedrooms: 3,
    baths: 3,
    // From the owners' rate card (Dec 2026).
    price: 6500,
    rates: [
      { label: "3BHK villa with pool", price: 18700 },
      { label: "Studio / 1BHK", price: 6500 },
    ],
    lat: 31.6705,
    lng: 74.829,
    photos: ["/images/stays/lavender-house-entrance.jpg", "/images/stays/lavender-house/pool.webp", "/images/stays/lavender-house/bedroom-canopy.webp"],
    location: "Near Vrindavan Garden, Nangli · Amritsar",
    description:
      "A single-residence boutique villa, designed for those who know the value of stillness. Set on the quiet outskirts of Amritsar, it opens onto a private pool, manicured lawns and lounge seating: made for poolside brunches, sundowners and celebrations under the stars, or simply a long weekend with family.",
    image: {
      src: "/images/lavender-house.png",
      alt: "Lavender House private terrace with garden seating",
    },
  },
  {
    name: "Magnolia Farmstay",
    slug: "magnolia-farmstay",
    amenityPhotos: {
      "Huge lush lawn": "/images/stays/magnolia-farmstay/lawn.webp",
      "Indoor swimming pool": "/images/stays/magnolia-farmstay/pool.webp",
      "Relaxing jacuzzi": "/images/stays/magnolia-farmstay/jacuzzi.webp",
      "Elegant living room": "/images/stays/magnolia-farmstay/living.webp",
      "Fully equipped kitchen": "/images/stays/magnolia-farmstay/breakfast.webp",
      "Two deluxe bedrooms": "/images/stays/magnolia-farmstay/bedroom-stone.webp",
      "Private balconies": "/images/stays/magnolia-farmstay/bedroom-grey.webp",
      "Vegetarian breakfast": "/images/stays/magnolia-farmstay/breakfast.webp",
      "Free Wi-Fi": "/images/stays/magnolia-farmstay/bedroom-red.webp",
      "Free parking": "/images/stays/magnolia-farmstay/walkway.webp",
      "Pet friendly": "/images/stays/magnolia-farmstay/arch.webp",
    },
    // Details checked against its Booking.com and Agoda listings (Dec 2026).
    listings: [
      { platform: "Booking.com", url: "https://www.booking.com/hotel/in/the-gardenias-x-magnolia-farmstay.en-gb.html" },
      { platform: "Agoda", url: "https://www.agoda.com/en-in/the-gardenias-x-magnolia-farmstay/hotel/amritsar-in.html" },
    ],
    tagline: "Luxury and tranquillity, together in perfect harmony.",
    highlights: [
      "Huge lush lawn",
      "Indoor swimming pool",
      "Relaxing jacuzzi",
      "Elegant living room",
      "Fully equipped kitchen",
      "Two deluxe bedrooms",
      "Private balconies",
      "Vegetarian breakfast",
      "Free Wi-Fi",
      "Free parking",
      "Pet friendly",
    ],
    policies: [
      { q: "Check-in & check-out", a: "Check-in between 2 pm and 4 pm, check-out between 11 am and 1 pm." },
      {
        q: "Ways to stay",
        a: "Take the whole farmstay, or book one of its three spaces: Willow Villa (2BHK), or the Alpine and Orchard double rooms. Each has air conditioning, a private bathroom, a flat-screen TV and a balcony or terrace over the garden.",
      },
      {
        q: "House rules",
        a: "A smoke-free property. Pets are welcome, and charges may apply. Children of all ages are welcome; guests 18 and over are charged as adults. Cots and extra beds are not available.",
      },
      { q: "Breakfast", a: "A vegetarian breakfast is served daily, and can be packed to go." },
      { q: "Cancellation", a: "Terms depend on the room and dates. We’ll confirm them for your dates when you book." },
    ],
    type: "Farmstay",
    area: "Fatehgarh Churian Road",
    sleeps: 6,
    bedrooms: 2,
    baths: 2,
    // From the owners' rate card (Dec 2026).
    price: 2800,
    rates: [
      { label: "Willow Villa (2BHK)", price: 13000 },
      { label: "Alpine Room", price: 3000 },
      { label: "Orchard Room", price: 2800 },
    ],
    lat: 31.693,
    lng: 74.815,
    photos: ["/images/magnolia-farmstay.jpg", "/images/stays/magnolia-farmstay-2.jpg", "/images/stays/magnolia-farmstay-3.jpg"],
    location: "18, Fatehgarh Churian Road · Amritsar",
    description:
      "A countryside farmstay nine kilometres from Amritsar airport: a huge lush lawn, an indoor swimming pool and hot tub, an elegant living room with a full kitchen, and rooms with private balconies or a terrace over the garden. Stay in Willow Villa, the Alpine Room or the Orchard Room, or take the whole place.",
    image: { src: "/images/magnolia-farmstay.jpg", alt: "Magnolia Farmstay at dusk, with garden seating on the lawn" },
  },
  {
    name: "Rosewood Villa",
    slug: "rosewood-villa",
    amenityPhotos: {
      "Four beautiful bedrooms": "/images/stays/rosewood-villa/bedroom-tan.webp",
      "Tastefully styled living room": "/images/stays/rosewood-villa/lounge.webp",
      "Modern, fully equipped kitchen": "/images/stays/rosewood-villa/kitchen.webp",
      "Private garden": "/images/stays/rosewood-villa/garden-mural.webp",
      "Swimming pool": "/images/stays/rosewood-villa/pool-mural.webp",
      "In-house music system": "/images/stays/rosewood-villa/living.webp",
      "Snooker table": "/images/stays/rosewood-villa/snooker.webp",
      "Indoor play area for children": "/images/stays/rosewood-villa/play-room.webp",
      "Room service & daily housekeeping": "/images/stays/rosewood-villa/bedroom-grey.webp",
      "Laundry": "/images/stays/rosewood-villa/bath-2.webp",
      "Free private parking": "/images/stays/rosewood-villa/courtyard.webp",
      "Whole-villa privacy": "/images/stays/rosewood-villa/facade.webp",
    },
    listings: [
      { platform: "Booking.com", url: "https://www.booking.com/Share-T1oVAI" },
      { platform: "MakeMyTrip", url: "https://www.makemytrip.com/hotels/rosewood_by_the_gardenias-details-amritsar.html" },
      { platform: "Mindtrip", url: "https://mindtrip.ai/hotel/amritsar-punjab/gardenias-x-rosewood-villa/ho-7ANn6h92?adults=1" },
    ],
    tagline: "A premium escape, where indulgence meets recreation.",
    highlights: [
      "Four beautiful bedrooms",
      "Tastefully styled living room",
      "Modern, fully equipped kitchen",
      "Private garden",
      "Swimming pool",
      "In-house music system",
      "Snooker table",
      "Indoor play area for children",
      "Room service & daily housekeeping",
      "Laundry",
      "Free private parking",
      "Whole-villa privacy",
    ],
    policies: [
      { q: "Check-in & check-out", a: "Check-in between 2 pm and 5 pm, check-out between 11 am and 1 pm." },
      {
        q: "Deposit & payment",
        a: "A refundable damage deposit of ₹5,000 is collected in cash on arrival and returned in full at check-out after a quick inspection. Payment at the villa is cash only.",
      },
      {
        q: "House rules",
        a: "No smoking. Pets are welcome, and charges may apply. Children of all ages are welcome; guests 18 and over are charged as adults. Cots and extra beds are not available.",
      },
      { q: "Cancellation", a: "Terms depend on your dates. We’ll confirm them when you book." },
    ],
    type: "Villa",
    area: "Palm Grove",
    sleeps: 9,
    bedrooms: 4,
    baths: 4,
    // From the owners' rate card (Dec 2026).
    price: 15000,
    rates: [
      { label: "4BHK villa with pool", price: 15000 },
    ],
    lat: 31.656,
    lng: 74.864,
    photos: ["/images/rosewood-villa.jpg", "/images/stays/rosewood-villa-2.jpg", "/images/stays/rosewood-villa-3.jpg"],
    location: "Paradise Green Avenue, Palm Grove · Amritsar",
    description:
      "Four beautiful bedrooms, a tastefully styled living room, a private garden and pool, in-house music and a snooker table. From leisurely mornings to vibrant evenings by the pool, every stay feels like a premium escape.",
    image: { src: "/images/rosewood-villa.jpg", alt: "Rosewood Villa with its rose mural, pool and garden seating" },
  },
  {
    name: "Tulip Cottage",
    slug: "tulip-cottage",
    amenityPhotos: {
      "Landscaped garden": "/images/stays/tulip-cottage/lawn.webp",
      "Outdoor bar counter": "/images/stays/tulip-cottage/bar.webp",
      "BBQ & fire pit": "/images/stays/tulip-cottage/firepit.webp",
      "Two bedrooms, attached baths": "/images/stays/tulip-cottage/bedroom.webp",
      "Kitchenette": "/images/stays/tulip-cottage/kitchen.webp",
      "Air conditioning": "/images/stays/tulip-cottage/bedroom-2.webp",
      "Wi-Fi & workspace": "/images/stays/tulip-cottage/patio.webp",
      "Free parking": "/images/stays/tulip-cottage/dusk.webp",
      "Caretaker on site": "/images/stays/tulip-cottage/entrance.webp",
      "Power backup": "/images/stays/tulip-cottage/patio-2.webp",
    },
    // Listed as "Tulip Grove" on Airbnb and MakeMyTrip (Dec 2026).
    listings: [
      { platform: "Airbnb", url: "https://www.airbnb.co.in/rooms/1537707325920013768" },
      { platform: "MakeMyTrip", url: "https://www.makemytrip.com/hotels/tulip_grove_by_magnolia_s-details-amritsar.html" },
    ],
    tagline: "A garden farmhouse five minutes from the airport, with a fire pit for the evenings.",
    highlights: [
      "Landscaped garden",
      "Outdoor bar counter",
      "BBQ & fire pit",
      "Two bedrooms, attached baths",
      "Kitchenette",
      "Air conditioning",
      "Wi-Fi & workspace",
      "Free parking",
      "Caretaker on site",
      "Power backup",
    ],
    policies: [
      { q: "Check-in & check-out", a: "Check-in from 2 pm, check-out by 11 am. Self check-in is available." },
      {
        q: "House rules",
        a: "The primary guest must be at least 18. Couples and groups are welcome, and local IDs are accepted. Planning to bring a pet? Ask us first.",
      },
      { q: "ID at check-in", a: "Passport, Aadhaar or driving licence." },
      { q: "Cancellation", a: "Free cancellation until 24 hours before check-in." },
    ],
    type: "Cottage",
    area: "Heir",
    sleeps: 6,
    bedrooms: 2,
    baths: 2,
    // From the owners' rate card (Dec 2026).
    price: 13000,
    lat: 31.697,
    lng: 74.812,
    photos: ["/images/stays/tulip-cottage/dusk.webp", "/images/stays/tulip-cottage/lawn.webp", "/images/stays/tulip-cottage/firepit.webp"],
    location: "Heir, near the airport · Amritsar",
    description:
      "A whitewashed farmhouse with a pillared veranda, set in a landscaped garden five minutes from Amritsar airport. Two bedrooms with their own bathrooms, an outdoor bar counter, a BBQ and a fire pit for the evenings.",
    image: { src: "/images/tulip-cottage.jpg", alt: "Tulip Cottage veranda and lawn, with breakfast laid out on the garden seating" },
  },
  {
    name: "Lilly Apartment",
    slug: "lilly-apartment",
    amenityPhotos: {
      "Whole-apartment privacy": "/images/stays/lilly-apartment/living-wide.webp",
      "Three bedrooms": "/images/stays/lilly-apartment/bedroom-3.webp",
      "King beds in every room": "/images/stays/lilly-apartment/bedroom.webp",
      "Attached bathrooms": "/images/stays/lilly-apartment/bathroom-2.webp",
      "Living room & TV": "/images/stays/lilly-apartment/living-lily.webp",
      "Kitchen & dining table": "/images/stays/lilly-apartment/dining.webp",
      "Air conditioning": "/images/stays/lilly-apartment/bedroom-rose.webp",
      "Wi-Fi & workspace": "/images/stays/lilly-apartment/lounge.webp",
      "Gated entry & free parking": "/images/stays/lilly-apartment/entrance.webp",
    },
    // From its Airbnb and Booking.com listings (Dec 2026). Agoda's page could not be read.
    listings: [
      { platform: "Airbnb", url: "https://www.airbnb.co.in/rooms/1753526590266536082" },
      { platform: "Booking.com", url: "https://www.booking.com/hotel/in/the-gardenias-x-lilly-apartment.en-gb.html" },
      { platform: "Agoda", url: "https://www.agoda.com/en-in/the-gardenias-x-lilly-apartment/hotel/amritsar-in.html" },
    ],
    highlights: [
      "Whole-apartment privacy",
      "Three bedrooms",
      "King beds in every room",
      "Attached bathrooms",
      "Living room & TV",
      "Kitchen & dining table",
      "Air conditioning",
      "Wi-Fi & workspace",
      "Gated entry & free parking",
    ],
    policies: [
      { q: "Check-in & check-out", a: "Check-in from 2 pm to 4 pm, check-out by 11 am. Let us know your arrival time in advance; self check-in with a keypad is available." },
      { q: "House rules", a: "No smoking and no parties or events. Children of all ages are welcome; cots and extra beds are not available." },
      { q: "Pets", a: "Pets are welcome. A small charge may apply, so tell us when you book." },
      { q: "Cancellation", a: "Tell us as early as you can. We’ll confirm the cancellation terms for your dates when you book." },
    ],
    tagline: "The comfort you’ve been dreaming of, in the heart of Dream City.",
    type: "Apartment",
    area: "Dream City",
    // Airbnb lists 6 guests, 3 bedrooms and 4 bathrooms; Booking.com shows 1 bedroom and 2 bathrooms. The photos show three bedrooms.
    sleeps: 6,
    bedrooms: 3,
    baths: 4,
    // From the owners' rate card (Dec 2026).
    price: 5000,
    lat: 31.66,
    lng: 74.893,
    photos: ["/images/stays/lilly-apartment/living-wide.webp", "/images/stays/lilly-apartment/bedroom-rose.webp", "/images/stays/lilly-apartment/bathroom-2.webp"],
    location: "396-C Dream City, 2nd floor · Amritsar",
    description:
      "The comfort you've been dreaming of, in the heart of Dream City. A three-bedroom apartment on the second floor of a gated community, with a living room under a gold chandelier, a dining table for six, a full kitchen and a balcony over the garden: made for families and groups who want their stay to feel unhurried.",
    image: { src: "/images/lilly-apartment.jpg", alt: "Lilly Apartment living room with a gold chandelier" },
  },
];

/**
 * "Why stay with us" cards. Photos go in /public/images as why-1..4 (webp, png or jpg);
 * until they exist the slots show the striped placeholder.
 * Order sets the layout: 1 tall card (left), 2 wide card (top right),
 * 3 and 4 small cards (bottom right).
 */
// TODO: photos for each card from the client
export const whyItems: { title: string; text: string; image: ImageSlot }[] = [
  {
    title: "Whole homes",
    text: "The entire villa is yours. No shared halls, no strangers.",
    image: { src: "/images/why-1.jpg", alt: "Breakfast table on the lawn in front of a private villa" },
  },
  {
    title: "Private gardens",
    text: "Every home opens onto its own green, quiet space.",
    image: { src: "/images/why-2.png", alt: "Garden lawn with seating at dusk" },
  },
  {
    title: "10 min to the Temple",
    text: "Close to the Golden Temple, far from the noise.",
    image: { src: "/images/why-3.png", alt: "The Golden Temple, Amritsar" },
  },
  {
    title: "Home-cooked breakfast",
    text: "Punjabi breakfasts made fresh by our caretakers each morning.",
    image: { src: "/images/stays/tulip-cottage/breakfast.webp", alt: "Breakfast laid out on the lawn at Tulip Cottage" },
  },
];

/**
 * Booking platforms where guests can find us. Logos go in /public/logos
 * (SVG or PNG, any size: shown 32px tall); until a file exists the name
 * shows as text. Add url when known; without one the tile is not a link.
 */
export const bookingPlatforms: { name: string; logo: string; url?: string }[] = [
  { name: "Booking.com", logo: "/logos/booking.svg", url: "https://www.booking.com/Share-L2XJoW" },
  { name: "Goibibo", logo: "/logos/goibibo.svg", url: "https://www.goibibo.com/hotels/the-lavender-house-by-gardenias-hotel-in-amritsar-202602111324107477/" },
  { name: "MakeMyTrip", logo: "/logos/makemytrip.svg", url: "https://www.makemytrip.com/hotels/rosewood_by_the_gardenias-details-amritsar.html" },
  { name: "Airbnb", logo: "/logos/airbnb.svg", url: "https://www.airbnb.co.in/rooms/1537707325920013768" },
  { name: "Agoda", logo: "/logos/agoda.svg", url: "https://www.agoda.com/the-gardenias-x-magnolia-farmstay/hotel/amritsar-in.html?cid=1844104&ds=XJsxZ7OucJqNIpW4" },
  { name: "Mindtrip", logo: "/logos/mindtrip.svg", url: "https://mindtrip.ai/hotel/amritsar-punjab/gardenias-x-rosewood-villa/ho-7ANn6h92?adults=1" },
];

/** Guest reviews (Google, Airbnb), shortened to a similar length so the rotating quotes keep an even height. Negative remarks removed at the client’s request. */
export const reviews = [
  {
    quote:
      "We had booked it for two days and it was a lovely experience. The pool was clean and they changed the water for both days. My baby had an amazing time.",
    name: "Sakriti K.",
    place: "Lavender House",
  },
  {
    quote:
      "Had a wonderful stay at this farm in Amritsar: peaceful, well-maintained and perfect for a relaxing getaway. Special thanks to Pintu, the caretaker, who was always ready to help. Truly a home away from home.",
    name: "Rahul",
    place: "The Gardenias",
  },
  {
    quote:
      "We had a wonderful experience at Rosewood Villa, a beautifully maintained luxury villa with a perfect blend of comfort and elegance. Ideal for a peaceful stay, with excellent hospitality and a homely atmosphere.",
    name: "Arsh Deep",
    place: "Rosewood Villa",
  },
  {
    quote:
      "Magnolia Farm was an amazing experience. The peaceful surroundings and the fun of the pool and games made it a perfect getaway. The BBQ and bonfire brought our group closer together.",
    name: "Babu Haseena",
    place: "Magnolia Farmstay",
  },
  {
    quote:
      "The Magnolia Farm is ideal if you want a quiet and beautiful place to stay. The amenities are well-maintained, and the entire experience was truly unforgettable for all of us.",
    name: "Shruti",
    place: "Magnolia Farmstay",
  },
];

/** Golden Temple position, shown as a landmark on the All stays map. */
export const goldenTemple = { lat: 31.62, lng: 74.8765 };

export const footer = {
  tagline: "Boutique villas and short stays in Amritsar, Punjab.",
  address: ["Amritsar, Punjab"],
  copyright: "© 2026 The Gardenias, Amritsar",
};
