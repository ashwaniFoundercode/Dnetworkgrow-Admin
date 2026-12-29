// Reusable circular avatar with fallback initials
// Props: src, name, size (sm | md | lg | xl), className
const SIZE_CLASSES = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-[34px] w-[34px] text-[12px]",
  lg: "h-12 w-12 text-[15px]",
  xl: "h-[72px] w-[72px] text-[22px]",
};

export default function Avatar({
  src = "",
  name = "User",
  size = "md",
  className = "",
}) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClass} rounded-full object-cover shrink-0 border border-line ${className}`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-primary-light text-primary font-bold flex items-center justify-center shrink-0 ${className}`}
    >
      {initials}
    </div>
  );
}
