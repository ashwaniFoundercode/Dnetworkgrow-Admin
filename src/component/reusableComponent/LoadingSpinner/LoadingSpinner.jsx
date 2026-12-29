import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useIsMutating } from "@tanstack/react-query";
import useLoader from "../../../store/useLoader";

const SIZE_MAP = {
  sm: { box: "w-6 h-6", ring: "border-2", dot: "w-1.5 h-1.5", text: "text-xs" },
  md: { box: "w-10 h-10", ring: "border-[3px]", dot: "w-2 h-2", text: "text-sm" },
  lg: { box: "w-14 h-14", ring: "border-4", dot: "w-2.5 h-2.5", text: "text-base" },
  xl: { box: "w-18 h-18", ring: "border-4", dot: "w-3 h-3", text: "text-lg" },
};

const LoadingSpinner = ({
  show = true,
  size = "md",
  text = "Loading...",
  subText = "Please wait a moment",
  fullScreen = false,
  className = "",
  useGlobalLoader = false,
}) => {
  const shouldReduce = useReducedMotion();
  const { loadingCount } = useLoader();
  // Only count active mutations (create/update/delete) so table fetches don't block the whole screen
  const queryLoadingCount = useIsMutating();
  const isVisible = useGlobalLoader
    ? loadingCount + queryLoadingCount > 0
    : show;
  const s = SIZE_MAP[size] || SIZE_MAP.md;

  const spinnerContent = (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      whileHover={shouldReduce ? undefined : { scale: 1.03 }}
      whileTap={shouldReduce ? undefined : { scale: 0.98 }}
      className={`flex flex-col items-center justify-center gap-3 rounded-2xl bg-white/95 border border-border-soft px-6 py-5 shadow-sm select-none ${className}`}
      role="status"
      aria-live="polite"
      aria-label={text || "Loading"}
    >
      {/* Dual-ring animated spinner */}
      <div className={`relative flex items-center justify-center ${s.box}`}>
        <motion.span
          animate={shouldReduce ? undefined : { rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className={`absolute inset-0 rounded-full ${s.ring} border-primary/20 border-t-primary`}
        />
        <motion.span
          animate={shouldReduce ? undefined : { rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className={`absolute inset-1.5 rounded-full border-2 border-secondary/15 border-b-secondary`}
        />
        <motion.span
          animate={shouldReduce ? undefined : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className={`rounded-full bg-primary ${s.dot}`}
        />
      </div>

      {/* Text */}
      {(text || subText) && (
        <div className="text-center">
          {text && (
            <p className={`${s.text} font-semibold text-secondary`}>
              {text}
            </p>
          )}
          {subText && (
            <p className="text-xs text-text-muted mt-0.5">{subText}</p>
          )}
        </div>
      )}
    </motion.div>
  );

  if (fullScreen) {
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="fullscreen-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-secondary/40 backdrop-blur-sm px-4"
          >
            {spinnerContent}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {isVisible && <div key="inline-loader">{spinnerContent}</div>}
    </AnimatePresence>
  );
};

export const GlobalLoader = () => (
  <LoadingSpinner
    fullScreen
    useGlobalLoader
    text="Processing..."
    subText="Syncing with server"
    size="lg"
  />
);

export default LoadingSpinner;
