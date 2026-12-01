import type { SupabaseClient } from "@supabase/supabase-js";
import { useState, type FormEvent } from "react";
import { friendlyAuthError } from "./authErrors";
import "./SetPasswordForm.css";

const MIN_LENGTH = 8;

type Phase = { kind: "idle" } | { kind: "busy" } | { kind: "done" } | { kind: "error"; message: string };

interface SetPasswordFormProps {
  client: SupabaseClient;
  onClose: () => void;
}

export const SetPasswordForm = ({ client, onClose }: SetPasswordFormProps) => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });

  const tooShort = password.length > 0 && password.length < MIN_LENGTH;
  const mismatch = confirm.length > 0 && confirm !== password;
  const canSubmit = password.length >= MIN_LENGTH && password === confirm && phase.kind !== "busy";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    setPhase({ kind: "busy" });
    const { error } = await client.auth.updateUser({ password });
    if (error) console.warn("Setting password failed.", error);
    setPhase(error ? { kind: "error", message: friendlyAuthError(error) } : { kind: "done" });
  };

  if (phase.kind === "done") {
    return (
      <div className="set-password">
        <p className="set-password__message">Password saved. Use it to sign in on other devices.</p>
        <button type="button" className="set-password__close" onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  return (
    <form className="set-password" onSubmit={submit}>
      <input
        className="set-password__field"
        type="password"
        autoComplete="new-password"
        placeholder={`New password (${MIN_LENGTH}+ characters)`}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <input
        className="set-password__field"
        type="password"
        autoComplete="new-password"
        placeholder="Type it again"
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
      />
      {(tooShort || mismatch) && (
        <p className="set-password__hint">{tooShort ? `At least ${MIN_LENGTH} characters.` : "Passwords don't match."}</p>
      )}
      {phase.kind === "error" && (
        <p className="set-password__hint" role="alert">
          {phase.message}
        </p>
      )}
      <div className="set-password__actions">
        <button type="submit" className="set-password__save" disabled={!canSubmit}>
          {phase.kind === "busy" ? "Saving…" : "Save password"}
        </button>
        <button type="button" className="set-password__close" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
};
