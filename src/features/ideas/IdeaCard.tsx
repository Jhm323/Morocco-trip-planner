import { Card } from "../../components/Card/Card";
import { ExternalLink } from "../../components/ExternalLink/ExternalLink";
import { TRAVELERS, type Idea, type Traveler, type TripDay } from "../../types";
import { IdeaActions } from "./IdeaActions";
import "./IdeaCard.css";

interface IdeaCardProps {
  idea: Idea;
  days: TripDay[];
  pinned: boolean;
  onToggleVote: (traveler: Traveler) => void;
  onRemove: () => void;
  onSchedule: (day: number | undefined) => void;
  onPin: () => void;
}

const bothLoveIt = (idea: Idea): boolean => TRAVELERS.every((traveler) => idea.votes.includes(traveler));

const VoteButtons = ({ idea, onToggleVote }: Pick<IdeaCardProps, "idea" | "onToggleVote">) => (
  <div className="idea-card__votes">
    {TRAVELERS.map((traveler) => {
      const voted = idea.votes.includes(traveler);
      return (
        <button
          key={traveler}
          type="button"
          aria-pressed={voted}
          className={`idea-card__vote${voted ? " idea-card__vote--active" : ""}`}
          onClick={() => onToggleVote(traveler)}
        >
          {voted ? "♥" : "♡"} {traveler}
        </button>
      );
    })}
  </div>
);

export const IdeaCard = ({ idea, days, pinned, onToggleVote, onRemove, onSchedule, onPin }: IdeaCardProps) => (
  <Card>
    <div className="idea-card">
      <div className="idea-card__body">
        {idea.place && <span className="idea-card__place">{idea.place}</span>}
        <p className="idea-card__title">{idea.title}</p>
        {idea.note && <p className="idea-card__note">{idea.note}</p>}
        {idea.url && (
          <p className="idea-card__link">
            <ExternalLink url={idea.url} />
          </p>
        )}
        {bothLoveIt(idea) && <p className="idea-card__match">You both want this ♥</p>}
      </div>
      <button type="button" className="idea-card__remove" aria-label={`Remove ${idea.title}`} onClick={onRemove}>
        ×
      </button>
    </div>
    <VoteButtons idea={idea} onToggleVote={onToggleVote} />
    <IdeaActions days={days} day={idea.day} pinned={pinned} onSchedule={onSchedule} onPin={onPin} />
  </Card>
);
