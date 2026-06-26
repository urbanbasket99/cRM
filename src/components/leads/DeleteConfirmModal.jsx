import Modal from "../common/Modal";
import Button from "../common/Button";

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Lead"
    >
      <p className="text-gray-600 mb-6">
        Are you sure you want to delete this lead?
      </p>

      <div className="flex justify-end gap-3">
        <Button
          variant="secondary"
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={onConfirm}
        >
          Delete
        </Button>
      </div>
    </Modal>
  );
}