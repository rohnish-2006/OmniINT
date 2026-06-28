import ToolCard from './ToolCard';
import './ToolGrid.css';

function ToolGrid({ tools }) {
  if (tools.length === 0) {
    return (
      <div className="tool-grid-empty" role="status" aria-live="polite">
        <p className="empty-icon" aria-hidden="true">⊘</p>
        <p className="empty-text">&gt; NO RESULTS FOUND //</p>
        <p className="empty-subtext">Try adjusting your search or category filter.</p>
      </div>
    );
  }

  return (
    <section
      className="tool-grid"
      aria-label={`${tools.length} tool${tools.length !== 1 ? 's' : ''} available`}
    >
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </section>
  );
}

export default ToolGrid;
