/**
 * Footer — full CSS (no Tailwind classes needed since CSS is in index.css)
 * Clean, minimal, dark. Matches Palantir's sparse footer aesthetic.
 */
export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/logo.jpg" alt="AaRambh Logo" style={{ height: '28px', width: 'auto', borderRadius: '4px', marginBottom: '4px' }} />
          </div>
          <p className="footer-desc">
            The Global Ontology Engine. Converting planetary-scale data 
            into actionable intelligence through AI-powered analysis.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00FF88', boxShadow: '0 0 6px rgba(0,255,136,0.5)' }} />
            <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '9px', letterSpacing: '0.15em', color: 'rgba(0,255,136,0.6)' }}>
              SYSTEMS ONLINE
            </span>
          </div>
        </div>

        {/* Platform */}
        <div>
          <h3 className="footer-col-title">PLATFORM</h3>
          {['Data Ingestion', 'NLP Engine', 'Knowledge Graph', 'Query Intelligence', 'Alert System'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>

        {/* Data */}
        <div>
          <h3 className="footer-col-title">DATA SOURCES</h3>
          {['Government APIs', 'Financial Data', 'Conflict Monitoring', 'Satellite Feeds', 'Academic Research'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>

        {/* Company */}
        <div>
          <h3 className="footer-col-title">COMPANY</h3>
          {['About AaRambh', 'Documentation', 'Security', 'Careers', 'Contact'].map(l => (
            <a key={l} href="#" className="footer-link">{l}</a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span className="footer-bottom-text">© 2026 AARAMBH INTELLIGENCE SYSTEMS // ALL RIGHTS RESERVED</span>
        <span className="footer-bottom-text">GLOBAL ONTOLOGY ENGINE v1.0</span>
      </div>
    </footer>
  );
}
