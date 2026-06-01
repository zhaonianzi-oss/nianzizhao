import { Link } from 'react-router';
import { useState, useEffect } from 'react';

const DEEP_PURPLE = '#4a3866';

interface CategoryItem {
  key: string;
  label: string;
  delay: number;
}

const categories: CategoryItem[] = [
  { key: 'paintings', label: 'Paintings', delay: 0 },
  { key: 'digital', label: 'Digital Works', delay: 0.1 },
  { key: 'prints', label: 'Prints', delay: 0.2 },
  { key: 'ceramics', label: 'Ceramics', delay: 0.3 },
];

export default function WorksIndex() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#E8E4EB',
        paddingTop: '120px',
        paddingBottom: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="liquid-wave" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.01" numOctaves="2" result="noise">
              <animate attributeName="baseFrequency" dur="8s" values="0.015 0.01;0.02 0.012;0.015 0.01" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '28px',
          marginTop: '40px',
        }}
      >
        {categories.map((cat) => (
          <Link
            key={cat.key}
            to={`/works/${cat.key}`}
            style={{
              textDecoration: 'none',
              textAlign: 'center',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: `opacity 0.8s ease-out ${cat.delay}s, transform 0.8s ease-out ${cat.delay}s`,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                fontFamily: "'Noto Serif SC', 'Times New Roman', serif",
                fontSize: 'clamp(32px, 5vw, 56px)',
                fontWeight: 400,
                color: DEEP_PURPLE,
                filter: 'url(#liquid-wave)',
                letterSpacing: '-0.01em',
                lineHeight: 1.1,
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
            >
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
