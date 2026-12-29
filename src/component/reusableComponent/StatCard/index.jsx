// Reusable stat card with outline icon on left, label, and bold value
// Props: icon, label, value, tone (primary | secondary | success | danger)
import { motion } from "motion/react";
import { statCardVariants } from "../pageTransition/motionVariants";

const TONE_CLASSES = {
  primary: "text-primary",
  secondary: "text-secondary",
  success: "text-success",
  danger: "text-danger",
};

export default function StatCard({
  icon,
  label,
  value,
  tone = "primary",
  className = "",
}) {
  const iconColor = TONE_CLASSES[tone] || TONE_CLASSES.primary;

  return (
    <motion.div
      variants={statCardVariants}
      className={`bg-surface rounded-[8px] px-4 py-3.5 shadow-[0_2px_8px_rgba(11,16,51,0.04)] border border-line/60 flex items-center gap-3.5 min-h-[84px] ${className}`}
    >
      <div className={`shrink-0 flex items-center justify-center ${iconColor}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[13px] text-muted font-medium leading-snug truncate">
          {label}
        </p>
        <p className="text-[24px] font-bold text-heading leading-tight mt-0.5">
          {value}
        </p>
      </div>
    </motion.div>
  );
}
