import { useState, useEffect } from "react";
import { Users, Plus, X } from "lucide-react";
import LeadTable from "../components/leads/LeadTable";
import LeadFormModal from "../components/leads/LeadFormModal";

export default function Leads() {
  // Load leads from LocalStorage only once
  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem("leads");
    return savedLeads ? JSON.parse(savedLeads) : [];
  });

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    company: "",
    contact: "",
    phone: "",
    email: "",
    status: "New",
  });

  // Save leads whenever they change
  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    // Simple validation
    if (
      !formData.company.trim() ||
      !formData.contact.trim() ||
      !formData.phone.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const newLead = {
      id: Date.now(),
      company: formData.company,
      contact: formData.contact,
      phone: formData.phone,
      email: formData.email,
      status: formData.status,
    };

    setLeads((prev) => [...prev, newLead]);

    setFormData({
      company: "",
      contact: "",
      phone: "",
      email: "",
      status: "New",
    });

    setShowModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Users size={28} />
          <h1 className="text-4xl font-bold">Leads</h1>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      {/* Leads Table */}
      <LeadTable leads={leads} />

      {/* Add Lead Modal */}
    <LeadFormModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  formData={formData}
  onChange={handleChange}
  onSave={handleSave}
  mode="add"
/>
    </div>
  );
}