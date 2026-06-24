
import { Users, Plus, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";


export default function Leads() {


  const [showModal, setShowModal] = useState(false);

  const [leads, setLeads] = useState([]);

  const [formData, setFormData] = useState({
    company: "",
    contact: "",
    phone: "",
    email: "",
    status: "New",
  });
    useEffect(() => {
  const savedLeads = localStorage.getItem("leads");

  if (savedLeads) {
    setLeads(JSON.parse(savedLeads));
  }
}, []);

useEffect(() => {
  localStorage.setItem(
    "leads",
    JSON.stringify(leads)
  );
}, [leads]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const newLead = {
      id: Date.now(),
      company: formData.company,
      contact: formData.contact,
      phone: formData.phone,
      status: formData.status,
    };

    setLeads([...leads, newLead]);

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
          className="bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Contact</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t">
                <td className="p-4">{lead.company}</td>
                <td className="p-4">{lead.contact}</td>
                <td className="p-4">{lead.phone}</td>
                <td className="p-4">{lead.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl w-full max-w-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Add New Lead
              </h2>

              <button onClick={() => setShowModal(false)}>
                <X />
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                name="contact"
                placeholder="Contact Person"
                value={formData.contact}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Proposal Sent</option>
                <option>Won</option>
                <option>Lost</option>
              </select>

              <button
                onClick={handleSave}
                className="w-full bg-blue-600 text-white py-3 rounded-lg"
              >
                Save Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}