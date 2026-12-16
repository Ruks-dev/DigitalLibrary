import { Search } from "lucide-react";

const filters = ["All books", "Reading", "Want to Read", "Completed"];

export default function LibraryFilters({ filter, onFilterChange, search, onSearchChange }) {
  return (
    <div className="library-toolbar">
      <div className="filter-tabs">
        {filters.map(item => (
          <button key={item} className={filter === item ? "selected" : ""} onClick={() => onFilterChange(item)}>
            {item}
          </button>
        ))}
      </div>
      <label className="library-search">
        <Search size={15} />
        <input value={search} onChange={event => onSearchChange(event.target.value)} placeholder="Search your shelf..." />
      </label>
    </div>
  );
}
