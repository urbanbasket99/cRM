import StatusBadge from "./StatusBadge";
import { Pencil, Trash2 } from "lucide-react";

export default function LeadTable({
    leads,
    onEdit,
    onDelete,
}) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Company</th>
            <th className="p-4 text-left">Contact</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-t">
              <td className="p-4">{lead.company}</td>
              <td className="p-4">{lead.contact}</td>
              <td className="p-4">{lead.phone}</td>
              <td className="p-4">
                <StatusBadge status={lead.status} />
              </td>
              <td className="p-4">
 <td className="p-4">
  <div className="flex gap-2">

    <button
      onClick={() => onEdit(lead)}
      className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg"
    >
      <Pencil size={16} />
      Edit
    </button>

    <button
      onClick={() => onDelete(lead)}
      className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
    >
      <Trash2 size={16} />
      Delete
    </button>

  </div>
</td>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}