export default function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  className = "",
}) {
  const variants = {
    primary:
      "bg-[#123A68] hover:bg-[#0f2f55] text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-gray-800",

    success:
      "bg-green-600 hover:bg-green-700 text-white",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-5
        py-3
        rounded-lg
        font-medium
        transition
        cursor-pointer
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}