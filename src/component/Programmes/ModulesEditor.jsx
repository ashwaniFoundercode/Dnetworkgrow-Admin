// ModulesEditor: Add / edit / remove the curriculum modules of a programme (M1, M2, M3...).
// Each module = { module, topic, hours, delivery }.
import { AnimatePresence, motion } from "motion/react";
import Button from "../reusableComponent/Button";
import DynamicIcon from "../reusableComponent/DynamicIcon";

const inputClass =
  "w-full rounded-lg border border-border-soft bg-white px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary";

const ModulesEditor = ({ value = [], onChange, error }) => {
  const modules = Array.isArray(value) ? value : [];

  const addModule = () =>
    onChange([...modules, { module: `M${modules.length + 1}`, topic: "", hours: 1, delivery: "Online" }]);

  const updateModule = (index, field, newValue) =>
    onChange(modules.map((item, i) => (i === index ? { ...item, [field]: newValue } : item)));

  const removeModule = (index) => onChange(modules.filter((_, i) => i !== index));

  return (
    <div className="rounded-xl border border-border-soft p-3 space-y-3 bg-surface/50">
      <AnimatePresence initial={false}>
        {modules.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-12 gap-2 items-center">
              <input
                className={`${inputClass} col-span-3 sm:col-span-1`}
                value={item.module}
                onChange={(e) => updateModule(index, "module", e.target.value)}
                placeholder="M1"
              />
              <input
                className={`${inputClass} col-span-9 sm:col-span-5`}
                value={item.topic}
                onChange={(e) => updateModule(index, "topic", e.target.value)}
                placeholder="Module topic"
              />
              <input
                type="number"
                step="0.5"
                className={`${inputClass} col-span-4 sm:col-span-2`}
                value={item.hours}
                onChange={(e) => updateModule(index, "hours", Number(e.target.value))}
                placeholder="Hours"
              />
              <input
                className={`${inputClass} col-span-6 sm:col-span-3`}
                value={item.delivery}
                onChange={(e) => updateModule(index, "delivery", e.target.value)}
                placeholder="Delivery (Online...)"
              />
              <button
                type="button"
                onClick={() => removeModule(index)}
                aria-label="Remove module"
                className="col-span-2 sm:col-span-1 w-8 h-8 rounded-lg text-danger hover:bg-danger-light flex items-center justify-center cursor-pointer"
              >
                <DynamicIcon name="Trash2" className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {modules.length === 0 && <p className="text-xs text-text-muted">No modules added yet.</p>}

      <Button label="Add Module" icon="Plus" variant="light" size="sm" onClick={addModule} />
      {error && <p className="text-xs text-red-600" role="alert">{error}</p>}
    </div>
  );
};

export default ModulesEditor;
