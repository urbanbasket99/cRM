export default function DashboardSection({
  title,
  children,
}) {
  return (
    <div className="mb-8">

      <h2 className="text-xl font-bold mb-4">
        {title}
      </h2>

      {children}

    </div>
  );
}