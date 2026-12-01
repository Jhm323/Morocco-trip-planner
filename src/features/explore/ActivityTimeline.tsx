import { Card } from "../../components/Card/Card";
import { formatDay } from "../../lib/dates";
import { groupBy } from "../../lib/progress";
import type { TimelineEntry } from "../../lib/timeline";
import "./ActivityTimeline.css";

interface ActivityTimelineProps {
  timeline: TimelineEntry[];
  onPin: (ideaId: string) => void;
}

const TimelineRow = ({ entry, onPin }: { entry: TimelineEntry; onPin: () => void }) => (
  <li className="activity-timeline__row">
    <span className="activity-timeline__order">{entry.order}</span>
    <span className="activity-timeline__title">{entry.idea.title}</span>
    {!entry.coords && (
      <button type="button" className="activity-timeline__pin" onClick={onPin}>
        📍 Pin it
      </button>
    )}
  </li>
);

export const ActivityTimeline = ({ timeline, onPin }: ActivityTimelineProps) => (
  <Card>
    <h2 className="activity-timeline__heading">Activity timeline</h2>
    {timeline.length === 0 ? (
      <p className="activity-timeline__empty">
        Nothing scheduled yet. In the Ideas tab, pick a day for an activity and it'll appear here and on the map.
      </p>
    ) : (
      [...groupBy(timeline, (entry) => entry.day.id)].map(([dayId, entries]) => {
        const day = entries[0]?.day;
        if (!day) return null;
        return (
          <section key={dayId} className="activity-timeline__day">
            <h3 className="activity-timeline__day-label">
              Day {day.dayNumber} · {formatDay(day.date)} · {day.where}
            </h3>
            <ol className="activity-timeline__list">
              {entries.map((entry) => (
                <TimelineRow key={entry.idea.id} entry={entry} onPin={() => onPin(entry.idea.id)} />
              ))}
            </ol>
          </section>
        );
      })
    )}
  </Card>
);
