import { useState, useEffect } from 'react';

/**
 * Navbar — matches Palantir's minimal top bar:
 * - Logo left, "Get Started" button right, hamburger menu
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 50,
        transition: 'all 0.5s',
        background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 24px',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <img src="/logo.jpg" alt="AaRambh Logo" style={{ height: '32px', width: 'auto', borderRadius: '4px' }} />
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Get Started button */}
          <button
            className="hidden md:block"
            style={{
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px',
              padding: '8px 24px',
              fontFamily: '"Space Grotesk"',
              fontWeight: 600,
              fontSize: '13px',
              color: '#fff',
              background: 'transparent',
              cursor: 'none',
              transition: 'all 0.3s',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)';
              (e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.background = 'transparent';
              (e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.3)';
            }}
          >
            Get Started
          </button>

          {/* Search icon */}
          <button style={{ color: 'rgba(255,255,255,0.4)', fontSize: '16px', cursor: 'none', background: 'none', border: 'none', padding: '8px' }}>
            ⌕
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'none',
              padding: '8px',
            }}
          >
            <div style={{ width: '20px', height: '1.5px', background: 'rgba(255,255,255,0.6)', transition: 'all 0.3s', transform: mobileOpen ? 'rotate(45deg) translateY(3px)' : '' }} />
            <div style={{ width: '20px', height: '1.5px', background: 'rgba(255,255,255,0.6)', transition: 'all 0.3s', opacity: mobileOpen ? 0 : 1 }} />
            <div style={{ width: '20px', height: '1.5px', background: 'rgba(255,255,255,0.6)', transition: 'all 0.3s', transform: mobileOpen ? 'rotate(-45deg) translateY(-3px)' : '' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(0,0,0,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          padding: '24px',
        }}>
          {['Platform', 'Intelligence', 'Data', 'Architecture', 'About'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                display: 'block',
                fontFamily: '"Space Grotesk"',
                fontSize: '14px',
                color: 'rgba(255,255,255,0.4)',
                padding: '12px 0',
                cursor: 'none',
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
