export default function SalesPipeline({ stats }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

  

      <div className="grid grid-cols-5 gap-4 text-center">

        <div>
          <p className="text-gray-500">New</p>
          <h2 className="text-2xl font-bold">
            {stats.newLeads}
          </h2>
        </div>

        <div>
          <p className="text-gray-500">Qualified</p>
          <h2 className="text-2xl font-bold">
            {stats.qualifiedLeads}
          </h2>
        </div>

        <div>
          <p className="text-gray-500">Proposal</p>
          <h2 className="text-2xl font-bold">
            {stats.proposalLeads}
          </h2>
        </div>

        <div>
          <p className="text-gray-500">Won</p>
          <h2 className="text-2xl font-bold text-green-600">
            {stats.wonLeads}
          </h2>
        </div>

        <div>
          <p className="text-gray-500">Total</p>
          <h2 className="text-2xl font-bold">
            {stats.totalLeads}
          </h2>
        </div>

      </div>

    </div>
  );
}