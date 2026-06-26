export default function RecentLeads({ leads }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

   

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>
            <th className="p-4 text-left">Company</th>
            <th className="p-4 text-left">Contact</th>
            <th className="p-4 text-left">Status</th>
          </tr>

        </thead>

        <tbody>

          {leads.length === 0 ? (
            <tr>
              <td
                colSpan="3"
                className="text-center p-8 text-gray-500"
              >
                No Leads Found
              </td>
            </tr>
          ) : (
            leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{lead.company}</td>
                <td className="p-4">{lead.contact}</td>
                <td className="p-4">{lead.status}</td>
              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}