// MediaGrid: Grid of image cards with copy-path and delete buttons.
import { AnimatePresence, motion } from "motion/react";
import DynamicIcon from "../reusableComponent/DynamicIcon";
import EmptyState from "../reusableComponent/EmptyState";
import { showSuccessToast } from "../reusableComponent/toastMessage/toast";

const MediaGrid = ({ files, onDelete }) => {
  const copyPath = async (path) => {
    try {
      await navigator.clipboard.writeText(path);
      showSuccessToast("Path copied. Paste it in the image field of a form.");
    } catch {
      showSuccessToast(path);
    }
  };

  if (files.length === 0) return <EmptyState icon="Image" message="No images in this folder." />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-3 gap-4 p-4">
      <AnimatePresence>
        {files.map((file, index) => (
          <motion.div
            key={file.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, delay: index * 0.03 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-border-soft overflow-hidden bg-white"
          >
            <div className="aspect-video bg-gray-100">
              <img src={file.url} alt={file.name} className="w-full h-full object-cover md:object-full" />
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-secondary truncate" title={file.name}>{file.name}</p>
              <p className="text-xs text-text-muted">
                {file.folder} • {file.size_kb} KB
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => copyPath(file.path)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-light text-primary text-xs font-semibold py-1.5 hover:bg-border-soft cursor-pointer"
                >
                  <DynamicIcon name="Copy" className="w-3.5 h-3.5" /> Copy Path
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(file)}
                  aria-label="Delete image"
                  className="w-8 h-8 rounded-lg text-danger hover:bg-danger-light flex items-center justify-center cursor-pointer"
                >
                  <DynamicIcon name="Trash2" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MediaGrid;
