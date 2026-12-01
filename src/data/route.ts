import type { Place } from "../types";
import type { LatLng } from "./geo";

export interface RouteStop {
  place: Place;
  name: string;
  days: string;
  coords: LatLng;
  labelBelow?: boolean;
}

// Coordinates are approximate town centres, good enough for an overview map.
export const ROUTE: RouteStop[] = [
  { place: "Marrakech", name: "Marrakech", days: "Days 2–4", coords: [31.6295, -7.9811] },
  { place: "High Atlas", name: "Imlil", days: "Days 5–7", coords: [31.137, -7.9194], labelBelow: true },
  { place: "Marrakech", name: "Marrakech", days: "Day 7", coords: [31.6295, -7.9811] },
  { place: "Fes", name: "Fes", days: "Days 8–10", coords: [34.064, -4.973] },
  { place: "Casablanca", name: "Casablanca", days: "Days 11–12", coords: [33.5731, -7.5898] },
  { place: "Marrakech", name: "Marrakech", days: "Days 13–14", coords: [31.6295, -7.9811] },
];

// The coast add-on isn't decided yet, so it's drawn as a dashed side trip.
export const OPTIONAL_STOP: RouteStop = {
  place: "Essaouira",
  name: "Essaouira",
  days: "Optional coast add-on",
  coords: [31.5085, -9.7595],
};

