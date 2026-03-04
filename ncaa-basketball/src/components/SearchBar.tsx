interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

function SearchBar({
  query,
  onQueryChange,
  resultCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm py-4 px-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-3">
        <div className="relative group">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by school, mascot, or location..."
            className="w-full pl-12 pr-12 py-3.5 bg-gray-100 text-gray-900 placeholder-gray-400 rounded-2xl border-2 border-transparent focus:border-orange-500 focus:bg-white focus:outline-none focus:shadow-lg focus:shadow-orange-500/10 transition-all duration-300 text-base"
          />
          {query && (
            <button
              onClick={() => onQueryChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-gray-300 hover:bg-orange-500 text-white transition-colors duration-200 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2">
          <span
            className={`inline-flex items-center justify-center min-w-[2rem] px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-300 ${
              query
                ? "bg-orange-500 text-white animate-pulse-ring"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {resultCount}
          </span>
          <span className="text-gray-500 text-sm">
            {query
              ? `team${resultCount !== 1 ? "s" : ""} found`
              : `of ${totalCount} teams`}
          </span>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
