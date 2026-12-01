import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

export type SessionState = { loading: true } | { loading: false; session: Session | null };

export const useSession = (client: SupabaseClient): SessionState => {
  const [state, setState] = useState<SessionState>({ loading: true });

  useEffect(() => {
    let active = true;
    client.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) console.warn("Could not restore sign-in.", error);
        if (active) setState({ loading: false, session: data.session });
      })
      .catch((error: unknown) => {
        console.warn("Could not restore sign-in.", error);
        if (active) setState({ loading: false, session: null });
      });
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      if (active) setState({ loading: false, session });
    });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [client]);

  return state;
};
