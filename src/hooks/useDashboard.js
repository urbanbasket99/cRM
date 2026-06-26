import { useMemo } from "react";
import { useLeadContext } from "../context/LeadContext";
import { LEAD_STATUS } from "../constants/leadStatus";

export default function useDashboard() {
  const { leads } = useLeadContext();

  return useMemo(() => {
    const totalLeads = leads.length;

    const newLeads = leads.filter(
      (lead) => lead.status === LEAD_STATUS.NEW
    ).length;

    const qualifiedLeads = leads.filter(
      (lead) => lead.status === LEAD_STATUS.QUALIFIED
    ).length;

    const proposalLeads = leads.filter(
      (lead) => lead.status === LEAD_STATUS.PROPOSAL_SENT
    ).length;

    const wonLeads = leads.filter(
      (lead) => lead.status === LEAD_STATUS.WON
    ).length;

    const recentLeads = [...leads]
      .sort((a, b) => b.id - a.id)
      .slice(0, 5);

    return {
      totalLeads,
      newLeads,
      qualifiedLeads,
      proposalLeads,
      wonLeads,
      recentLeads,
    };
  }, [leads]);
}