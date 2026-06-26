import { useState, useEffect } from "react";
import { Users, Plus, X } from "lucide-react";
import LeadTable from "../components/leads/LeadTable";
import LeadFormModal from "../components/leads/LeadFormModal";
import SearchBar from "../components/leads/SearchBar";
import DeleteConfirmModal from "../components/leads/DeleteConfirmModal";
import { useLeadContext } from "../context/LeadContext";
import { createLead } from "../models/leadModel";

export default function Leads() {
  
  const [search, setSearch] = useState("");
  const [editingLead, setEditingLead] = useState(null);
  const [deleteLead, setDeleteLead] = useState(null);

  // Load leads from LocalStorage only once
 const { leads, setLeads } = useLeadContext();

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
   if (editingLead) {

  const updatedLeads = leads.map((lead) =>
    lead.id === editingLead.id
      ? { ...lead, ...formData }
      : lead
  );

  setLeads(updatedLeads);

} else {

 const newLead = createLead(formData);

  setLeads([...leads, newLead]);

}

setEditingLead(null);

setFormData({
  company: "",
  contact: "",
  phone: "",
  email: "",
  status: "New",
});

setShowModal(false);
  };

  const filteredLeads = leads.filter((lead) => {
  const searchText = search.toLowerCase();

  return (
    lead.company.toLowerCase().includes(searchText) ||
    lead.contact.toLowerCase().includes(searchText) ||
    lead.phone.includes(search)
  );
});
const handleEdit = (lead) => {

  setEditingLead(lead);

  setFormData({
    company: lead.company,
    contact: lead.contact,
    phone: lead.phone,
    email: lead.email,
    status: lead.status,
  });

  setShowModal(true);
};

const handleDelete = (lead) => {
  setDeleteLead(lead);
};
const confirmDelete = () => {
  setLeads((prev) =>
    prev.filter((lead) => lead.id !== deleteLead.id)
  );

  setDeleteLead(null);
};

 const newLead = createLead(formData);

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
<div className="flex justify-between items-center mb-5">
  <SearchBar
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

      {/* Leads Table */}
<LeadTable
  leads={filteredLeads}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
      {/* Add Lead Modal */}
    <LeadFormModal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  formData={formData}
  onChange={handleChange}
  onSave={handleSave}
  mode="add"
/>
<DeleteConfirmModal
  isOpen={!!deleteLead}
  leadName={deleteLead?.company}
  onClose={() => setDeleteLead(null)}
  onConfirm={confirmDelete}
/>
    </div>
  );
}