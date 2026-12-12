/**
 * The long-form copy on each stay's own page, in the voice of the client's
 * Lavender House site (thegardenias.com/lavender-house): an "About the house"
 * opening with a row of figures, three details that set the home apart, who
 * it suits, and a short line under each amenity in "What's included".
 * Lavender's copy follows that site; the others are written from their
 * Booking.com, MakeMyTrip and Airbnb listings.
 */
export type StayStory = {
  /** Large line opening "About the house". */
  title: string;
  paragraphs: string[];
  /** Row of figures under the opening, e.g. { value: "3", label: "Bedroom suites" }. */
  facts: { value: string; label: string }[];
  /** "What makes it different": three numbered details. */
  details: { title: string; text: string; tag: string }[];
  /** "Who it's for". */
  forWhom: { title: string; text: string }[];
  /** One line under each amenity in "What's included", keyed by the amenity label. */
  notes: Record<string, string>;
};

/** Lines for the shared amenity list (stays without their own highlights). */
export const defaultAmenityNotes: Record<string, string> = {
  "Whole-home privacy": "The entire home is yours: no shared spaces, no other guests",
  "Air conditioning": "Cool rooms through the Punjab summer",
  "Wi-Fi throughout": "Fast enough for a film night or a work call",
  "Fully equipped kitchen": "Cook your own meals, your own way",
  "Home-cooked breakfast": "Made fresh each morning by our caretakers",
  "Caretaker on site": "Someone always a call away, day and night",
  "Parking on site": "Room for your car right at the door",
  "Power backup": "The lights and fans stay on when the city’s don’t",
  "Daily housekeeping": "Rooms made up while you’re out",
};

export const stayStories: Record<string, StayStory> = {
  "lavender-house": {
    title: "Where the day arrives slowly.",
    paragraphs: [
      "Lavender House is a single-residence boutique villa, designed for those who know the value of stillness. Every surface, every hour, every arrangement has been considered with one intention: to let you rest deeply.",
      "Set on the quiet edge of Amritsar, the house sits behind a garden wall, removed from the city’s pulse. You’ll arrive to chilled lavender water, warmed linen, and nobody else’s schedule.",
    ],
    facts: [
      { value: "1", label: "Exclusive villa" },
      { value: "3", label: "Bedroom suites" },
      { value: "1", label: "Private pool" },
      { value: "10", label: "Guests" },
    ],
    details: [
      {
        title: "The Living",
        text: "A spacious, luxurious living area for those who know the difference. High ceilings, considered furnishings, and a stillness that makes every evening feel unhurried.",
        tag: "Luxury · Interiors",
      },
      {
        title: "The Space",
        text: "Sprawling rooms that never feel crowded, because they never are. A villa sized for comfort, not efficiency: the kind of space that reminds you what a weekend should feel like.",
        tag: "Private · Villa",
      },
      {
        title: "The Location",
        text: "A discreet drive from the city: close enough to walk the Golden Temple lanes at dusk, far enough to forget the city exists. The right distance from everything.",
        tag: "Fatehgarh Churian Road · Amritsar",
      },
    ],
    forWhom: [
      {
        title: "Anniversary couples",
        text: "A private villa with a plunge pool: no front desk, no other guests, no interruptions. Just the two of you and the whole place to yourselves.",
      },
      {
        title: "Wellness travellers",
        text: "A quiet villa, open skies and days with no agenda. The kind of unhurried stillness that is hard to find, and harder to leave.",
      },
      {
        title: "Family getaways",
        text: "Three bedrooms, a private pool and room for everyone to do exactly what they want. No shared common areas: just your family and the whole villa.",
      },
    ],
    notes: {
      "Private villa": "The entire home: no shared spaces, no other guests",
      "Private pool": "A plunge pool kept for your group alone",
      "Three bedrooms": "Spacious, fully furnished private suites",
      "Full kitchen": "Fully equipped: cook your own meals your way",
      "Luxury interiors": "Spaces designed for comfort and elegance",
      "Lavish living area": "A spacious living room made for long evenings",
      "Calm surroundings": "Tucked away from the city: quiet, peaceful, unhurried",
      "Prime location": "Minutes from the Golden Temple, off Fatehgarh Churian Road",
      "Caretaker on site": "Someone always a call away, day and night",
    },
  },

  "magnolia-farmstay": {
    title: "Where the garden sets the pace.",
    paragraphs: [
      "Magnolia Farmstay is a boutique farmhouse kept for one group at a time. A wide, lush lawn wraps around the house, stone walls hold the warmth of the day, and the fountain keeps playing long after dark.",
      "Inside, an indoor pool waits for slow afternoons and a jacuzzi for the evenings. Two deluxe bedrooms open onto private balconies, and breakfast is vegetarian, home-made and served when you’re ready: out on the lawn, if you like.",
    ],
    facts: [
      { value: "1", label: "Private farmhouse" },
      { value: "2", label: "Deluxe bedrooms" },
      { value: "1", label: "Indoor pool" },
      { value: "6", label: "Guests" },
    ],
    details: [
      {
        title: "The Lawn",
        text: "A huge, manicured lawn with a garden arch, a fountain and lit walkways. Breakfast on the grass, games at dusk, a long table under the stars.",
        tag: "Garden · Open air",
      },
      {
        title: "The Water",
        text: "An indoor swimming pool for every season, and a jacuzzi on the terrace for the evenings. Both yours alone, for as long as you stay.",
        tag: "Indoor pool · Jacuzzi",
      },
      {
        title: "The Welcome",
        text: "Pets are welcome, breakfast can be packed for an early start, and a caretaker is always close by. A farmhouse that runs on your timetable.",
        tag: "Pet friendly · Looked after",
      },
    ],
    forWhom: [
      {
        title: "Families with pets",
        text: "Room for the dog to run and the children to roam, and a house that is happy to have both.",
      },
      {
        title: "Small celebrations",
        text: "Birthdays, anniversaries and quiet get-togethers on the lawn, with the pool and jacuzzi a few steps away.",
      },
      {
        title: "Couples & close friends",
        text: "Two bedrooms with their own balconies, a pool table for the evenings, and nobody else around.",
      },
    ],
    notes: {
      "Huge lush lawn": "Fountain, garden arch and lit walkways",
      "Indoor swimming pool": "Swim in any season, whatever the weather",
      "Relaxing jacuzzi": "Open-air, on the terrace, for the evenings",
      "Pool table": "For the after-dinner rematch",
      "Elegant living room": "Deep sofas and a fireplace-warm glow",
      "Fully equipped kitchen": "Cook your own meals, your own way",
      "Two deluxe bedrooms": "Stone and velvet, with garden views",
      "Private balconies": "A quiet corner for each bedroom",
      "Vegetarian breakfast": "Served daily, and packed to go on request",
      "Free Wi-Fi": "Across the house and garden",
      "Free parking": "Inside the gates",
      "Pet friendly": "Pets welcome; charges may apply",
    },
  },

  "rosewood-villa": {
    title: "Where the evenings run long.",
    paragraphs: [
      "Rosewood Villa is the liveliest of our homes: four bedrooms, a private pool beneath the rose mural, and a snooker table waiting indoors. It is made for families and friends who like being together, with room to slip away when they want to.",
      "Set in Palm Grove on the city side of Amritsar, it keeps the Golden Temple a short drive away, while the courtyard, garden and pool keep the day close to home.",
    ],
    facts: [
      { value: "4", label: "Bedrooms" },
      { value: "9", label: "Guests" },
      { value: "1", label: "Private pool" },
      { value: "1", label: "Snooker table" },
    ],
    details: [
      {
        title: "The Pool",
        text: "A private pool framed by the villa’s rose mural, with garden seating for long, sunlit afternoons and lamplit evenings.",
        tag: "Pool · Garden",
      },
      {
        title: "The Games",
        text: "A snooker table, an in-house music system and an indoor play room for the children. Everyone finds their own corner.",
        tag: "Snooker · Play room",
      },
      {
        title: "The Care",
        text: "Room service, daily housekeeping and laundry, so the only thing left to plan is the next meal.",
        tag: "Housekeeping · Laundry",
      },
    ],
    forWhom: [
      {
        title: "Big families",
        text: "Four bedrooms for up to nine guests, a dining table for everyone, and a play room for the youngest.",
      },
      {
        title: "Celebrations",
        text: "Birthdays and reunions by the pool, music inside, and the garden lit up after dark.",
      },
      {
        title: "Groups of friends",
        text: "Snooker, a pool and an evening that doesn’t have to end when the restaurants close.",
      },
    ],
    notes: {
      "Four beautiful bedrooms": "Calm, warm-toned rooms for up to nine guests",
      "Tastefully styled living room": "Room for everyone to gather",
      "Modern, fully equipped kitchen": "With a dining table for the whole group",
      "Private garden": "A courtyard and lawn beneath the rose mural",
      "Swimming pool": "Private, and lit up in the evenings",
      "In-house music system": "Your playlist, through the house",
      "Snooker table": "For the long evenings indoors",
      "Indoor play area for children": "Their own room to play in",
      "Room service & daily housekeeping": "Rooms made up while you’re out",
      "Laundry": "Fresh clothes for longer stays",
      "Free private parking": "Inside the villa’s gates",
      "Whole-villa privacy": "No shared spaces, no other guests",
    },
  },

  "tulip-cottage": {
    title: "Where the fire is lit at dusk.",
    paragraphs: [
      "Tulip Cottage is a whitewashed farmhouse with a pillared veranda, set in a garden of clipped hedges and wide, soft lawn. Two bedrooms, each with its own bathroom, make it an easy, unhurried base for a small family or a few friends.",
      "The evenings belong outdoors: the bar counter by the hedge, the BBQ, and a fire pit in front of the lit-up veranda. Mornings start with breakfast on the grass, and the airport is five minutes away.",
    ],
    facts: [
      { value: "2", label: "Bedrooms" },
      { value: "2", label: "Bathrooms" },
      { value: "6", label: "Guests" },
      { value: "5", label: "Minutes to the airport" },
    ],
    details: [
      {
        title: "The Garden",
        text: "Landscaped lawns, clipped hedges and a children’s play corner: a whole green world around the house, and all of it yours.",
        tag: "Garden · Lawn",
      },
      {
        title: "The Evenings",
        text: "An outdoor bar counter, a BBQ grill and a fire pit before the veranda. Dinner outdoors, then stories by the fire.",
        tag: "Bar · BBQ · Fire pit",
      },
      {
        title: "The Arrival",
        text: "Five minutes from Amritsar airport, with free parking, self check-in and a caretaker on call. Land, and you’re already home.",
        tag: "Heir · Near the airport",
      },
    ],
    forWhom: [
      {
        title: "Small families",
        text: "Two bedrooms with their own bathrooms, a lawn for the children and a kitchenette for the little things.",
      },
      {
        title: "Friends’ get-togethers",
        text: "A bar counter, a BBQ and a fire pit: the evening plans itself.",
      },
      {
        title: "Early flights",
        text: "Flying in late or out early? Stay five minutes from the terminal, in a garden instead of a hotel corridor.",
      },
    ],
    notes: {
      "Landscaped garden": "Clipped hedges, soft lawn and a play corner",
      "Outdoor bar counter": "Set against the hedge, for sundowners",
      "BBQ & fire pit": "Grill outdoors, then gather round the fire",
      "Two bedrooms, attached baths": "Each with a double bed and its own bathroom",
      "Kitchenette": "Equipped for breakfasts and light meals",
      "Air conditioning": "Cool rooms in summer, heating in winter",
      "Wi-Fi & workspace": "A desk and a fast connection",
      "Free parking": "On the premises",
      "Caretaker on site": "Someone always a call away",
      "Power backup": "The lights stay on when the city’s don’t",
    },
  },

  "lilly-apartment": {
    title: "Where the city slows down.",
    paragraphs: [
      "Lilly Apartment is a three-bedroom home on the second floor of a gated community in Dream City, kept for one family at a time. A gold chandelier and a hand-drawn lily light the living room, upholstered headboards dress the three bedrooms, and a dining table seats six.",
      "It suits those who want Amritsar close at hand: the Golden Temple, the markets and the food streets are a short drive away, and the apartment is waiting, quiet, when the day is done.",
    ],
    facts: [
      { value: "3", label: "Bedrooms" },
      { value: "4", label: "Bathrooms" },
      { value: "6", label: "Guests" },
      { value: "6", label: "Seats at the table" },
    ],
    details: [
      {
        title: "The Living Room",
        text: "A gold chandelier, a lily drawn across the wall, a wood-panelled corner and deep sofas: a room that feels dressed for an occasion, every evening.",
        tag: "Chandelier · Lounge",
      },
      {
        title: "The Bedrooms",
        text: "Three calm bedrooms, each with a king bed, an upholstered headboard and soft linen, made for the kind of sleep that follows a long day in the city.",
        tag: "Three bedrooms · King beds",
      },
      {
        title: "The Location",
        text: "Dream City keeps you close to everything, from an early visit to the Golden Temple to a late dinner on the food streets.",
        tag: "Dream City · Amritsar",
      },
    ],
    forWhom: [
      {
        title: "Families visiting the city",
        text: "A whole apartment instead of two hotel rooms, with a kitchen and a living room to come back to.",
      },
      {
        title: "Pilgrims",
        text: "An easy base for an early start at the Golden Temple, and a quiet home to return to after.",
      },
      {
        title: "Work trips",
        text: "Wi-Fi, a lounge to work from and a proper bed at the end of the day.",
      },
    ],
    notes: {
      "Whole-apartment privacy": "The whole second-floor apartment is yours",
      "Three bedrooms": "Room for the whole family, each with its own door",
      "King beds in every room": "Upholstered headboards and soft white linen",
      "Attached bathrooms": "Clean, bright bathrooms close to every bedroom",
      "Living room & TV": "Deep sofas under the chandelier, a TV for film nights",
      "Kitchen & dining table": "A full kitchen and a table that seats six",
      "Air conditioning": "Cool rooms through the Punjab summer",
      "Wi-Fi & workspace": "Fast Wi-Fi and a quiet corner to work from",
      "Gated entry & free parking": "A gated community, keypad entry and parking on site",
    },
  },
};
