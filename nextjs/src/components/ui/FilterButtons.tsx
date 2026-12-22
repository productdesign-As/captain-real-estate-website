"use client";

interface FilterButtonsProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** "Show projects" filters on the broker dashboard and in Project Admin. */
export function FilterButtons<T extends string>({ options, value, onChange }: FilterButtonsProps<T>) {
  return (
    <div className="filters" role="group" aria-label="Show projects">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
