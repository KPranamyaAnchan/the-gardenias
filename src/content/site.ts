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
  occasions: [
    { src: "/images/occasion-1.png", alt: "Villa courtyard with garden seating" }, // 4:5 portrait
    { src: "/images/occasion-2.png", alt: "Floral wedding arch in the garden" }, // 4:5 portrait
    { src: "/images/occasion-3.webp", alt: "Lit villa walkway at dusk" }, // 4:5 portrait
  ],
};

export type ImageSlot = { src: string; alt: string };

export type Stay =
  | {
      kind: "feature";
      name: string;
      description: string;
      location: string;
      image: ImageSlot;
    }
  | {
      kind: "listing";
      name: string;
      type: string;
      description: string;
      sleeps: string;
      bedrooms: string;
      price: string;
      image: ImageSlot;
    };

// TODO: photos (4:3 landscape), descriptions, sleeps/bedrooms and nightly prices for each stay.
// Listing details below are the design's sample copy, matched to the real stay names.
export const stays: Stay[] = [
  {
    kind: "feature",
    name: "Lavender House",
    description:
      "A single-residence boutique villa, designed for those who know the value of stillness. Every surface, every hour, every arrangement has been considered with one intention: to let you rest deeply.",
    location: "Off Airport Road · Amritsar",
    image: {
      src: "/images/lavender-house.png",
      alt: "Lavender House private terrace with garden seating",
    },
  },
  {
    kind: "listing",
    name: "Magnolia Farmstay",
    type: "Farmstay",
    description:
      "A calm, light-filled house for small families, with a shaded courtyard and a reading nook.",
    sleeps: "Sleeps 4",
    bedrooms: "2 bedrooms",
    price: "₹9,500",
    image: { src: "/images/magnolia-farmstay.jpg", alt: "Magnolia Farmstay" },
  },
  {
    kind: "listing",
    name: "Rosewood Villa",
    type: "Villa",
    description:
      "A private villa with a walled garden and sunlit rooms, ten minutes from the Golden Temple.",
    sleeps: "Sleeps 6",
    bedrooms: "3 bedrooms",
    price: "₹14,500",
    image: { src: "/images/rosewood-villa.jpg", alt: "Rosewood Villa" },
  },
  {
    kind: "listing",
    name: "Tulip Cottage",
    type: "Cottage",
    description: "A cosy garden cottage with an open kitchen and a swing under the neem tree.",
    sleeps: "Sleeps 4",
    bedrooms: "2 bedrooms",
    price: "₹8,000",
    image: { src: "/images/tulip-cottage.jpg", alt: "Tulip Cottage" },
  },
  {
    kind: "listing",
    name: "Lilly Apartment",
    type: "Apartment",
    description: "A quiet suite for two, with a private terrace overlooking the garden.",
    sleeps: "Sleeps 2",
    bedrooms: "1 bedroom",
    price: "₹6,500",
    image: { src: "/images/lilly-apartment.jpg", alt: "Lilly Apartment" },
  },
];

export type WhyIcon = "home" | "pin" | "leaf" | "cup";

export const whyItems: { icon: WhyIcon; title: string; text: string }[] = [
  { icon: "home", title: "Whole homes", text: "The entire villa is yours. No shared halls, no strangers." },
  { icon: "pin", title: "10 min to the Temple", text: "Close to the Golden Temple, far from the noise." },
  { icon: "leaf", title: "Private gardens", text: "Every home opens onto its own green, quiet space." },
  {
    icon: "cup",
    title: "Home-cooked breakfast",
    text: "Punjabi breakfasts made fresh by our caretakers each morning.",
  },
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
