"use client";

interface SegmentedProps<T extends string> {
  labelledBy: string;
  options: { value: T; label: string; title?: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Joined buttons with one pressed. Only used by the review switches. */
export function Segmented<T extends string>({ options, value, onChange, labelledBy }: SegmentedProps<T>) {
  return (
    <div className="seg" role="group" aria-labelledby={labelledBy}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          title={option.title}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
