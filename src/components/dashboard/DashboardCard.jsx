import Card from "../common/Card";

export default function DashboardCard({
  title,
  value,
  icon,
  color = "bg-blue-500",
}) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className={`${color} text-white p-4 rounded-xl`}>
          {icon}
        </div>
      </div>
    </Card>
  );
}