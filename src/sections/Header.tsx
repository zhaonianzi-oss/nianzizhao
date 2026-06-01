import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHero = location.pathname === '/';
  const isWorks = location.pathname === '/works' || location.pathname.startsWith('/works/') || location.pathname.startsWith('/work/');
  const isAbout = location.pathname === '/about';

  const navLinkStyle = (active: boolean) => ({
    fontFamily: 'var(--font-sans)' as const,
    fontSize: '12px',
    fontWeight: active ? 500 : 400,
    letterSpacing: '0.1em',
    textTransform: 'uppercase' as const,
    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.3s ease',
  });

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: isHero && !scrolled ? '80px' : '60px',
        paddingLeft: '40px',
        paddingRight: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        zIndex: 100,
        transition: 'height 0.4s ease, background-color 0.4s ease, backdrop-filter 0.4s ease',
        backgroundColor: !isHero || scrolled ? 'rgba(232, 228, 235, 0.9)' : 'transparent',
        backdropFilter: !isHero || scrolled ? 'blur(10px)' : 'none',
        WebkitBackdropFilter: !isHero || scrolled ? 'blur(10px)' : 'none',
        borderBottom: !isHero || scrolled ? '1px solid var(--divider)' : '1px solid transparent',
      }}
    >
      <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        <Link
          to="/"
          style={navLinkStyle(isHero)}
        >
          Home
        </Link>
        <Link
          to="/works"
          style={navLinkStyle(isWorks)}
        >
          Works
        </Link>
        <Link
          to="/about"
          style={navLinkStyle(isAbout)}
        >
          About
        </Link>
      </nav>
    </header>
  );
}
