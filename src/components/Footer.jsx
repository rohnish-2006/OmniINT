import './Footer.css';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-line" aria-hidden="true" />
        <p className="footer-text">
          <span className="footer-logo">OmniINT v1.0</span>
        </p>
        <p className="footer-subtext">
          All tools are third-party external resources. OmniINT does not host or operate any tools.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
