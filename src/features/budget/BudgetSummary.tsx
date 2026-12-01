import { formatUsd } from "../../lib/budget";
import { AmountInput } from "./AmountInput";
import "./BudgetSummary.css";

interface BudgetSummaryProps {
  total: number;
  target: number;
  onTargetChange: (amount: number) => void;
}

export const BudgetSummary = ({ total, target, onTargetChange }: BudgetSummaryProps) => {
  const remaining = target - total;
  const over = remaining < 0;
  return (
    <div className="budget-summary">
      <div className="budget-summary__stat">
        <span className="budget-summary__label">Planned</span>
        <span className="budget-summary__value">{formatUsd(total)}</span>
      </div>
      <div className="budget-summary__stat">
        <span className="budget-summary__label">Budget</span>
        <AmountInput label="Total budget" value={target} onCommit={onTargetChange} />
      </div>
      <div className="budget-summary__stat">
        <span className="budget-summary__label">{over ? "Over by" : "Left"}</span>
        <span className={`budget-summary__value${over ? " budget-summary__value--over" : ""}`}>
          {formatUsd(Math.abs(remaining))}
        </span>
      </div>
    </div>
  );
};
