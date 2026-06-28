import './Header.css';

function Header() {
  return (
    <header className="header" role="banner">
      <div className="header-inner">
        {/* Logo Section */}
        <div className="header-logo">
          <h1 className="logo-text" aria-label="OmniINT">
            <span className="logo-bracket">[</span>
            <span className="logo-name">OmniINT</span>
            <span className="logo-bracket">]</span>
            <span className="logo-cursor" aria-hidden="true">_</span>
          </h1>
          <p className="logo-tagline">// Open-Source Intelligence Toolkit</p>
        </div>

        {/* Status Bar */}
        <div className="header-status" aria-label="System status">
          <div className="status-item">
            <span className="status-dot" aria-hidden="true">●</span>
            <span className="status-label status-secure">SECURE</span>
          </div>
          <div className="status-divider" aria-hidden="true">|</div>
          <div className="status-item">
            <span className="status-label">TOOLS:</span>
            <span className="status-value">12</span>
          </div>
          <div className="status-divider" aria-hidden="true">|</div>
          <div className="status-item">
            <span className="status-version">v1.0.0</span>
          </div>
        </div>
      </div>

      {/* Header bottom glow line */}
      <div className="header-glow-line" aria-hidden="true" />
    </header>
  );
}

export default Header;
