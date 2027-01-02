// Reusable centered modal with 60% dark navy overlay, Escape/overlay close, and Motion animation
// Props: isOpen, onClose, title, icon, width, children, footer
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import {
  modalBoxVariants,
  modalOverlayVariants,
} from "../pageTransition/motionVariants";

export default function Modal({
  isOpen = false,
  onClose,
  title = "",
  icon = null,
  width = 500,
  children,
  footer = null,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) {
      if (event.key === "Escape" && onClose) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          variants={modalOverlayVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-heading/60 p-4"
        >
          <motion.div
            variants={modalBoxVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: `${width}px` }}
            className="w-full bg-surface border border-line rounded-[14px] sm:rounded-[16px] p-4 sm:p-6 shadow-xl relative max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
              <div className="flex items-center gap-2.5">
                {icon ? (
                  <span className="h-9 w-9 rounded-lg bg-primary-light/60 text-primary flex items-center justify-center shrink-0">
                    {icon}
                  </span>
                ) : null}
                <h3 className="text-[18px] sm:text-[20px] font-bold text-heading leading-tight">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-muted hover:text-heading p-1 rounded-md cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 pr-0.5 hide-scrollbar">{children}</div>

            {footer ? (
              <div className="flex items-center justify-end gap-3 mt-5 pt-3 shrink-0">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
