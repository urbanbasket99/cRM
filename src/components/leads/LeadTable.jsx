import StatusBadge from "./StatusBadge";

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
  <button
    onClick={() => onEdit(lead)}
    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
  >
    Edit
  </button>
  <button
    onClick={() => onDelete(lead)}
    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 ml-2"
>
    Delete
</button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}