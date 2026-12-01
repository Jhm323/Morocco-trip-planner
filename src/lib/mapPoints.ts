import type { NamedPoint } from "../data/geo";
import type { RouteStop } from "../data/route";
import type { Idea } from "../types";
import { resolveCoords } from "./timeline";

export interface LocatedIdea {
  idea: Idea;
  location: NamedPoint;
}

const locationName = (idea: Idea, locations: Record<string, NamedPoint>): string =>
  locations[idea.id]?.name ?? idea.place ?? "Your pin";

export const locateIdeas = (ideas: Idea[], locations: Record<string, NamedPoint>): LocatedIdea[] =>
  ideas.flatMap((idea) => {
    const coords = resolveCoords(idea, locations);
    return coords ? [{ idea, location: { name: locationName(idea, locations), coords } }] : [];
  });

// The route revisits Marrakech; merge repeat visits into one marker with combined day labels.
export const uniqueStops = (route: RouteStop[]): RouteStop[] => {
  const byName = new Map<string, RouteStop>();
  for (const stop of route) {
    const existing = byName.get(stop.name);
    byName.set(stop.name, existing ? { ...existing, days: `${existing.days}, ${stop.days}` } : stop);
  }
  return [...byName.values()];
};
