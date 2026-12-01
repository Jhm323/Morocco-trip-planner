import type { Place } from "../types";

export interface GuideLink {
  label: string;
  url: string;
  note?: string;
}

export interface RegionGuide {
  place: Place;
  tagline: string;
  about: string;
  goodToKnow: string[];
  links: GuideLink[];
}

export const REGION_GUIDES: RegionGuide[] = [
  {
    place: "Marrakech",
    tagline: "The red city at the foot of the Atlas",
    about:
      "Founded by the Almoravids around 1070, Marrakech has been a political and cultural centre for nearly a thousand years. The walled medina is a UNESCO World Heritage Site, and Jemaa el-Fnaa square is separately recognised by UNESCO as intangible cultural heritage for its storytellers, musicians and food stalls.",
    goodToKnow: [
      "Cars can't enter most of the medina; your riad will meet you at a gate.",
      "Some monuments were damaged in the September 2023 earthquake and are being restored, so check what's open.",
      "Day trips to the Agafay desert, Lake Takerkoust and the Ourika Valley are all about an hour away.",
    ],
    links: [
      { label: "UNESCO: Medina of Marrakesh", url: "https://whc.unesco.org/en/list/331" },
      { label: "Wikivoyage: Marrakech", url: "https://en.wikivoyage.org/wiki/Marrakech" },
    ],
  },
  {
    place: "High Atlas",
    tagline: "Mountains of mountains, home of the Amazigh",
    about:
      "Toubkal National Park, Morocco's first, was created in 1942 and sits about 70 km south of Marrakech. Jbel Toubkal (4,167 m) is the highest peak in North Africa, but many of the best walks follow old shepherds' paths between Amazigh (Berber) villages below the summit. Amazigh means 'free people', and Tashelhit, not Arabic, is the everyday language in these valleys.",
    goodToKnow: [
      "Imlil (1,740 m) is the gateway village, about 90 minutes from Marrakech.",
      "It's noticeably cooler at altitude; bring a warm layer even in late April.",
      "Hiring a licensed local guide is the norm and keeps money in the valley.",
    ],
    links: [
      { label: "Wikivoyage: High Atlas", url: "https://en.wikivoyage.org/wiki/High_Atlas" },
      { label: "Wikivoyage: Toubkal National Park", url: "https://en.wikivoyage.org/wiki/Jbel_Toubkal" },
      { label: "Lonely Planet: best High Atlas treks", url: "https://www.lonelyplanet.com/articles/best-treks-high-atlas-morocco" },
      {
        label: "National Geographic: hiking Amazigh villages",
        url: "https://www.nationalgeographic.com/travel/article/amazigh-villages-and-mountain-scenery-on-a-hiking-tour-in-moroccos-high-atlas",
      },
    ],
  },
  {
    place: "Fes",
    tagline: "The medieval maze and spiritual heart of Morocco",
    about:
      "Fes el-Bali was founded as the Idrisid capital between 789 and 808 and is one of the largest car-free urban areas in the world. It's home to al-Qarawiyyin, considered the oldest continuously operating university, and the 11th-century Chouara Tannery. The Medina of Fez became Morocco's first UNESCO World Heritage Site in 1981.",
    goodToKnow: [
      "Hire a licensed guide for the first half day; the medina is a genuine labyrinth.",
      "Some shops close around Friday midday prayers.",
      "Easy day trips: Volubilis Roman ruins and Meknes, or the cedar forests of the Middle Atlas.",
    ],
    links: [
      { label: "UNESCO: Medina of Fez", url: "https://whc.unesco.org/en/list/170" },
      { label: "UNESCO: Volubilis", url: "https://whc.unesco.org/en/list/836" },
      { label: "Wikivoyage: Fez", url: "https://en.wikivoyage.org/wiki/Fez" },
    ],
  },
  {
    place: "Casablanca",
    tagline: "Modern Morocco on the Atlantic",
    about:
      "Morocco's biggest city and business capital, with Art Deco boulevards from the 1930s and a lively oceanfront Corniche. The Hassan II Mosque, built over the water, is the one mosque in Morocco that non-Muslims can visit, on guided tours outside prayer times. Rabat, the capital, is about an hour away by train.",
    goodToKnow: [
      "Mosque tours run in English and last about 45–60 minutes; dress modestly.",
      "The Habous quarter is good for crafts and pastries.",
    ],
    links: [
      { label: "Visit Morocco: Casablanca", url: "https://visitmorocco.com/en/travel/casablanca" },
      { label: "Hassan II Mosque: visits", url: "https://fmh2.ma/en/mosque/visits/paid-visits" },
      { label: "Wikivoyage: Casablanca", url: "https://en.wikivoyage.org/wiki/Casablanca" },
    ],
  },
  {
    place: "Essaouira",
    tagline: "Windy, walled and laid-back (optional add-on)",
    about:
      "Known as Mogador until the 1960s, Essaouira is a late-18th-century fortified port built on European military principles, and its medina has been a UNESCO World Heritage Site since 2001. It's famous for Gnaoua music, fresh fish at the port and steady Atlantic wind.",
    goodToKnow: [
      "Spring and summer winds suit kitesurfing; beginners do fine with a surf or kayak lesson.",
      "Visit a working women's argan co-op rather than roadside 'goats in trees' stops, which are often staged.",
    ],
    links: [
      { label: "UNESCO: Medina of Essaouira", url: "https://whc.unesco.org/en/list/753" },
      { label: "Wikivoyage: Essaouira", url: "https://en.wikivoyage.org/wiki/Essaouira" },
    ],
  },
];

export const GENERAL_LINKS: GuideLink[] = [
  {
    label: "US State Dept: Morocco country info (entry, safety, embassy)",
    url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Morocco.html",
  },
  { label: "Morocco's 9 UNESCO World Heritage Sites", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Morocco" },
  { label: "ONCF trains: timetables and tickets", url: "https://www.oncf-voyages.ma" },
];
