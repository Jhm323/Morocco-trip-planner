import { useState, type Dispatch } from "react";
import { ChipGroup } from "../../components/ChipGroup/ChipGroup";
import { IDEA_LOCATIONS } from "../../data/ideaLocations";
import { filterByPlace, rankIdeas, type PlaceFilter } from "../../lib/ideas";
import { resolveCoords } from "../../lib/timeline";
import { addIdea } from "../../state/actionCreators";
import type { TripAction } from "../../state/tripActions";
import { PLACES, TRAVELERS, type Idea, type Traveler, type TripDay } from "../../types";
import { AddIdeaForm } from "./AddIdeaForm";
import { IdeaCard } from "./IdeaCard";

interface IdeasViewProps {
  ideas: Idea[];
  days: TripDay[];
  dispatch: Dispatch<TripAction>;
  onPin: (ideaId: string) => void;
}

const PLACE_FILTERS: readonly PlaceFilter[] = ["All", ...PLACES];

export const IdeasView = ({ ideas, days, dispatch, onPin }: IdeasViewProps) => {
  const [me, setMe] = useState<Traveler>(TRAVELERS[0]);
  const [place, setPlace] = useState<PlaceFilter>("All");
  const visible = rankIdeas(filterByPlace(ideas, place));

  return (
    <section>
      <ChipGroup label="Who's planning?" prefix="I'm" options={TRAVELERS} value={me} onChange={setMe} />
      <AddIdeaForm addedBy={me} onAdd={(idea) => dispatch(addIdea(idea))} />
      <ChipGroup label="Filter by place" options={PLACE_FILTERS} value={place} onChange={setPlace} />
      {visible.map((idea) => (
        <IdeaCard
          key={idea.id}
          idea={idea}
          days={days}
          pinned={Boolean(resolveCoords(idea, IDEA_LOCATIONS))}
          onSchedule={(day) => dispatch({ type: "idea/schedule", id: idea.id, day })}
          onPin={() => onPin(idea.id)}
          onToggleVote={(traveler) =>
            dispatch({ type: "idea/setVote", id: idea.id, traveler, voted: !idea.votes.includes(traveler) })
          }
          onRemove={() => dispatch({ type: "idea/remove", id: idea.id })}
        />
      ))}
    </section>
  );
};
