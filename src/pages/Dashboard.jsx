import { Users, Clock3, Phone, FileText, BarChart3 } from "lucide-react";

import DashboardCard from "../components/dashboard/DashboardCard";
import PageHeader from "../components/common/PageHeader";

export default function Dashboard() {

  // Temporary values
  // Later these will come from LeadContext
  const dashboardData = {
    newLeads: 5,
    pendingLeads: 12,
    followUps: 4,
    quotations: 8,
    totalLeads: 25,
  };

  return (
    <div>

      <PageHeader
        title="Dashboard"
        subtitle="Welcome to CRM Pro"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

        <DashboardCard
          title="New Leads"
          value={dashboardData.newLeads}
          icon={<Users size={28} />}
          color="bg-blue-600"
        />

        <DashboardCard
          title="Pending Leads"
          value={dashboardData.pendingLeads}
          icon={<Clock3 size={28} />}
          color="bg-yellow-500"
        />

        <DashboardCard
          title="Today's Follow Ups"
          value={dashboardData.followUps}
          icon={<Phone size={28} />}
          color="bg-green-600"
        />

        <DashboardCard
          title="Quotations"
          value={dashboardData.quotations}
          icon={<FileText size={28} />}
          color="bg-purple-600"
        />

        <DashboardCard
          title="Total Leads"
          value={dashboardData.totalLeads}
          icon={<BarChart3 size={28} />}
          color="bg-red-600"
        />

      </div>

    </div>
  );
}