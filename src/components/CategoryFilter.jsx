import './CategoryFilter.css';

function CategoryFilter({ categories, activeCategory, setActiveCategory }) {
  return (
    <nav className="category-filter" aria-label="Filter by category">
      <div className="category-filter-label" aria-hidden="true">
        CAT://
      </div>
      <div className="category-scroll-container" role="list">
        {categories.map((cat) => (
          <button
            key={cat}
            role="listitem"
            className={`category-chip ${activeCategory === cat ? 'category-chip--active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
            aria-label={`Filter by ${cat}`}
          >
            {activeCategory === cat && (
              <span className="chip-indicator" aria-hidden="true">▶</span>
            )}
            {cat}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default CategoryFilter;
