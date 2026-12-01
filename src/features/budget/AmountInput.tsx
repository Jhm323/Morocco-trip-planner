import { useEffect, useState } from "react";
import { parseAmount } from "../../lib/budget";
import "./AmountInput.css";

interface AmountInputProps {
  value: number;
  label: string;
  onCommit: (amount: number) => void;
}

// Keeps a local draft so typing "1,2" doesn't fight the formatter; commits on blur.
export const AmountInput = ({ value, label, onCommit }: AmountInputProps) => {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);

  const commit = () => {
    const amount = parseAmount(draft);
    if (amount === null) {
      setDraft(String(value));
      return;
    }
    onCommit(amount);
  };

  return (
    <span className="amount-input">
      <span className="amount-input__symbol">$</span>
      <input
        className="amount-input__field"
        inputMode="numeric"
        aria-label={label}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
      />
    </span>
  );
};
