import type { BudgetItem } from "../../types";
import { AmountInput } from "./AmountInput";
import "./BudgetRow.css";

interface BudgetRowProps {
  item: BudgetItem;
  onAmountChange: (amount: number) => void;
  onRemove: () => void;
}

export const BudgetRow = ({ item, onAmountChange, onRemove }: BudgetRowProps) => (
  <li className="budget-row">
    <span className="budget-row__label">{item.label}</span>
    <AmountInput label={item.label} value={item.amount} onCommit={onAmountChange} />
    <button type="button" className="budget-row__remove" aria-label={`Remove ${item.label}`} onClick={onRemove}>
      ×
    </button>
  </li>
);
