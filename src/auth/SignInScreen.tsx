import type { SupabaseClient } from "@supabase/supabase-js";
import { useState, type FormEvent } from "react";
import { TRAVELER_NAMES, TRIP_TITLE } from "../config/tripConfig";
import { friendlyAuthError } from "./authErrors";
import "./SignInScreen.css";

type Phase =
  | { kind: "idle" }
  | { kind: "busy" }
  | { kind: "linkSent"; email: string }
  | { kind: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SignInScreen = ({ client }: { client: SupabaseClient }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });

  const normalizedEmail = email.trim().toLowerCase();
  const emailValid = EMAIL_PATTERN.test(normalizedEmail);
  const busy = phase.kind === "busy";

  // On success, useSession picks up the new session and the trip loads.
  const signInWithPassword = async (event: FormEvent) => {
    event.preventDefault();
    if (!emailValid || !password) return;
    setPhase({ kind: "busy" });
    const { error } = await client.auth.signInWithPassword({ email: normalizedEmail, password });
    if (error) {
      console.warn("Password sign-in failed.", error);
      setPhase({ kind: "error", message: friendlyAuthError(error) });
    }
  };

  const sendLink = async () => {
    if (!emailValid) return;
    setPhase({ kind: "busy" });
    const { error } = await client.auth.signInWithOtp({
      email: normalizedEmail,
      options: { emailRedirectTo: window.location.origin, shouldCreateUser: false },
    });
    if (error) console.warn("Email link failed.", error);
    setPhase(error ? { kind: "error", message: friendlyAuthError(error) } : { kind: "linkSent", email: normalizedEmail });
  };

  return (
    <main className="sign-in">
      <p className="sign-in__eyebrow">{TRAVELER_NAMES.join(" & ")}</p>
      <h1 className="sign-in__title">{TRIP_TITLE}</h1>
      {phase.kind === "linkSent" ? (
        <p className="sign-in__message">
          Check <strong>{phase.email}</strong> for a sign-in link. Open it on this device.
        </p>
      ) : (
        <form className="sign-in__form" onSubmit={signInWithPassword}>
          <label className="sign-in__label" htmlFor="sign-in-email">
            Email
          </label>
          <input
            id="sign-in-email"
            className="sign-in__field"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <label className="sign-in__label" htmlFor="sign-in-password">
            Password
          </label>
          <input
            id="sign-in-password"
            className="sign-in__field"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="submit" className="sign-in__submit" disabled={!emailValid || !password || busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <button type="button" className="sign-in__link" disabled={!emailValid || busy} onClick={() => void sendLink()}>
            Forgot password? Email me a sign-in link
          </button>
          {phase.kind === "error" && (
            <p className="sign-in__error" role="alert">
              {phase.message}
            </p>
          )}
        </form>
      )}
    </main>
  );
};
