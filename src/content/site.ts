/**
 * All homepage copy and contact details live here.
 * Text is reproduced exactly as in the Claude Design export.
 * Items marked REPLACE in the design still need real content.
 */

// REPLACE: WhatsApp number and phone number (digits only, with country code)
export const contact = {
  whatsappNumber: "910000000000",
  phoneHref: "+910000000000",
  phoneDisplay: "+91 00000 00000",
  email: "hello@thegardenias.in",
  instagram: "@thegardenias",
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
 * A slot whose file is missing falls back to the design's striped placeholder.
 */
export const images = {
  hero: { src: "/images/hero.jpg", alt: "The Gardenias villa and lawn at dusk" },
  showcase: [
    { label: "REPLACE · Showcase 1 · full width · 21:9", wide: true },
    { label: "REPLACE · Showcase 2 · 4:3" },
    { label: "REPLACE · Showcase 3 · 4:3" },
  ],
  occasions: [
    { label: "REPLACE · Occasion 1 · family gathering" },
    { label: "REPLACE · Occasion 2 · wedding stay" },
    { label: "REPLACE · Occasion 3 · couple / pilgrimage" },
  ],
};

export type ImageSlot = { src?: string; alt?: string; label?: string };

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

// REPLACE: photos, descriptions, sleeps/bedrooms and nightly prices for each stay
export const stays: Stay[] = [
  {
    kind: "feature",
    name: "Lavender House",
    description:
      "A single-residence boutique villa, designed for those who know the value of stillness. Every surface, every hour, every arrangement has been considered with one intention: to let you rest deeply.",
    location: "Off Airport Road · Amritsar",
    image: {
      src: "/images/lavender-house.jpg",
      alt: "Lavender House private terrace with garden seating",
      label: "REPLACE · Magnolia photo · 4:3",
    },
  },
  {
    kind: "listing",
    name: "Rosewood",
    type: "Villa",
    description:
      "A private villa with a walled garden and sunlit rooms, ten minutes from the Golden Temple.",
    sleeps: "Sleeps 6",
    bedrooms: "3 bedrooms",
    price: "₹14,500",
    image: { label: "REPLACE · Rosewood photo · 4:3" },
  },
  {
    kind: "listing",
    name: "Lavender",
    type: "House",
    description:
      "A calm, light-filled house for small families, with a shaded courtyard and a reading nook.",
    sleeps: "Sleeps 4",
    bedrooms: "2 bedrooms",
    price: "₹9,500",
    image: { label: "REPLACE · Lavender photo · 4:3" },
  },
  {
    kind: "listing",
    name: "Tulip",
    type: "Suite",
    description: "A quiet suite for two, with a private terrace overlooking the garden.",
    sleeps: "Sleeps 2",
    bedrooms: "1 bedroom",
    price: "₹6,500",
    image: { label: "REPLACE · Tulip photo · 4:3" },
  },
  {
    kind: "listing",
    name: "Lilly",
    type: "Cottage",
    description: "A cosy garden cottage with an open kitchen and a swing under the neem tree.",
    sleeps: "Sleeps 4",
    bedrooms: "2 bedrooms",
    price: "₹8,000",
    image: { label: "REPLACE · Lilly photo · 4:3" },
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

// REPLACE: real guest reviews + names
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
  stays: ["Magnolia", "Rosewood", "Lavender", "Tulip", "Lilly"],
  // REPLACE: full address
  address: ["Street address", "Amritsar, Punjab 143001"],
  copyright: "© 2026 The Gardenias, Amritsar",
};
