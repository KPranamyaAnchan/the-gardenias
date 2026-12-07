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

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stays", href: "#stays" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Photos: put files in /public/images and reference them as "/images/<file>".
 * A slot whose file is missing shows the design's plain striped placeholder.
 */
export const images = {
  hero: { src: "/images/hero.webp", alt: "The Gardenias villa and lawn at dusk" },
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
  { src: "/videos/occasion-1.mp4", label: "The Gardenias, video 1" },
  { src: "/videos/occasion-2.mp4", label: "The Gardenias, video 2" },
  { src: "/videos/occasion-3.mp4", label: "The Gardenias, video 3" },
  { src: "/videos/occasion-4.mp4", label: "The Gardenias, video 4" },
  { src: "/videos/occasion-5.mp4", label: "The Gardenias, video 5" },
  { src: "/videos/occasion-6.mp4", label: "The Gardenias, video 6" },
];

export type ImageSlot = { src: string; alt: string };

export type Stay = {
  name: string;
  location: string;
  description: string;
  image: ImageSlot;
};

// TODO: real locations, descriptions and 4:3 photos for every stay except Lavender House.
// Descriptions for the other four are the design's sample copy.
export const stays: Stay[] = [
  {
    name: "Lavender House",
    location: "Off Airport Road · Amritsar",
    description:
      "A single-residence boutique villa, designed for those who know the value of stillness. Every surface, every hour, every arrangement has been considered with one intention: to let you rest deeply.",
    image: {
      src: "/images/lavender-house.png",
      alt: "Lavender House private terrace with garden seating",
    },
  },
  {
    name: "Magnolia Farmstay",
    location: "Amritsar",
    description:
      "A calm, light-filled house for small families, with a shaded courtyard and a reading nook.",
    image: { src: "/images/magnolia-farmstay.jpg", alt: "Magnolia Farmstay" },
  },
  {
    name: "Rosewood Villa",
    location: "Amritsar",
    description:
      "A private villa with a walled garden and sunlit rooms, ten minutes from the Golden Temple.",
    image: { src: "/images/rosewood-villa.jpg", alt: "Rosewood Villa" },
  },
  {
    name: "Tulip Cottage",
    location: "Amritsar",
    description: "A cosy garden cottage with an open kitchen and a swing under the neem tree.",
    image: { src: "/images/tulip-cottage.jpg", alt: "Tulip Cottage" },
  },
  {
    name: "Lilly Apartment",
    location: "Amritsar",
    description: "A quiet suite for two, with a private terrace overlooking the garden.",
    image: { src: "/images/lilly-apartment.jpg", alt: "Lilly Apartment" },
  },
];

/**
 * "Why stay with us" cards. Photos go in /public/images as why-1..4.webp;
 * until they exist the slots show the striped placeholder.
 * Order sets the layout: 1 tall card (left), 2 wide card (top right),
 * 3 and 4 small cards (bottom right).
 */
// TODO: photos for each card from the client
export const whyItems: { title: string; text: string; image: ImageSlot }[] = [
  {
    title: "Whole homes",
    text: "The entire villa is yours. No shared halls, no strangers.",
    image: { src: "/images/why-1.webp", alt: "A private villa at The Gardenias" },
  },
  {
    title: "Private gardens",
    text: "Every home opens onto its own green, quiet space.",
    image: { src: "/images/why-2.webp", alt: "A private garden" },
  },
  {
    title: "10 min to the Temple",
    text: "Close to the Golden Temple, far from the noise.",
    image: { src: "/images/why-3.webp", alt: "The Golden Temple, Amritsar" },
  },
  {
    title: "Home-cooked breakfast",
    text: "Punjabi breakfasts made fresh by our caretakers each morning.",
    image: { src: "/images/why-4.webp", alt: "Home-cooked Punjabi breakfast" },
  },
];

/**
 * Booking platforms where guests can find us. Logos go in /public/logos
 * (SVG or PNG, any size: shown 32px tall); until a file exists the name
 * shows as text. Add url when known; without one the tile is not a link.
 */
// TODO: logo files + listing links from the client
export const bookingPlatforms: { name: string; logo: string; url?: string }[] = [
  { name: "Booking.com", logo: "/logos/booking.svg" },
  { name: "Goibibo", logo: "/logos/goibibo.svg" },
  { name: "MakeMyTrip", logo: "/logos/makemytrip.svg" },
  { name: "Agoda", logo: "/logos/agoda.svg" },
  { name: "Mindtrip", logo: "/logos/mindtrip.svg" },
];

// TODO: real guest reviews + names
export const reviews = [
  {
    quote:
      "We came for two nights and stayed five. The garden at Rosewood is the calmest place we found in Amritsar.",
    name: "Ananya & Rohit",
    place: "Delhi",
  },
  {
    quote:
      "Spotless, beautifully kept, and the breakfasts alone are worth the trip. Perfect for our family of eight.",
    name: "The Sandhu family",
    place: "Toronto",
  },
  {
    quote:
      "Close enough to the Golden Temple for an early visit, quiet enough to actually rest afterwards.",
    name: "Meera K.",
    place: "Mumbai",
  },
];

export const footer = {
  tagline: "Boutique villas and short stays in Amritsar, Punjab.",
  stays: stays.map((s) => s.name),
  address: ["Amritsar, Punjab"],
  copyright: "© 2026 The Gardenias, Amritsar",
};
