// ConfirmDialog: "Are you sure?" popup used before deleting anything.
import Modal from "../Modal";
import Button from "../Button";
import DynamicIcon from "../DynamicIcon";

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title = "Delete record?",
  message = "This action cannot be undone.",
  confirmLabel = "Yes, Delete",
}) => (
  <Modal open={open} onClose={onClose} title={title} size="md">
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-full bg-danger-light text-danger flex items-center justify-center shrink-0">
        <DynamicIcon name="TriangleAlert" className="w-5 h-5" />
      </div>
      <p className="text-sm text-text-muted leading-relaxed pt-1">{message}</p>
    </div>
    <div className="flex justify-end gap-3 mt-6 whitespace-nowrap">
      <Button label="Cancel" variant="outline" onClick={onClose} />
      <Button label={confirmLabel} variant="danger" icon="Trash2" onClick={onConfirm} />
    </div>
  </Modal>
);

export default ConfirmDialog;
