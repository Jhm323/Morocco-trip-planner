import type { TripDay } from "../../types";
import "./IdeaActions.css";

interface IdeaActionsProps {
  days: TripDay[];
  day: number | undefined;
  pinned: boolean;
  onSchedule: (day: number | undefined) => void;
  onPin: () => void;
}

const parseDay = (value: string): number | undefined => {
  const day = Number(value);
  return Number.isInteger(day) && day > 0 ? day : undefined;
};

export const IdeaActions = ({ days, day, pinned, onSchedule, onPin }: IdeaActionsProps) => (
  <div className="idea-actions">
    <select
      className="idea-actions__day"
      aria-label="Schedule for day"
      value={day ?? ""}
      onChange={(event) => onSchedule(parseDay(event.target.value))}
    >
      <option value="">Not scheduled</option>
      {days.map((option) => (
        <option key={option.id} value={option.dayNumber}>
          Day {option.dayNumber} · {option.where}
        </option>
      ))}
    </select>
    <button type="button" className="idea-actions__pin" onClick={onPin}>
      📍 {pinned ? "Move pin" : "Pin on map"}
    </button>
  </div>
);
