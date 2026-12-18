type Option = { value: string; label: string };

type Props = {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
};

export const FilterSelect = ({
  label,
  value,
  options,
  onChange,
  className = "",
}: Props) => (
  <select
    aria-label={label}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={`h-9 cursor-pointer rounded-lg border border-line bg-card px-2.5 text-[13px] text-fg outline-none focus:border-accent ${className}`}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
);
