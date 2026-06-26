import { Plus } from "lucide-react";

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

     

      <div className="flex gap-4 flex-wrap">

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2">
          <Plus size={18} />
          Add Lead
        </button>

        <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg flex items-center gap-2">
          <Plus size={18} />
          Add Customer
        </button>

        <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg flex items-center gap-2">
          <Plus size={18} />
          New Quotation
        </button>

      </div>

    </div>
  );
}