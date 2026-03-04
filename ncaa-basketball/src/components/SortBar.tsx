import type { SortOption } from "../types";

interface SortBarProps {
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "school", label: "School A–Z" },
  { value: "mascot", label: "Mascot A–Z" },
  { value: "state", label: "State A–Z" },
  { value: "city", label: "City A–Z" },
];

function SortBar({ sortBy, onSortChange }: SortBarProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-gray-500 text-sm font-medium mr-1">
          Sort by:
        </span>
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onSortChange(option.value)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              sortBy === option.value
                ? "bg-orange-500 text-white shadow-md shadow-orange-500/25"
                : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600 hover:shadow-sm"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SortBar;
