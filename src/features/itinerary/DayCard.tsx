import { useState } from "react";
import { Card } from "../../components/Card/Card";
import { DraftInput } from "../../components/DraftInput/DraftInput";
import { formatDay } from "../../lib/dates";
import type { Idea, TripDay } from "../../types";
import { DayActivities } from "./DayActivities";
import "./DayCard.css";

interface DayCardProps {
  day: TripDay;
  activities: Idea[];
  onToggleBooked: () => void;
  onConfirmationChange: (confirmation: string) => void;
}

const DayDetail = ({ label, value }: { label: string; value: string }) => (
  <div className="day-card__detail">
    <dt className="day-card__detail-label">{label}</dt>
    <dd className="day-card__detail-value">{value}</dd>
  </div>
);

const BookingControls = ({ day, onToggleBooked, onConfirmationChange }: DayCardProps) => (
  <div className="day-card__booking">
    <label className="day-card__booked">
      <input type="checkbox" checked={day.booked} onChange={onToggleBooked} />
      Booked
    </label>
    <DraftInput
      className="day-card__confirmation"
      placeholder="Confirmation # or notes"
      maxLength={200}
      value={day.confirmation}
      onCommit={onConfirmationChange}
    />
  </div>
);

export const DayCard = (props: DayCardProps) => {
  const { day } = props;
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <button type="button" className="day-card__summary" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="day-card__number">{day.dayNumber}</span>
        <span className="day-card__heading">
          <span className="day-card__date">{formatDay(day.date)}</span>
          <span className="day-card__where">{day.where}</span>
        </span>
        {day.needsBooking && (
          <span className={`day-card__badge${day.booked ? " day-card__badge--booked" : ""}`}>
            {day.booked ? "Booked" : "To book"}
          </span>
        )}
      </button>
      <p className="day-card__plan">{day.plan}</p>
      <DayActivities ideas={props.activities} />
      {open && (
        <dl className="day-card__details">
          <DayDetail label="Stay" value={day.lodging} />
          <DayDetail label="Getting there" value={day.gettingThere} />
          <DayDetail label="Notes" value={day.tips} />
        </dl>
      )}
      {day.needsBooking && <BookingControls {...props} />}
    </Card>
  );
};
