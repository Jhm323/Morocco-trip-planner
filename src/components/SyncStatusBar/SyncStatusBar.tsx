import type { SyncStatus } from "../../sync/useSyncedTrip";
import "./SyncStatusBar.css";

interface SyncStatusBarProps {
  status: SyncStatus;
  email: string | undefined;
  errorMessage: string | null;
  onSetPassword: () => void;
  onSignOut: () => void;
}

const LABELS: Record<SyncStatus, string> = {
  connecting: "Connecting…",
  synced: "Synced",
  saving: "Saving…",
  offline: "Offline: changes will sync later",
  error: "Can't load trip",
};

export const SyncStatusBar = ({ status, email, errorMessage, onSetPassword, onSignOut }: SyncStatusBarProps) => (
  <div className="sync-status">
    <span className={`sync-status__pill sync-status__pill--${status}`} title={errorMessage ?? undefined}>
      {LABELS[status]}
    </span>
    {email && <span className="sync-status__email">{email}</span>}
    <button type="button" className="sync-status__action" onClick={onSetPassword}>
      Set password
    </button>
    <button type="button" className="sync-status__action" onClick={onSignOut}>
      Sign out
    </button>
  </div>
);
