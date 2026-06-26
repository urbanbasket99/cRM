import {
  Users,
  UserCheck,
  FileText,
  Trophy,
  ClipboardList,
} from "lucide-react";

import DashboardCard from "../components/dashboard/DashboardCard";
import DashboardSection from "../components/dashboard/DashboardSection";
import TodaysFollowups from "../components/dashboard/TodaysFollowups";
import SalesPipeline from "../components/dashboard/SalesPipeline";
import RecentLeads from "../components/dashboard/RecentLeads";
import QuickActions from "../components/dashboard/QuickActions";

import useDashboard from "../hooks/useDashboard";

export default function Dashboard() {
  const stats = useDashboard();

  return (
    <div>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-gray-800">
          Good Morning 👋
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to CRM Pro Dashboard
        </p>

      </div>

      {/* Follow-ups */}

      <DashboardSection title="Today's Follow-ups">
        <TodaysFollowups />
      </DashboardSection>

      {/* Dashboard Cards */}

      <DashboardSection title="Overview">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

          <DashboardCard
            title="New Leads"
            value={stats.newLeads}
            icon={<Users />}
            color="text-blue-600"
          />

          <DashboardCard
            title="Qualified"
            value={stats.qualifiedLeads}
            icon={<UserCheck />}
            color="text-green-600"
          />

          <DashboardCard
            title="Proposal"
            value={stats.proposalLeads}
            icon={<FileText />}
            color="text-orange-500"
          />

          <DashboardCard
            title="Won"
            value={stats.wonLeads}
            icon={<Trophy />}
            color="text-yellow-500"
          />

          <DashboardCard
            title="Total Leads"
            value={stats.totalLeads}
            icon={<ClipboardList />}
            color="text-purple-600"
          />

        </div>

      </DashboardSection>

      {/* Sales Pipeline */}

      <DashboardSection title="Sales Pipeline">
        <SalesPipeline stats={stats} />
      </DashboardSection>

      {/* Recent Leads */}

      <DashboardSection title="Recent Leads">
        <RecentLeads leads={stats.recentLeads} />
      </DashboardSection>

      {/* Quick Actions */}

      <DashboardSection title="Quick Actions">
        <QuickActions />
      </DashboardSection>

    </div>
  );
}