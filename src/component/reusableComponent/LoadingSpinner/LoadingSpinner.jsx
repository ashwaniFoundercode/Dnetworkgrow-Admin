// 3D interactive LoadingSpinner matching the Dnetworkgrow theme
// Props: show, size, text, subText, fullScreen, className, useGlobalLoader
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SIZE_MAP = {
  sm: { box: "w-10 h-10", core: "w-4 h-4", text: "text-xs" },
  md: { box: "w-16 h-16", core: "w-6 h-6", text: "text-sm" },
  lg: { box: "w-24 h-24", core: "w-9 h-9", text: "text-base" },
  xl: { box: "w-28 h-28", core: "w-11 h-11", text: "text-lg" },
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
  const isVisible = show;

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cfg = SIZE_MAP[size] || SIZE_MAP.md;

  function handleMouseMove(e) {
    if (shouldReduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -24;
    setTilt({ x: y, y: x });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  const content = (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={shouldReduce ? {} : { rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      style={{ perspective: 900, transformStyle: "preserve-3d" }}
      className={`flex flex-col items-center justify-center gap-4 select-none ${
        fullScreen
          ? "rounded-2xl border border-line bg-surface/95 px-8 py-7 shadow-[0_20px_50px_-12px_rgba(0,35,122,0.28)]"
          : ""
      } ${className}`}
    >
      {/* 3D Orbital Core */}
      <div
        className={`relative flex items-center justify-center ${cfg.box}`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Ambient Glow */}
        <motion.div
          animate={
            shouldReduce
              ? {}
              : { scale: [0.9, 1.15, 0.9], opacity: [0.35, 0.65, 0.35] }
          }
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-1 rounded-full bg-gradient-to-tr from-primary/35 via-sky/30 to-secondary/35 blur-md"
        />

        {/* Outer 3D Ring */}
        <motion.div
          animate={
            shouldReduce
              ? {}
              : { rotateZ: 360 }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          style={{ transform: "rotateX(64deg) rotateY(18deg)" }}
          className="absolute inset-0 rounded-full border-[3px] border-primary/20 border-t-primary border-r-secondary shadow-[0_0_15px_rgba(0,71,225,0.25)]"
        />

        {/* Inner Counter-Rotating 3D Ring */}
        <motion.div
          animate={
            shouldReduce
              ? {}
              : { rotateZ: -360 }
          }
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          style={{ transform: "rotateX(-64deg) rotateY(-18deg)" }}
          className="absolute inset-2 rounded-full border-[2.5px] border-sky/30 border-b-secondary border-l-primary"
        />

        {/* Center 3D Floating Gem */}
        <motion.div
          animate={
            shouldReduce
              ? {}
              : {
                  rotateY: [0, 180, 360],
                  scale: [0.95, 1.08, 0.95],
                }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className={`${cfg.core} rounded-xl bg-gradient-to-br from-primary-dark via-primary to-sky shadow-[0_8px_20px_rgba(0,71,225,0.4)] flex items-center justify-center`}
        >
          <span className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_#ff8a1f]" />
        </motion.div>
      </div>

      {/* Text */}
      {(text || subText) && (
        <div className="text-center space-y-0.5">
          {text ? (
            <p className={`${cfg.text} font-bold tracking-wide text-heading`}>
              {text}
            </p>
          ) : null}
          {subText ? (
            <p className="text-[12px] font-medium text-muted">{subText}</p>
          ) : null}
        </div>
      )}
    </motion.div>
  );

  return (
    <AnimatePresence>
      {isVisible ? (
        fullScreen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-heading/45 backdrop-blur-sm px-4"
          >
            {content}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center"
          >
            {content}
          </motion.div>
        )
      ) : null}
    </AnimatePresence>
  );
};

export default LoadingSpinner;
