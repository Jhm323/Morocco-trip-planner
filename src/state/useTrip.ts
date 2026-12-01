import { useEffect, useReducer, useState } from "react";
import { loadTrip, saveTrip } from "../storage/tripStorage";
import { tripReducer } from "./tripReducer";

export const useTrip = () => {
  const [state, dispatch] = useReducer(tripReducer, undefined, loadTrip);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    setSaveFailed(!saveTrip(state));
  }, [state]);

  return { state, dispatch, saveFailed };
};
