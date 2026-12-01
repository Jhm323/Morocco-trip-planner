import "./Tabs.css";

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  active: T;
  onChange: (id: T) => void;
}

export const Tabs = <T extends string>({ options, active, onChange }: TabsProps<T>) => (
  <nav className="tabs" role="tablist">
    {options.map((option) => (
      <button
        key={option.id}
        type="button"
        role="tab"
        aria-selected={option.id === active}
        className={`tabs__tab${option.id === active ? " tabs__tab--active" : ""}`}
        onClick={() => onChange(option.id)}
      >
        {option.label}
      </button>
    ))}
  </nav>
);
