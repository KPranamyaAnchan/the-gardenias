/**
 * Copy and photos for the About, Contact, Gallery and stay pages.
 * Layouts follow the Claude Design references (About, Contact, Gallery, Lavender House).
 * Photo slots whose file is missing show the striped placeholder.
 *
 * TODO (client): the story, beliefs, "a day with us", local sourcing, FAQ answers,
 * amenities and house policies below are the design's sample copy, adjusted to five
 * homes. Confirm or correct them before launch.
 */
import type { ImageSlot } from "./site";
import { stayGalleries } from "./stayPhotos";

/* ---------------- About ---------------- */

export const about = {
  hero: { src: "/images/hero.webp", alt: "The Gardenias villa and lawn at dusk" },
  story: {
    title: "It began with one garden",
    paragraphs: [
      "The Gardenias started as a single family home on the edge of Amritsar, opened to guests who wanted the city without its rush. One house became five, each kept in the same way: whole, private and quietly looked after.",
      "Every home is named for a flower. Every one is close enough to the Golden Temple for an early visit, and far enough to sleep through the night.",
    ],
    images: [
      { src: "/images/showcase-2.webp", alt: "Garden lawn with picnic table and seating" },
      { src: "/images/why-1.jpg", alt: "Breakfast table on the lawn in front of a private villa" },
    ] as ImageSlot[],
  },
  pillars: [
    {
      title: "Stillness",
      text: "Homes set back from the road, where the loudest thing is the birds.",
      image: { src: "/images/why-2.png", alt: "Garden lawn with seating at dusk" },
    },
    {
      title: "Care",
      text: "Caretakers on site, breakfasts made each morning, a host a message away.",
      image: { src: "/images/stays/tulip-cottage/breakfast.webp", alt: "Breakfast laid out on the lawn at Tulip Cottage" },
    },
    {
      title: "Place",
      text: "Rooted in Amritsar: its food, its faith and its warmth.",
      image: { src: "/images/why-3.png", alt: "The Golden Temple, Amritsar" },
    },
  ],
  day: [
    {
      time: "5:00 am",
      title: "Dawn at the Temple",
      text: "We arrange an early drive so you can see the Golden Temple before the crowds, at its most peaceful.",
      image: { src: "/images/why-3.png", alt: "The Golden Temple, Amritsar" },
    },
    {
      time: "8:30 am",
      title: "Breakfast in the garden",
      text: "Parathas, fresh curd and masala chai, made by our caretakers and served wherever you like.",
      image: { src: "/images/tulip-cottage.jpg", alt: "Breakfast laid out on the lawn at Tulip Cottage" },
    },
    {
      time: "1:00 pm",
      title: "The old city",
      text: "Kulchas on Hall Bazaar, the Partition Museum, Jallianwala Bagh. We’ll plan the route.",
      image: { src: "/images/around/hall-bazaar.webp", alt: "Hall Bazaar in the old city, Amritsar" },
    },
    {
      time: "6:00 pm",
      title: "Back to stillness",
      text: "Lamps on the verandah, the lawn to yourselves, and dinner if you’d like us to cook.",
      image: { src: "/images/stays/lavender-house-entrance.jpg", alt: "Lavender House entrance lit up at dusk" },
    },
  ],
  hosts: {
    quote:
      "I’m a 90s kid from Amritsar who genuinely loves hosting. I’ve travelled Thailand, Australia and beyond, but nothing beats seeing guests leave happy. Candlelit dinners, private movie nights, breakfast on your schedule, and Choco, our dog, waiting to greet you.",
    name: "Rajan Bhatia",
    role: "Your host · since 2021",
    image: { src: "/images/stays/magnolia-farmstay-2.jpg", alt: "Indoor pool and lounge at Magnolia Farmstay" },
  },
  local: {
    images: [
      { src: "/images/stays/tulip-cottage-3.jpg", alt: "Kitchen at Tulip Cottage looking out on the garden" },
      { src: "/images/lavender-house.png", alt: "Lavender House private terrace with garden seating" },
    ] as ImageSlot[],
    items: [
      { title: "Cooked by locals", text: "Every breakfast is made by caretakers from Amritsar, using family recipes." },
      { title: "Grown nearby", text: "Fruit and vegetables from farms around the city, bought fresh." },
      { title: "Made by hand", text: "Phulkari textiles, brassware and furniture from Punjabi craftspeople." },
    ],
  },
  around: [
    { title: "Golden Temple", text: "Harmandir Sahib, best at dawn and after dark.", image: { src: "/images/around/golden-temple.webp", alt: "The Golden Temple across the sarovar" } },
    { title: "Jallianwala Bagh", text: "The memorial garden, a short walk from the temple.", image: { src: "/images/around/jallianwala-bagh.webp", alt: "Jallianwala Bagh" } },
    { title: "Partition Museum", text: "The story of 1947, told through its people.", image: { src: "/images/around/partition-museum.webp", alt: "Partition Museum" } },
    { title: "Wagah Border", text: "The evening ceremony, an hour from the city.", image: { src: "/images/around/wagah-border.webp", alt: "Wagah Border ceremony" } },
    { title: "Gobindgarh Fort", text: "Ramparts, light shows and Punjabi food stalls.", image: { src: "/images/around/gobindgarh-fort.webp", alt: "Gobindgarh Fort" } },
    { title: "Hall Bazaar", text: "Kulchas, lassi and the old city at its busiest.", image: { src: "/images/around/hall-bazaar.webp", alt: "Hall Bazaar" } },
  ],
};

/* ---------------- Contact ---------------- */

export const contactPage = {
  banner: { src: "/images/stays/lavender-house/pool.webp", alt: "Private plunge pool with a fountain wall at Lavender House" },
  occasions: ["Family visit", "Wedding", "Pilgrimage", "Couple’s getaway", "Work trip", "Celebration", "Other"],
  faqs: [
    {
      q: "Can we book a whole home?",
      a: "Yes. Every Gardenias stay is booked as a whole home; you will never share it with other guests.",
    },
    {
      q: "Is breakfast included?",
      a: "A home-cooked Punjabi breakfast is made fresh each morning by our caretakers. Lunch and dinner can be arranged on request.",
    },
    {
      q: "Do you host weddings and family functions?",
      a: "Yes. Haldi, mehndi and small family celebrations can be hosted at our larger homes. Tell us the occasion and guest count and we’ll suggest the right one.",
    },
    {
      q: "Is there parking?",
      a: "Every home has parking on site. We can also help arrange airport and station pickups.",
    },
    {
      q: "How do we book?",
      a: "Message us on WhatsApp or send the enquiry form with your dates. We confirm every booking personally; there is no payment online.",
    },
  ],
};

/* ---------------- Gallery ---------------- */

export const galleryCategories = ["Exteriors", "Interiors", "Gardens", "Food", "Moments"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

/** `stay` is a stay slug, or empty for photos not tied to one home. */
const curatedPhotos: { src: string; alt: string; cat: GalleryCategory; stay?: string }[] = [
  { src: "/images/stays/lavender-house-entrance.jpg", alt: "Lavender House entrance lit up at dusk", cat: "Exteriors", stay: "lavender-house" },
  { src: "/images/rosewood-villa.jpg", alt: "Rosewood Villa with its rose mural, pool and garden seating", cat: "Exteriors", stay: "rosewood-villa" },
  { src: "/images/stays/magnolia-farmstay-2.jpg", alt: "Indoor pool at Magnolia Farmstay", cat: "Interiors", stay: "magnolia-farmstay" },
  { src: "/images/why-1.jpg", alt: "Breakfast table on the lawn in front of a private villa", cat: "Food" },
  { src: "/images/lilly-apartment.jpg", alt: "Lilly Apartment living room with a gold chandelier", cat: "Interiors", stay: "lilly-apartment" },
  { src: "/images/showcase-2.webp", alt: "Garden lawn with picnic table and seating", cat: "Gardens" },
  { src: "/images/magnolia-farmstay.jpg", alt: "Magnolia Farmstay at dusk, with garden seating on the lawn", cat: "Exteriors", stay: "magnolia-farmstay" },
  { src: "/images/stays/rosewood-villa-2.jpg", alt: "Living room and snooker table at Rosewood Villa", cat: "Interiors", stay: "rosewood-villa" },
  { src: "/images/tulip-cottage.jpg", alt: "Breakfast on the lawn at Tulip Cottage", cat: "Food", stay: "tulip-cottage" },
  { src: "/images/why-3.png", alt: "The Golden Temple, Amritsar", cat: "Moments" },
  { src: "/images/stays/tulip-cottage-3.jpg", alt: "Kitchen at Tulip Cottage looking out on the garden", cat: "Interiors", stay: "tulip-cottage" },
  { src: "/images/lavender-house.png", alt: "Lavender House private terrace with garden seating", cat: "Gardens", stay: "lavender-house" },
  { src: "/images/stays/magnolia-farmstay-3.jpg", alt: "Bedroom at Magnolia Farmstay with a garden view", cat: "Interiors", stay: "magnolia-farmstay" },
  { src: "/images/showcase-1.webp", alt: "Villa with rose mural, private pool and lawn at dusk", cat: "Exteriors", stay: "rosewood-villa" },
  { src: "/images/stays/lilly-apartment-2.jpg", alt: "Bedroom at Lilly Apartment", cat: "Interiors", stay: "lilly-apartment" },
  { src: "/images/why-2.png", alt: "Garden lawn with seating at dusk", cat: "Gardens" },
  { src: "/images/stays/tulip-cottage-2.jpg", alt: "Bedroom at Tulip Cottage", cat: "Interiors", stay: "tulip-cottage" },
  { src: "/images/stays/rosewood-villa-3.jpg", alt: "Bedroom at Rosewood Villa", cat: "Interiors", stay: "rosewood-villa" },
  { src: "/images/hero.webp", alt: "The Gardenias villa and lawn at dusk", cat: "Moments" },
  { src: "/images/why-4.png", alt: "Kitchen in one of the homes", cat: "Interiors" },
  { src: "/images/showcase-3.webp", alt: "Bedroom with garden view", cat: "Interiors" },
  { src: "/images/stays/lilly-apartment-3.jpg", alt: "Bathroom at Lilly Apartment", cat: "Interiors", stay: "lilly-apartment" },
];

/** Every stay photo, taken in turns from each home so the grid stays mixed. */
const stayPhotoMix = (() => {
  const lists = Object.entries(stayGalleries).map(([stay, list]) => list.map((p) => ({ ...p, stay })));
  const out: { src: string; alt: string; cat: GalleryCategory; stay: string }[] = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
})();

/** Gallery page: the curated set first, then every stay photo not already in it. */
export const galleryPhotos = [
  ...curatedPhotos,
  ...stayPhotoMix.filter((p) => !curatedPhotos.some((c) => c.alt === p.alt)),
];

/* ---------------- Stay pages ---------------- */

/** Shown on every stay page unless the stay lists its own. TODO (client): confirm per home. */
export const defaultAmenities = [
  "Whole-home privacy",
  "Air conditioning",
  "Wi-Fi throughout",
  "Fully equipped kitchen",
  "Home-cooked breakfast",
  "Caretaker on site",
  "Parking on site",
  "Power backup",
  "Daily housekeeping",
];

/** TODO (client): confirm check-in times, house rules and the cancellation policy. */
export const stayPolicies = [
  {
    q: "Check-in & check-out",
    a: "Check-in from 2 pm, check-out by 11 am. Early arrivals and late departures can be arranged when the home is free.",
  },
  {
    q: "House rules",
    a: "No smoking indoors. Quiet hours after 10 pm. Small family functions by prior arrangement.",
  },
  {
    q: "Cancellation",
    a: "Tell us as early as you can. We’ll confirm the cancellation terms for your dates when you book.",
  },
];

/** Places listed under "Where you’ll be", with straight-line distances worked out from the map pins. */
export const landmarks = [
  { name: "Golden Temple", lat: 31.62, lng: 74.8765 },
  { name: "Amritsar Airport", lat: 31.7096, lng: 74.7973 },
  { name: "Amritsar Junction", lat: 31.6328, lng: 74.8687 },
  { name: "Wagah Border", lat: 31.6047, lng: 74.5728 },
];
