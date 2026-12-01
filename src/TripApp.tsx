import { useState, type ReactNode } from "react";
import { Tabs, type TabOption } from "./components/Tabs/Tabs";
import { TripHeader } from "./components/TripHeader/TripHeader";
import { BudgetView } from "./features/budget/BudgetView";
import { ExploreView } from "./features/explore/ExploreView";
import { IdeasView } from "./features/ideas/IdeasView";
import { ItineraryView } from "./features/itinerary/ItineraryView";
import { TodoView } from "./features/todos/TodoView";
import type { TripAction } from "./state/tripActions";
import type { TripState } from "./types";
import "./TripApp.css";

type TabId = "itinerary" | "todos" | "budget" | "ideas" | "explore";

const TABS: TabOption<TabId>[] = [
  { id: "itinerary", label: "Days" },
  { id: "todos", label: "To-do" },
  { id: "budget", label: "Budget" },
  { id: "ideas", label: "Ideas" },
  { id: "explore", label: "Explore" },
];

interface TripAppProps {
  state: TripState;
  dispatch: (action: TripAction) => void;
  banner?: ReactNode;
}

export const TripApp = ({ state, dispatch, banner }: TripAppProps) => {
  const [tab, setTab] = useState<TabId>("itinerary");
  const [placingId, setPlacingId] = useState<string | null>(null);

  const startPlacing = (ideaId: string) => {
    setPlacingId(ideaId);
    setTab("explore");
  };

  return (
    <div className="app">
      <TripHeader startDate={state.startDate} endDate={state.days.at(-1)?.date} />
      {banner}
      <Tabs options={TABS} active={tab} onChange={setTab} />
      <main className="app__content">
        {tab === "itinerary" && <ItineraryView days={state.days} ideas={state.ideas} dispatch={dispatch} />}
        {tab === "todos" && <TodoView todos={state.todos} dispatch={dispatch} />}
        {tab === "budget" && <BudgetView items={state.budget} target={state.budgetTarget} dispatch={dispatch} />}
        {tab === "ideas" && (
          <IdeasView ideas={state.ideas} days={state.days} dispatch={dispatch} onPin={startPlacing} />
        )}
        {tab === "explore" && (
          <ExploreView
            ideas={state.ideas}
            days={state.days}
            dispatch={dispatch}
            placingId={placingId}
            onPlacingChange={setPlacingId}
          />
        )}
      </main>
    </div>
  );
};
