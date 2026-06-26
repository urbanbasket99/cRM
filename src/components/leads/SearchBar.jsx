import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full md:w-80">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search leads..."
        value={value}
        onChange={onChange}
        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#123A68] outline-none"
      />
    </div>
  );
}