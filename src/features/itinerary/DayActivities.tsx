import type { Idea } from "../../types";
import "./DayActivities.css";

export const DayActivities = ({ ideas }: { ideas: Idea[] }) => {
  if (ideas.length === 0) return null;
  return (
    <div className="day-activities">
      <span className="day-activities__label">Activities</span>
      <ul className="day-activities__list">
        {ideas.map((idea) => (
          <li key={idea.id} className="day-activities__item">
            {idea.title}
          </li>
        ))}
      </ul>
    </div>
  );
};
