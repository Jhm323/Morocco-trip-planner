import type { Session, SupabaseClient } from "@supabase/supabase-js";
import { useState } from "react";
import { SetPasswordForm } from "./auth/SetPasswordForm";
import { SignInScreen } from "./auth/SignInScreen";
import { useSession } from "./auth/useSession";
import { LoadingScreen } from "./components/LoadingScreen/LoadingScreen";
import { SyncStatusBar } from "./components/SyncStatusBar/SyncStatusBar";
import { clearSyncCache } from "./sync/syncCache";
import { useSyncedTrip } from "./sync/useSyncedTrip";
import { TripApp } from "./TripApp";

const signOut = async (client: SupabaseClient) => {
  const { error } = await client.auth.signOut();
  if (error) console.warn("Sign-out failed.", error);
  clearSyncCache();
};

const SharedTrip = ({ client, session }: { client: SupabaseClient; session: Session }) => {
  const { state, dispatch, status, errorMessage } = useSyncedTrip(client);
  const [settingPassword, setSettingPassword] = useState(false);
  if (!state) {
    // Offer a way out when loading fails, e.g. signed in with an email that isn't on the trip.
    const onSignOut = errorMessage ? () => void signOut(client) : undefined;
    return <LoadingScreen message={errorMessage ?? "Loading your trip…"} onSignOut={onSignOut} />;
  }

  const statusBar = (
    <>
      <SyncStatusBar
        status={status}
        email={session.user.email}
        errorMessage={errorMessage}
        onSetPassword={() => setSettingPassword(true)}
        onSignOut={() => void signOut(client)}
      />
      {settingPassword && <SetPasswordForm client={client} onClose={() => setSettingPassword(false)} />}
    </>
  );
  return <TripApp state={state} dispatch={dispatch} banner={statusBar} />;
};

export const SyncedApp = ({ client }: { client: SupabaseClient }) => {
  const auth = useSession(client);
  if (auth.loading) return <LoadingScreen message="Loading…" />;
  if (!auth.session) return <SignInScreen client={client} />;
  return <SharedTrip client={client} session={auth.session} />;
};
