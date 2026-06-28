import * as LucideIcons from 'lucide-react';
import './ToolCard.css';

// Fallback icon if name not found
const FallbackIcon = LucideIcons.CircleDot;

function ToolCard({ tool }) {
  const handleOpen = () => {
    window.open(tool.url, '_blank', 'noopener noreferrer');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  // Resolve icon component from lucide-react by name
  const IconComponent = LucideIcons[tool.icon] || FallbackIcon;

  // Truncate URL for display


  return (
    <article
      className="tool-card"
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
      aria-label={`Launch ${tool.name} — ${tool.description}`}
    >
      {/* Corner brackets */}
      <span className="corner-tl" aria-hidden="true" />
      <span className="corner-br" aria-hidden="true" />

      {/* Top row: icon + category badge */}
      <div className="card-top-row">
        <span className="card-icon" aria-hidden="true">
          <IconComponent size={28} strokeWidth={1.5} />
        </span>
        <span className="card-category-badge">
          {tool.category}
        </span>
      </div>

      {/* Tool name */}
      <h2 className="card-name">{tool.name}</h2>

      {/* Description */}
      <p className="card-description">{tool.description}</p>


      {/* Launch button */}
      <div className="card-footer">
        <span className="card-tags">
          {tool.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="card-tag">#{tag}</span>
          ))}
        </span>
        <button
          className="card-launch-btn"
          onClick={(e) => e.stopPropagation()}
          onPointerDown={handleOpen}
          tabIndex={-1}
          aria-hidden="true"
        >
          LAUNCH TOOL →
        </button>
      </div>
    </article>
  );
}

export default ToolCard;
