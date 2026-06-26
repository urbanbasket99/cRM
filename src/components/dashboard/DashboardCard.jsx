import Card from "../common/Card";

export default function DashboardCard({
  title,
  value,
  icon,
  color = "text-blue-600",
}) {
  return (
    <Card className="p-6 hover:shadow-lg transition duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div className={`text-4xl ${color}`}>
          {icon}
        </div>

      </div>

    </Card>
  );
}