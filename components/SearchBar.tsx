interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <div className="mb-8">
      <label
        htmlFor="search"
        className="sr-only"
      >
        Search blog posts
      </label>

      <input
        id="search"
        type="text"
        aria-label="Search blog posts"
        placeholder="🔍 Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-gray-900 border border-gray-700 rounded-xl px-5 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}