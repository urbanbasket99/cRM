import Modal from "../common/Modal";
import Button from "../common/Button";

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  leadName,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Lead"
    >
      <p className="text-gray-700">
        Are you sure you want to delete
      </p>

      <p className="font-bold text-lg mt-2">
        {leadName}
      </p>

      <p className="text-red-600 mt-3">
        This action cannot be undone.
      </p>

      <div className="flex justify-end gap-3 mt-6">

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