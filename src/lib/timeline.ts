import type { LatLng, NamedPoint } from "../data/geo";
import type { Idea, TripDay } from "../types";

export interface TimelineEntry {
  idea: Idea;
  day: TripDay;
  order: number;
  coords: LatLng | undefined;
}

// A user-dropped pin wins over the seeded spot.
export const resolveCoords = (idea: Idea, locations: Record<string, NamedPoint>): LatLng | undefined =>
  idea.coords ?? locations[idea.id]?.coords;

export const ideasForDay = (ideas: Idea[], dayNumber: number): Idea[] =>
  ideas.filter((idea) => idea.day === dayNumber);

// Scheduled ideas in trip order, numbered 1..n. Within a day, list order is kept.
export const buildTimeline = (
  ideas: Idea[],
  days: TripDay[],
  locations: Record<string, NamedPoint>,
): TimelineEntry[] => {
  const scheduled = days.flatMap((day) =>
    ideasForDay(ideas, day.dayNumber).map((idea) => ({ idea, day, coords: resolveCoords(idea, locations) })),
  );
  return scheduled.map((entry, index) => ({ ...entry, order: index + 1 }));
};

export const timelinePath = (entries: TimelineEntry[]): LatLng[] =>
  entries.flatMap((entry) => (entry.coords ? [entry.coords] : []));
