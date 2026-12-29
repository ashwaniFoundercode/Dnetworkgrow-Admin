// Wraps page content with consistent fade + slide-up transition
// Props: children, className
import { motion } from "motion/react";
import { pageVariants } from "./motionVariants";

export default function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}
