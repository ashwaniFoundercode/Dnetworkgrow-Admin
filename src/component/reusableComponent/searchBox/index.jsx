// Reusable search input with Search icon, 36px height, 13px text
// Props: value, onChange, placeholder, className
import { Search } from "lucide-react";

export default function SearchBox({
  value = "",
  onChange,
  placeholder = "Search...",
  className = "",
}) {
  return (
    <div
      className={`flex items-center h-9 rounded-md border border-line bg-surface px-3 gap-2 focus-within:border-primary ${className}`}
    >
      <Search size={15} className="text-muted shrink-0" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent text-[13px] text-heading placeholder:text-muted/75 outline-none"
      />
    </div>
  );
}
