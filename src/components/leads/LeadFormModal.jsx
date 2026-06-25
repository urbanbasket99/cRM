import Modal from "../common/Modal";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

export default function LeadFormModal({
  isOpen,
  onClose,
  formData,
  onChange,
  onSave,
  mode = "add",
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "add" ? "Add New Lead" : "Edit Lead"}
    >
      <Input
        label="Company Name"
        name="company"
        placeholder="Enter company name"
        value={formData.company}
        onChange={onChange}
      />

      <Input
        label="Contact Person"
        name="contact"
        placeholder="Enter contact person"
        value={formData.contact}
        onChange={onChange}
      />

      <Input
        label="Phone Number"
        name="phone"
        placeholder="Enter phone number"
        value={formData.phone}
        onChange={onChange}
      />

      <Input
        label="Email"
        type="email"
        name="email"
        placeholder="Enter email"
        value={formData.email}
        onChange={onChange}
      />

      <Select
        label="Status"
        name="status"
        value={formData.status}
        onChange={onChange}
        options={[
          "New",
          "Contacted",
          "Qualified",
          "Proposal Sent",
          "Won",
          "Lost",
        ]}
      />

      <div className="flex justify-end mt-6">
        <Button onClick={onSave}>
          {mode === "add" ? "Save Lead" : "Update Lead"}
        </Button>
      </div>
    </Modal>
  );
}