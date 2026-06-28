import './SearchBar.css';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="searchbar-wrapper">
      <div className="searchbar-container">
        <span className="searchbar-icon" aria-hidden="true">⟩</span>
        <input
          id="osint-search"
          className="searchbar-input"
          type="text"
          placeholder="search tools..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search OSINT tools"
          autoComplete="off"
          spellCheck="false"
        />
        {searchQuery && (
          <button
            className="searchbar-clear"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <div className="searchbar-hint" aria-hidden="true">
        <span>FILTER BY NAME, DESCRIPTION, OR TAG</span>
      </div>
    </div>
  );
}

export default SearchBar;
