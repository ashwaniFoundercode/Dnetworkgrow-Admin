// MotionWrapper: Centralized animation presets using motion/react.
// Keeps all section, card, and page animations consistent across every page.
import { motion } from "motion/react";

const defaultViewport = { once: true, amount: 0.15 };
const defaultTransition = { duration: 0.45, ease: "easeOut" };

export const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={defaultViewport}
    transition={{ ...defaultTransition, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={defaultViewport}
    transition={{ ...defaultTransition, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SlideLeft = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={defaultViewport}
    transition={{ ...defaultTransition, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const SlideRight = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={defaultViewport}
    transition={{ ...defaultTransition, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

// Wrap a group of cards in StaggerContainer and each card in StaggerItem -> they appear one by one.
export const StaggerContainer = ({ children, className = "" }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={defaultViewport}
    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = "" }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 18 },
      visible: { opacity: 1, y: 0, transition: defaultTransition },
    }}
    whileHover={{ y: -3 }}
    className={className}
  >
    {children}
  </motion.div>
);
