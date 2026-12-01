import type { Dispatch } from "react";
import { ProgressBar } from "../../components/ProgressBar/ProgressBar";
import { countProgress } from "../../lib/progress";
import { ideasForDay } from "../../lib/timeline";
import type { TripAction } from "../../state/tripActions";
import type { Idea, TripDay } from "../../types";
import { DayCard } from "./DayCard";

interface ItineraryViewProps {
  days: TripDay[];
  ideas: Idea[];
  dispatch: Dispatch<TripAction>;
}

export const ItineraryView = ({ days, ideas, dispatch }: ItineraryViewProps) => {
  const bookable = days.filter((day) => day.needsBooking);
  const update = (id: string, changes: Partial<Pick<TripDay, "booked" | "confirmation">>) =>
    dispatch({ type: "day/update", id, changes });

  return (
    <section>
      <ProgressBar label="Stays and activities booked" progress={countProgress(bookable, (day) => day.booked)} />
      {days.map((day) => (
        <DayCard
          key={day.id}
          day={day}
          activities={ideasForDay(ideas, day.dayNumber)}
          onToggleBooked={() => update(day.id, { booked: !day.booked })}
          onConfirmationChange={(confirmation) => update(day.id, { confirmation })}
        />
      ))}
    </section>
  );
};
