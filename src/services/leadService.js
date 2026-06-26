const STORAGE_KEY = "leads";

// Get all leads
export const getLeads = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Save all leads
export const saveLeads = (leads) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
};

// Add new lead
export const addLead = (lead) => {
  const leads = getLeads();

  const updatedLeads = [
    ...leads,
    {
      id: Date.now(),
      ...lead,
    },
  ];

  saveLeads(updatedLeads);

  return updatedLeads;
};

// Update existing lead
export const updateLead = (updatedLead) => {
  const leads = getLeads();

  const updatedLeads = leads.map((lead) =>
    lead.id === updatedLead.id ? updatedLead : lead
  );

  saveLeads(updatedLeads);

  return updatedLeads;
};

// Delete lead
export const deleteLead = (id) => {
  const leads = getLeads();

  const updatedLeads = leads.filter(
    (lead) => lead.id !== id
  );

  saveLeads(updatedLeads);

  return updatedLeads;
};