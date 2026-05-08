// src/components/SearchBar.jsx
import "./SearchBar.css";

export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="search-wrap">
      <div className="search-input-group">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search projects, technologies..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {value && (
          <button className="search-clear" onClick={() => onChange("")} title="Clear">
            ✕
          </button>
        )}
      </div>
      {value && (
        <p className="search-results-count">
          {resultCount === 0
            ? "No projects found"
            : `${resultCount} project${resultCount !== 1 ? "s" : ""} found`}
        </p>
      )}
    </div>
  );
}
