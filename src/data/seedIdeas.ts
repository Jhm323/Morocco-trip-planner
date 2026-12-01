import { TRAVELERS, type Idea, type Place } from "../types";

// Bump when adding seed ideas so saved trips pick them up (see migrateIdeas).
export const IDEAS_SEED_VERSION = 3;

const V2_IDS = [
  "i-balloon", "i-takerkoust", "i-cooking-mkch", "i-imlil-hikes", "i-imlil-guides", "i-tedli",
  "i-toubkal-guide", "i-ourika", "i-cooking-fes", "i-middle-atlas", "i-volubilis", "i-hassan-ii", "i-sidi-kaouki",
];
const V3_IDS = ["i-es-3day", "i-imlil-ourika-trek", "i-tr-3day", "i-tna-toubkal", "i-hammam-couples", "i-starry-essaouira"];

// The seed version that introduced an idea; anything unlisted shipped in v1.
export const introducedIn = (id: string): number => {
  if (V3_IDS.includes(id)) return 3;
  if (V2_IDS.includes(id)) return 2;
  return 1;
};

type IdeaInput = [id: string, place: Place, title: string, note: string, url?: string];

const IDEAS: IdeaInput[] = [
  // Marrakech
  [
    "i-balloon",
    "Marrakech",
    "Private sunrise hot air balloon",
    "45–60 min over the Atlas foothills, Berber breakfast after. Very early pickup (~5am).",
    "https://www.headout.com/hot-air-balloon-dubai/marrakech-private-vip-hot-air-balloon-flight-e-38192/",
  ],
  [
    "i-camel",
    "Marrakech",
    "Agafay sunset camel ride + dinner under the stars",
    "Rocky desert ~45 min from Marrakech. Private options exist; group tours from ~$60 pp.",
    "https://www.headout.com/agafay-desert-tours/private-tour-agafay-desert-with-camel-ride-dinner-under-the-stars-e-12596/",
  ],
  [
    "i-takerkoust",
    "Marrakech",
    "Paddleboard or kayak on Lake Lalla Takerkoust",
    "Lake with Atlas views ~40 km from Marrakech. Half-day SUP trip with lakeside lunch, from ~€70.",
    "https://dunesdesert.rezdy.com/207250/stand-up-paddle-on-lalla-takerkoust-lake",
  ],
  [
    "i-cooking-mkch",
    "Marrakech",
    "Cooking class with a local family + market visit",
    "Flavors of Marrakech, in the medina. Morning or evening, ~4 hrs.",
    "https://www.airbnb.com/experiences/6616308",
  ],
  ["i-rooftop", "Marrakech", "Rooftop breakfast at the riad", "Ask when booking."],

  // High Atlas
  [
    "i-imlil-hikes",
    "High Atlas",
    "Imlil day hikes: Tizi n'Tamatert pass, Sidi Chamharouch, Tizi Oussem",
    "Guided loops through Berber hamlets with lunch. Good options for the excursion days.",
    "https://rediscover.co.uk/activity/imlil-hike1",
  ],
  [
    "i-imlil-guides",
    "High Atlas",
    "Book an Imlil-based local guide for a 2–3 day village trek",
    "Certified guides who live in Imlil, not a reseller. Fits the 'positive for locals' goal.",
    "https://imliltrek.com/",
  ],
  [
    "i-tedli",
    "High Atlas",
    "Adrar Tedli summit day hike",
    "Moderate, ~6 hrs. Big views without committing to Toubkal.",
    "https://gowithguide.com/morocco/tour/marrakech-from-marrakech-atlas-mountains-tedli-summit-day-hike-13995",
  ],
  [
    "i-toubkal-guide",
    "High Atlas",
    "Read: Imlil and Toubkal hiking guide",
    "Overview of hikes around Imlil and what a Toubkal summit involves.",
    "https://www.journalofnomads.com/morocco-mount-toubkal-trek/",
  ],
  [
    "i-ourika",
    "High Atlas",
    "Ourika Valley + Setti Fatma waterfalls",
    "~1 hr hike to the first of seven falls, riverside lunch, argan co-op stop. Day trip from Marrakech, from ~€30 pp.",
    "https://www.headout.com/ourika-valley-day-trips/from-marrakech-ourika-valley-atlas-mountain-waterfall-day-tour-with-lunch-option-e-46101/",
  ],
  [
    "i-ouzoud",
    "High Atlas",
    "Ouzoud waterfalls: boat ride + wild Barbary macaques",
    "~110 m falls. Hike down through olive groves, small boat to the base. Long day (~10 hrs).",
    "https://www.headout.com/ouzoud-waterfalls-tour/from-marrakech-full-day-shared-tour-to-ouzoud-falls-with-boat-ride-e-30756/",
  ],

  // Fes
  [
    "i-cooking-fes",
    "Fes",
    "Fes souk tour + home cooking class",
    "Shop the medina with a local, then cook. Very well reviewed, ~3.5 hrs.",
    "https://www.airbnb.com/experiences/674441",
  ],
  [
    "i-middle-atlas",
    "Fes",
    "Middle Atlas day trip: Ifrane, cedar forest, Barbary macaques",
    "Cool, green mountain air and forest walks. Tea with a Berber family. ~7 hrs.",
    "https://www.headout.com/day-trips/from-fes-day-trip-to-middle-atlas-mountains-and-monkey-forest-with-barbary-macaques-e-45427/",
  ],
  [
    "i-volubilis",
    "Fes",
    "Volubilis Roman ruins + Moulay Idriss + Meknes",
    "2,000-year-old mosaics. Could swap for a Fes day if you want a change of scene.",
    "https://www.headout.com/day-trips/from-fes-day-trip-to-volubilis-moulay-idriss-and-meknes-e-45260/",
  ],

  // Casablanca
  [
    "i-hassan-ii",
    "Casablanca",
    "Hassan II Mosque guided tour",
    "Official tours run outside prayer times; ~130 MAD pp. Check hours for your date.",
    "https://fmh2.ma/en/mosque/visits/paid-visits",
  ],

  // Essaouira
  ["i-essaouira", "Essaouira", "Essaouira: ramparts, fish market and port", "Walk the walls at sunset; grilled fish at the port."],
  [
    "i-kayak",
    "Essaouira",
    "Kayak, paddleboard or surf lesson in Essaouira",
    "Flyin'Surf is 50 m from the beach and offers kayak and SUP too. Beginner-friendly waves.",
    "https://www.klook.com/activity/123591-surf-in-essaouira-morocco",
  ],
  [
    "i-argan",
    "Essaouira",
    "Hands-on argan oil cooperative (women-run)",
    "Crack and press nuts, walk the argan groves. Roadside 'goats in trees' are often staged, so skip those.",
    "https://www.headout.com/workshops/essaouira-countryside-argan-oil-cooperative-workshop-e-56150/",
  ],
  [
    "i-sidi-kaouki",
    "Essaouira",
    "Horseback ride on the beach at Sidi Kaouki",
    "Quiet surf village just south of Essaouira.",
    "https://theculturetrip.com/africa/morocco/articles/a-locals-guide-to-water-sports-in-essaouira",
  ],
  // v3: options from guidebooks, trek operators and booking sites
  [
    "i-es-3day",
    "High Atlas",
    "Explore-Share: private 3-day Atlas hike from Imlil",
    "Certified local guide, easy fitness level, runs all year. Fits the Apr 28–30 excursion exactly.",
    "https://www.explore-share.com/trip/hiking-atlas-mountains-morocco/",
  ],
  [
    "i-imlil-ourika-trek",
    "High Atlas",
    "TourRadar: 3-day trek Imlil → Tacheddirt → Setti Fatma waterfalls",
    "Crosses two passes and finishes at the Ourika falls, then back to Marrakech. Hikes + waterfalls in one.",
    "https://tourradar.com/t/342265",
  ],
  [
    "i-tr-3day",
    "High Atlas",
    "TourRadar: 3-day High Atlas hiking tour from Marrakech",
    "Small group (max 12), well reviewed. ~$540 pp, so compare with the $150 pp budgeted.",
    "https://www.tourradar.com/t/273199",
  ],
  [
    "i-tna-toubkal",
    "High Atlas",
    "The Natural Adventure: 3-day Toubkal classic climb (private)",
    "Stretch goal. Summit is 4,167 m with long, steep days; only if you both want a real challenge.",
    "https://www.tourhub.co/tour/the-natural-adventure/mount-toubkal-classic-climb/713",
  ],
  [
    "i-hammam-couples",
    "Marrakech",
    "Couples hammam at a traditional medina bathhouse",
    "Tripadvisor reviews mention couples visits. Book ahead; bring swimwear.",
    "https://www.tripadvisor.com/Attraction_Review-g293734-d23401169-Reviews-Le_Bain_De_Kasbah_Marrakech-Marrakech_Marrakech_Safi.html",
  ],
  [
    "i-starry-essaouira",
    "Essaouira",
    "Starry Morocco Tours: private day trip to Essaouira",
    "Licensed Marrakech-based local agency. A way to see the coast without adding nights.",
    "https://www.airbnb.com/experiences/7016389",
  ],
];

const toIdea = ([id, place, title, note, url]: IdeaInput): Idea => ({
  id,
  place,
  title,
  note,
  ...(url ? { url } : {}),
  addedBy: TRAVELERS[0],
  votes: [],
});

export const seedIdeas = (): Idea[] => IDEAS.map(toIdea);
