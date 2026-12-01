import { useState, type Dispatch } from "react";
import { ChipGroup } from "../../components/ChipGroup/ChipGroup";
import type { LatLng } from "../../data/geo";
import { IDEA_LOCATIONS } from "../../data/ideaLocations";
import { GENERAL_LINKS, REGION_GUIDES } from "../../data/regionGuides";
import { RESOURCE_GROUPS } from "../../data/resources";
import type { PlaceFilter } from "../../lib/ideas";
import { buildTimeline } from "../../lib/timeline";
import type { TripAction } from "../../state/tripActions";
import { PLACES, type Idea, type TripDay } from "../../types";
import { ActivityTimeline } from "./ActivityTimeline";
import { PlacingBanner } from "./PlacingBanner";
import { RegionGuideCard } from "./RegionGuideCard";
import { ResourcesCard } from "./ResourcesCard";
import { TripMap } from "./TripMap";
import "./ExploreView.css";

interface ExploreViewProps {
  ideas: Idea[];
  days: TripDay[];
  dispatch: Dispatch<TripAction>;
  placingId: string | null;
  onPlacingChange: (ideaId: string | null) => void;
}

const PLACE_FILTERS: readonly PlaceFilter[] = ["All", ...PLACES];

export const ExploreView = ({ ideas, days, dispatch, placingId, onPlacingChange }: ExploreViewProps) => {
  const [place, setPlace] = useState<PlaceFilter>("All");
  const timeline = buildTimeline(ideas, days, IDEA_LOCATIONS);
  const placingIdea = ideas.find((idea) => idea.id === placingId);
  const guides = REGION_GUIDES.filter((guide) => place === "All" || guide.place === place);
  const countIdeas = (target: string) => ideas.filter((idea) => idea.place === target).length;

  const placePin = (coords: LatLng) => {
    if (!placingIdea) return;
    dispatch({ type: "idea/setLocation", id: placingIdea.id, coords });
    onPlacingChange(null);
  };

  return (
    <section>
      {placingIdea && <PlacingBanner title={placingIdea.title} onCancel={() => onPlacingChange(null)} />}
      <TripMap
        ideas={ideas}
        timeline={timeline}
        placing={Boolean(placingIdea)}
        onPlace={placePin}
        onMovePin={(id, coords) => dispatch({ type: "idea/setLocation", id, coords })}
        onSelectPlace={setPlace}
      />
      <ActivityTimeline timeline={timeline} onPin={onPlacingChange} />
      <p className="explore-view__hint">Tap a city on the map to read about it.</p>
      <ChipGroup label="Region" options={PLACE_FILTERS} value={place} onChange={setPlace} />
      {guides.map((guide) => (
        <RegionGuideCard key={guide.place} guide={guide} ideaCount={countIdeas(guide.place)} />
      ))}
      <h2 className="explore-view__section">Plan and read</h2>
      {RESOURCE_GROUPS.map((group) => (
        <ResourcesCard key={group.title} group={group} />
      ))}
      <ResourcesCard group={{ title: "Before you go", links: GENERAL_LINKS }} />
    </section>
  );
};
