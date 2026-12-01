import { TRAVELER_NAMES, TRIP_TITLE } from "../../config/tripConfig";
import { daysUntil, formatDateRange } from "../../lib/dates";
import "./TripHeader.css";

interface TripHeaderProps {
  startDate: string;
  endDate: string | undefined;
}

const countdownText = (days: number): string => {
  if (days > 1) return `${days} days to go`;
  if (days === 1) return "Tomorrow!";
  if (days === 0) return "Today's the day!";
  return "Bon voyage";
};

export const TripHeader = ({ startDate, endDate }: TripHeaderProps) => (
  <header className="trip-header">
    <p className="trip-header__eyebrow">{TRAVELER_NAMES.join(" & ")}</p>
    <h1 className="trip-header__title">{TRIP_TITLE}</h1>
    {endDate && <p className="trip-header__meta">{formatDateRange(startDate, endDate)}</p>}
    <p className="trip-header__countdown">{countdownText(daysUntil(startDate))}</p>
  </header>
);
