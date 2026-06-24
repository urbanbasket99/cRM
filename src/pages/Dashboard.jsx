import { Link, NavLink } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

export default function Dashboard() {
  return (
    <div>
      
       <NavLink to="/" className="flex items-center gap-3">
  <LayoutDashboard size={20} />
  Dashboard
</NavLink>
      

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3>Total Leads</h3>
          <p className="text-3xl font-bold">125</p>
        </div>
      </div>
    </div>
  );
}