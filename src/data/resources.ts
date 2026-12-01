import type { GuideLink } from "./regionGuides";

export interface ResourceGroup {
  title: string;
  links: GuideLink[];
}

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    title: "Guidebooks and reading",
    links: [
      {
        label: "Lonely Planet Morocco",
        url: "https://www.lonelyplanet.com/morocco",
        note: "Practical logistics and easy-to-use city maps.",
      },
      {
        label: "Rough Guide: Morocco",
        url: "https://www.roughguides.com/destinations/africa/morocco/",
        note: "Deeper cultural context; strong High Atlas section.",
      },
      {
        label: "Culture Smart! Morocco (Jillian C. York)",
        url: "https://www.ipgbook.com/morocco---culture-smart--products-9781787023048.php",
        note: "Short read on customs, etiquette and bargaining.",
      },
      {
        label: "Wild Guide Morocco (2025)",
        url: "https://wildthingspublishing.com/product/wild-guide-morocco/",
        note: "Hundreds of hidden waterfalls, gorges and beaches. PDF has Google Maps links.",
      },
      {
        label: "The Mountains Look on Marrakech (Hamish Brown)",
        url: "https://www.whittlespublishing.com/The_Mountains_Look_on_Marrakech",
        note: "A 900-mile walk along the Atlas. Good pre-trip reading.",
      },
    ],
  },
  {
    title: "Trek operators to compare",
    links: [
      {
        label: "Explore-Share",
        url: "https://www.explore-share.com/trip/hiking-atlas-mountains-morocco/",
        note: "Books certified local guides directly. Has 1- and 3-day Imlil trips.",
      },
      {
        label: "The Natural Adventure (via TourHub)",
        url: "https://www.tourhub.co/tour/the-natural-adventure/mount-toubkal-classic-climb/713",
        note: "Private trips with clear day-by-day routes and walking times.",
      },
      {
        label: "Exodus: Hike Morocco's Atlas Mountains",
        url: "https://www.exodus.co.uk/trips/morocco-holidays/walking/hike-moroccos-atlas-mountains/tmp",
        note: "8-day group trip, so too long for your plan. Useful for route ideas.",
      },
      {
        label: "Intrepid: Premium Hiking and Trekking in Morocco",
        url: "https://www.intrepidtravel.com/us/morocco/premium-hiking-and-trekking-morocco-174093",
        note: "Full group holiday, but its Sidi Chamharouch hike is a good model for a day.",
      },
    ],
  },
  {
    title: "Booking day activities",
    links: [
      {
        label: "TourRadar: 3-day High Atlas tours",
        url: "https://www.tourradar.com/t/342265",
        note: "Compare 3-day treks by rating, group size and price.",
      },
      {
        label: "Tripadvisor: Marrakech hammams",
        url: "https://www.tripadvisor.com/Attraction_Review-g293734-d23401169-Reviews-Le_Bain_De_Kasbah_Marrakech-Marrakech_Marrakech_Safi.html",
        note: "Recent reviews help separate good hammams from tourist traps.",
      },
      {
        label: "Starry Morocco Tours",
        url: "https://magpie.travel/companies/starry-morocco-tours1",
        note: "Marrakech-based; all tours private. Good for custom day trips.",
      },
    ],
  },
];
