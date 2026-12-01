import { SaveWarning } from "./components/SaveWarning/SaveWarning";
import { SyncedApp } from "./SyncedApp";
import { useTrip } from "./state/useTrip";
import { supabase } from "./sync/supabaseClient";
import { TripApp } from "./TripApp";

// Without Supabase configured, the app keeps data on this device only.
const LocalApp = () => {
  const { state, dispatch, saveFailed } = useTrip();
  return <TripApp state={state} dispatch={dispatch} banner={saveFailed ? <SaveWarning /> : null} />;
};

export const App = () => (supabase ? <SyncedApp client={supabase} /> : <LocalApp />);
