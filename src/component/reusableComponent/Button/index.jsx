// Reusable button component used for every button in the app
// Props: variant, size, icon, fullWidth, type, onClick, disabled, children, className
import { motion } from "motion/react";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-white hover:bg-primary/90 border border-primary shadow-xs",
  outline:
    "bg-surface text-primary border border-primary hover:bg-primary-light/40",
  neutralOutline:
    "bg-surface text-heading border border-line hover:bg-page/60",
  dangerOutline:
    "bg-surface text-danger border border-danger/60 hover:bg-danger-bg/50",
  successOutline:
    "bg-surface text-success border border-success/60 hover:bg-success-bg/50",
  iconEdit:
    "bg-primary-light/50 text-primary border border-primary/25 hover:bg-primary-light",
  iconDelete:
    "bg-danger-bg/60 text-danger border border-danger/25 hover:bg-danger-bg",
  iconView:
    "bg-primary-light/50 text-primary border border-primary/25 hover:bg-primary-light",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-[12px] rounded-md gap-1.5",
  md: "h-9 px-4 text-[13px] rounded-md gap-2",
  lg: "h-[52px] px-5 text-[15px] rounded-lg gap-2",
  icon: "h-8 w-8 p-0 rounded-md justify-center",
};

export default function Button({
  variant = "primary",
  size = "md",
  icon = null,
  fullWidth = false,
  type = "button",
  onClick,
  disabled = false,
  children,
  className = "",
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const isIconOnly =
    variant === "iconEdit" || variant === "iconDelete" || variant === "iconView";
  const sizeClass = isIconOnly
    ? SIZE_CLASSES.icon
    : SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className={`inline-flex items-center justify-center font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClass} ${sizeClass} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
      {children}
    </motion.button>
  );
}
