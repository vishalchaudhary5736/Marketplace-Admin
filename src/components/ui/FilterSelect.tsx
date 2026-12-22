type Option<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  className?: string;
};

export const FilterSelect = <T extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: Props<T>) => (
  <select
    aria-label={label}
    value={value}
    onChange={(e) => onChange(e.target.value as T)}
    className={`h-9 cursor-pointer rounded-lg border border-line bg-card px-2.5 text-[13px] text-fg outline-none focus:border-accent ${className}`}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
);
