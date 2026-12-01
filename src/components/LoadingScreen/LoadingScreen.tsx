import "./LoadingScreen.css";

interface LoadingScreenProps {
  message: string;
  onSignOut?: () => void;
}

export const LoadingScreen = ({ message, onSignOut }: LoadingScreenProps) => (
  <main className="loading-screen" role="status">
    <div className="loading-screen__content">
      <p className="loading-screen__message">{message}</p>
      {onSignOut && (
        <button type="button" className="loading-screen__sign-out" onClick={onSignOut}>
          Sign out
        </button>
      )}
    </div>
  </main>
);
