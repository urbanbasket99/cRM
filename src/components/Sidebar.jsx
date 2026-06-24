import { LayoutDashboard, Users, Building2, FileText, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-[#123A68] text-white p-5">
      <h2 className="text-2xl font-bold mb-10">
        CRM Pro
      </h2>

      <ul className="space-y-5">
        <li className="flex items-center gap-3 cursor-pointer">
          <LayoutDashboard size={20} />
          Dashboard
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <Users size={20} />
          Leads
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <Building2 size={20} />
          Customers
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <FileText size={20} />
          Quotations
        </li>

        <li className="flex items-center gap-3 cursor-pointer">
          <Settings size={20} />
          Settings
        </li>
      </ul>
    </div>
  );
}