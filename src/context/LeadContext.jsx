import { createContext, useContext, useEffect, useState } from "react";
import {
  getLeads,
  saveLeads,
} from "../services/leadService";

const LeadContext = createContext();

export function LeadProvider({ children }) {
const [leads, setLeads] = useState(() => getLeads());

  // Save whenever leads change
  useEffect(() => {
    saveLeads(leads);
  }, [leads]);

  return (
    <LeadContext.Provider
      value={{
        leads,
        setLeads,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeadContext() {
  return useContext(LeadContext);
}