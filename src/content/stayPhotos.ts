import type { GalleryCategory } from "./pages";

/**
 * Every photo of each stay, in display order: the first five fill the photo
 * mosaic on the stay's page and "View all" opens the rest. cat sorts them on
 * the Gallery page. Files live in /public/images/stays/<slug>/.
 */
export const stayGalleries: Record<string, { src: string; alt: string; cat: GalleryCategory }[]> = {
  "lavender-house": [
    { src: "/images/stays/lavender-house/pool.webp", alt: "Private plunge pool with a fountain wall at Lavender House", cat: "Exteriors" },
    { src: "/images/stays/lavender-house/living.webp", alt: "Living room opening onto the pool", cat: "Interiors" },
    { src: "/images/stays/lavender-house/bedroom-canopy.webp", alt: "Canopy bedroom with a garden view", cat: "Interiors" },
    { src: "/images/stays/lavender-house/terrace.webp", alt: "Terrace with a swing chair and garden seating", cat: "Gardens" },
    { src: "/images/stays/lavender-house/entrance.webp", alt: "Lavender House entrance lit up at dusk", cat: "Exteriors" },
    { src: "/images/stays/lavender-house/bedroom-green.webp", alt: "Bedroom with a green velvet headboard", cat: "Interiors" },
    { src: "/images/stays/lavender-house/bedroom.webp", alt: "Bright bedroom with panelled walls", cat: "Interiors" },
    { src: "/images/stays/lavender-house/kitchen.webp", alt: "Kitchenette with breakfast counter", cat: "Interiors" },
    { src: "/images/stays/lavender-house/bath-tropical.webp", alt: "Bathroom with tropical wallpaper and green tiles", cat: "Interiors" },
    { src: "/images/stays/lavender-house/bath-green.webp", alt: "Green-tiled bathroom", cat: "Interiors" },
    { src: "/images/stays/lavender-house/bath-marble.webp", alt: "Marble bathroom", cat: "Interiors" },
  ],
  "lilly-apartment": [
    { src: "/images/stays/lilly-apartment/living.webp", alt: "Lilly Apartment living room under a gold chandelier", cat: "Interiors" },
    { src: "/images/stays/lilly-apartment/bedroom-rose.webp", alt: "Bedroom with a rose headboard", cat: "Interiors" },
    { src: "/images/stays/lilly-apartment/bedroom.webp", alt: "Bedroom with a grey headboard", cat: "Interiors" },
    { src: "/images/stays/lilly-apartment/lounge.webp", alt: "Lounge with a wall-mounted TV", cat: "Interiors" },
    { src: "/images/stays/lilly-apartment/sofa.webp", alt: "Sofa set with wood-panelled wall", cat: "Interiors" },
    { src: "/images/stays/lilly-apartment/chandelier.webp", alt: "The gold chandelier", cat: "Moments" },
    { src: "/images/stays/lilly-apartment/bath.webp", alt: "Bathroom with a vessel basin", cat: "Interiors" },
  ],
  "magnolia-farmstay": [
    { src: "/images/stays/magnolia-farmstay/pool.webp", alt: "Indoor swimming pool at Magnolia Farmstay", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/jacuzzi.webp", alt: "Open-air jacuzzi on the terrace", cat: "Exteriors" },
    { src: "/images/stays/magnolia-farmstay/lawn.webp", alt: "Lawn with picnic table and garden seating", cat: "Gardens" },
    { src: "/images/stays/magnolia-farmstay/walkway.webp", alt: "Stone-walled cottage and lit walkway at dusk", cat: "Exteriors" },
    { src: "/images/stays/magnolia-farmstay/fountain.webp", alt: "Garden fountain lit up in the evening", cat: "Gardens" },
    { src: "/images/stays/magnolia-farmstay/arch.webp", alt: "Magnolia garden arch", cat: "Gardens" },
    { src: "/images/stays/magnolia-farmstay/living.webp", alt: "Living room with red leather sofa", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/bedroom-stone.webp", alt: "Bedroom with a stone feature wall", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/bedroom-red.webp", alt: "Bedroom with a red velvet bed", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/bedroom-grey.webp", alt: "Bedroom with a garden window", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/bath-tree.webp", alt: "Bathroom built around a tree trunk", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/bath-tree-2.webp", alt: "Vanity and rain shower beside the tree trunk", cat: "Interiors" },
    { src: "/images/stays/magnolia-farmstay/breakfast.webp", alt: "Breakfast laid out in the courtyard", cat: "Food" },
    { src: "/images/stays/magnolia-farmstay/house.webp", alt: "The villa and lawn at dusk", cat: "Exteriors" },
  ],
  "rosewood-villa": [
    { src: "/images/stays/rosewood-villa/facade.webp", alt: "Rosewood Villa with its rose mural, pool and garden seating", cat: "Exteriors" },
    { src: "/images/stays/rosewood-villa/snooker.webp", alt: "Snooker room", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/lounge.webp", alt: "Lounge with sectional sofa and snooker table", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bedroom-tan.webp", alt: "Bedroom with a tan leather bed", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bedroom-grey.webp", alt: "Bedroom with a grey headboard", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/play-room.webp", alt: "Indoor play room for children", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/kitchen.webp", alt: "Fully equipped kitchen", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/dining.webp", alt: "Dining corner", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bedroom-tan-2.webp", alt: "Second tan leather bedroom with wooden floors", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/pool.webp", alt: "Pool beneath the rose mural", cat: "Exteriors" },
    { src: "/images/stays/rosewood-villa/mural.webp", alt: "Rose mural and garden seating", cat: "Exteriors" },
    { src: "/images/stays/rosewood-villa/courtyard.webp", alt: "Courtyard and pool deck", cat: "Exteriors" },
    { src: "/images/stays/rosewood-villa/living.webp", alt: "Living area with dining and snooker", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/dining-2.webp", alt: "Round wooden dining table", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bedroom-grey-2.webp", alt: "Grey bedroom with soft lamps", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bed-detail.webp", alt: "Bedside detail", cat: "Moments" },
    { src: "/images/stays/rosewood-villa/bath.webp", alt: "Bathroom vanity", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/bath-2.webp", alt: "Large bathroom", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/shower.webp", alt: "Glass shower", cat: "Interiors" },
    { src: "/images/stays/rosewood-villa/sign.webp", alt: "The Gardenias at Rosewood Villa", cat: "Moments" },
  ],
  "tulip-cottage": [
    { src: "/images/stays/tulip-cottage/dusk.webp", alt: "Tulip Cottage veranda and lawn at dusk", cat: "Exteriors" },
    { src: "/images/stays/tulip-cottage/firepit.webp", alt: "Fire pit and BBQ before the lit-up veranda", cat: "Moments" },
    { src: "/images/stays/tulip-cottage/lawn.webp", alt: "The wide lawn around the farmhouse", cat: "Gardens" },
    { src: "/images/stays/tulip-cottage/bar.webp", alt: "Outdoor bar counter against the hedge", cat: "Gardens" },
    { src: "/images/stays/tulip-cottage/breakfast.webp", alt: "Breakfast laid out on the lawn", cat: "Food" },
    { src: "/images/stays/tulip-cottage/exterior.webp", alt: "Tulip Cottage veranda and lawn, with breakfast laid out", cat: "Exteriors" },
    { src: "/images/stays/tulip-cottage/entrance.webp", alt: "Tulip Cottage front doors", cat: "Exteriors" },
    { src: "/images/stays/tulip-cottage/kitchen.webp", alt: "Kitchen looking out on the garden", cat: "Interiors" },
    { src: "/images/stays/tulip-cottage/bedroom.webp", alt: "Bedroom with a garden window", cat: "Interiors" },
    { src: "/images/stays/tulip-cottage/bedroom-2.webp", alt: "Second bedroom", cat: "Interiors" },
    { src: "/images/stays/tulip-cottage/patio.webp", alt: "Patio seating by the lawn", cat: "Gardens" },
    { src: "/images/stays/tulip-cottage/patio-2.webp", alt: "Patio with tea service", cat: "Gardens" },
    { src: "/images/stays/tulip-cottage/play-garden.webp", alt: "Children’s play area in the garden", cat: "Gardens" },
  ],
};

/** Shorthand for a stay photo path. */
export const sp = (slug: string, name: string) => `/images/stays/${slug}/${name}.webp`;
