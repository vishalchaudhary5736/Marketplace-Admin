import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Search",
}: Props) => (
  <div className="flex h-9 w-full items-center sm:w-80 gap-2 rounded-lg border border-line bg-card px-3 text-muted focus-within:border-accent">
    <Search size={15} />
    <input
      type="search"
      aria-label={placeholder}
      value={value}
      maxLength={40}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="min-w-0 grow bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
    />
  </div>
);
