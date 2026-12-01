import { useState, type FormEvent } from "react";
import { parseAmount } from "../../lib/budget";
import "./AddBudgetItemForm.css";

interface AddBudgetItemFormProps {
  onAdd: (label: string, amount: number) => void;
}

export const AddBudgetItemForm = ({ onAdd }: AddBudgetItemFormProps) => {
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const parsed = parseAmount(amount);
  const valid = label.trim() !== "" && parsed !== null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!valid) return;
    onAdd(label.trim(), parsed);
    setLabel("");
    setAmount("");
  };

  return (
    <form className="add-budget-item" onSubmit={submit}>
      <input
        className="add-budget-item__field add-budget-item__field--label"
        placeholder="New line item"
        value={label}
        maxLength={80}
        onChange={(event) => setLabel(event.target.value)}
      />
      <input
        className="add-budget-item__field add-budget-item__field--amount"
        placeholder="$"
        inputMode="numeric"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />
      <button type="submit" className="add-budget-item__submit" disabled={!valid}>
        Add
      </button>
    </form>
  );
};
