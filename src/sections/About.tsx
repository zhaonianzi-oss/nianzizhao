import { useEffect, useRef, useState } from 'react';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '60px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
    >
      <div className="px-5 sm:px-10 lg:px-10">
        <div style={{ maxWidth: '600px' }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              fontWeight: 400,
              color: 'var(--text-primary)',
              lineHeight: 1.7,
            }}
          >
            <p style={{ marginBottom: '6px', fontWeight: 500, fontSize: '15px' }}>
              赵念兹
            </p>
            <p style={{ marginBottom: '4px', color: 'var(--text-muted)', fontSize: '12px', letterSpacing: '0.02em' }}>
              Nianzi Zhao
            </p>
            <p style={{ marginBottom: '20px', color: 'var(--text-muted)', fontSize: '12px' }}>
              Born 2001, Chengdu
            </p>

            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '15px',
                fontWeight: 400,
                color: 'var(--text-primary)',
                marginBottom: '12px',
              }}
            >
              Education
            </h3>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '13px',
                lineHeight: 1.5,
                color: 'var(--text-muted)',
              }}
            >
              <p>2027&nbsp;&nbsp;&nbsp;MSED&nbsp;&nbsp;&nbsp;Northwestern</p>
              <p>2025&nbsp;&nbsp;&nbsp;BFAAE&nbsp;&nbsp;&nbsp;School of the Art Institute of Chicago</p>
            </div>

            <div
              style={{
                marginTop: '32px',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: 1.7,
                color: 'var(--text-muted)',
                maxWidth: '560px',
              }}
            >
              <p style={{ marginBottom: '14px' }}>
                If you happen to find your way here, this is not a professional artist statement. This section is often written in the third person—for example, "Zhao's work…" describing the artist as if they were something fixed and observable. I always feel quite awkward writing in this form, especially when I am aware that the work may be read by someone I know in real life.
              </p>
              <p style={{ marginBottom: '14px' }}>
                I think of myself as unfinished. Perhaps there is no such thing as being finished. Existence feels less like a completed form than a continuous process of becoming. It never arrives at a stable state. Time does not pause. Each day introduces new encounters, new absences, and new ways of seeing. My work exists within the same condition—an ongoing process of unfolding rather than resolution.
              </p>
              <p style={{ marginBottom: '14px' }}>
                There is no final version of these words. I may rewrite them tomorrow. I may disagree with them tomorrow.
              </p>
              <p>
                For now, consider this less an artist statement than a fragment of thought still in motion.
              </p>
            </div>
          </div>
        </div>

        {/* Footer contact */}
        <div
          style={{
            marginTop: '80px',
            paddingTop: '32px',
            borderTop: '1px solid var(--divider)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                color: 'var(--text-muted)',
              }}
            >
              Contact
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', opacity: 0.3 }}>/</span>
            <a
              href="mailto:zhaonianzi@gmail.com"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              zhaonianzi@gmail.com
            </a>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', opacity: 0.3 }}>/</span>
            <a
              href="https://instagram.com/znzz_art"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              @znzz_art
            </a>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              color: 'var(--text-muted)',
              letterSpacing: '0.02em',
              marginTop: '24px',
              opacity: 0.6,
            }}
          >
            © 2026 Nianzi Zhao
          </p>
        </div>
      </div>
    </div>
  );
}
