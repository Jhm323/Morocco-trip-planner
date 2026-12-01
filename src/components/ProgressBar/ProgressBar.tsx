import type { Progress } from "../../lib/progress";
import "./ProgressBar.css";

interface ProgressBarProps {
  progress: Progress;
  label: string;
}

export const ProgressBar = ({ progress, label }: ProgressBarProps) => {
  const percent = progress.total === 0 ? 0 : Math.round((progress.done / progress.total) * 100);
  return (
    <div className="progress-bar">
      <div className="progress-bar__label">
        {label}: {progress.done} of {progress.total}
      </div>
      <div className="progress-bar__track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};
