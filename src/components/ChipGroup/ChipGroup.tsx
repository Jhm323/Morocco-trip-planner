import "./ChipGroup.css";

interface ChipGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  prefix?: string;
}

export const ChipGroup = <T extends string>({ label, options, value, onChange, prefix }: ChipGroupProps<T>) => (
  <div className="chip-group" role="radiogroup" aria-label={label}>
    {prefix && <span className="chip-group__prefix">{prefix}</span>}
    {options.map((option) => (
      <button
        key={option}
        type="button"
        role="radio"
        aria-checked={option === value}
        className={`chip-group__chip${option === value ? " chip-group__chip--active" : ""}`}
        onClick={() => onChange(option)}
      >
        {option}
      </button>
    ))}
  </div>
);
