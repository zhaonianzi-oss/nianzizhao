import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router';
import { allArtworks } from '../data/artworks';
import { artworkThumbnail } from '../lib/images';

const DEEP_PURPLE = '#4a3866';
const DEEP_PURPLE_MUTED = '#9e8fb0';
const DIVIDER = 'rgba(74, 56, 102, 0.15)';

type Category = 'paintings' | 'digital' | 'prints' | 'ceramics';

const tabs: { key: Category; label: string }[] = [
  { key: 'paintings', label: 'Paintings' },
  { key: 'digital', label: 'Digital Works' },
  { key: 'prints', label: 'Prints' },
  { key: 'ceramics', label: 'Ceramics' },
];

const isValidCategory = (t: string): t is Category =>
  ['paintings', 'digital', 'prints', 'ceramics'].includes(t);

const getYear = (yearStr: string): number => {
  const match = yearStr.match(/(\d{4})/);
  return match ? parseInt(match[1]) : 0;
};

export default function Gallery() {
  const { tab } = useParams<{ tab: string }>();
  const initialTab: Category = isValidCategory(tab || '') ? (tab as Category) : 'paintings';
  const [activeTab, setActiveTab] = useState<Category>(initialTab);

  if (isValidCategory(tab || '') && activeTab !== tab) {
    setActiveTab(tab as Category);
  }

  const filteredWorks = allArtworks.filter((w) => w.category === activeTab);

  const yearGroups = useMemo(() => {
    if (activeTab !== 'paintings') return null;
    const groups: Record<number, typeof filteredWorks> = {};
    filteredWorks.forEach((w) => {
      const y = getYear(w.year);
      if (!groups[y]) groups[y] = [];
      groups[y].push(w);
    });
    const sortedYears = Object.keys(groups).sort((a, b) => parseInt(b) - parseInt(a));
    return sortedYears.map((year) => ({ year: parseInt(year), works: groups[parseInt(year)] }));
  }, [activeTab, filteredWorks]);

  const availableYears = yearGroups?.map((g) => g.year) || [];

  const [activeYear, setActiveYear] = useState<number | null>(null);
  const displayYear = activeYear && availableYears.includes(activeYear)
    ? activeYear
    : availableYears[0] || null;

  const displayedWorks = activeTab === 'paintings' && yearGroups
    ? yearGroups.find((g) => g.year === displayYear)?.works || []
    : filteredWorks;

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#FFFFFF',
        paddingTop: '100px',
        paddingBottom: '80px',
      }}
    >
      <div className="px-5 sm:px-10 lg:px-10">
        <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
          {/* Left sidebar */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              minWidth: '130px',
              flexShrink: 0,
              position: 'sticky',
              top: '100px',
            }}
          >
            {tabs.map((t) => (
              <Link
                key={t.key}
                to={`/works/${t.key}`}
                onClick={() => { setActiveTab(t.key); setActiveYear(null); }}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: activeTab === t.key ? 500 : 400,
                  color: activeTab === t.key ? DEEP_PURPLE : DEEP_PURPLE_MUTED,
                  letterSpacing: '0.02em',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'color 0.3s ease',
                  lineHeight: 1.3,
                }}
              >
                {t.label}
              </Link>
            ))}
          </div>

          {/* Right — gallery */}
          <div style={{ flex: 1 }}>
            {filteredWorks.length === 0 && (
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: DEEP_PURPLE_MUTED, fontStyle: 'italic' }}>
                Coming soon.
              </p>
            )}

            {activeTab === 'paintings' && yearGroups && (
              <>
                <div
                  style={{
                    display: 'flex',
                    gap: '24px',
                    marginBottom: '24px',
                    paddingBottom: '12px',
                    borderBottom: `1px solid ${DIVIDER}`,
                  }}
                >
                  {availableYears.map((year) => (
                    <button
                      key={year}
                      onClick={() => setActiveYear(year)}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        fontWeight: displayYear === year ? 500 : 400,
                        color: displayYear === year ? DEEP_PURPLE : DEEP_PURPLE_MUTED,
                        letterSpacing: '0.02em',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {year}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3" style={{ gap: '16px' }}>
                  {displayedWorks.map((work) => (
                    <Link key={work.id} to={`/work/${work.id}`} style={{ textDecoration: 'none' }}>
                      <div style={{ cursor: 'pointer' }}>
                        <div
                          style={{
                            position: 'relative',
                            width: '100%',
                            aspectRatio: '4/3',
                            overflow: 'hidden',
                          }}
                        >
                          <img
                            src={artworkThumbnail(work.image)}
                            alt={work.titleEn}
                            loading="lazy"
                            decoding="async"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              display: 'block',
                              transition: 'opacity 0.4s ease',
                            }}
                            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '0.88'; }}
                            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '1'; }}
                          />
                        </div>
                        <div className="mt-3">
                          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 400, color: DEEP_PURPLE, lineHeight: 1.4 }}>
                            {(work.title && work.titleEn.endsWith(work.title))
                              ? work.titleEn.slice(0, work.titleEn.length - work.title.length).trim()
                              : work.titleEn}
                          </p>
                          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 400, color: DEEP_PURPLE_MUTED, marginTop: '2px' }}>
                            {work.year}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {activeTab !== 'paintings' && (
              <div className="grid grid-cols-2 md:grid-cols-3" style={{ gap: '16px' }}>
                {filteredWorks.map((work) => (
                  <Link key={work.id} to={`/work/${work.id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ cursor: 'pointer' }}>
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          aspectRatio: '4/3',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={artworkThumbnail(work.image)}
                          alt={work.titleEn}
                          loading="lazy"
                          decoding="async"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block',
                            transition: 'opacity 0.4s ease',
                          }}
                          onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '0.88'; }}
                          onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '1'; }}
                        />
                      </div>
                      <div className="mt-3">
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 400, color: DEEP_PURPLE, lineHeight: 1.4 }}>
                          {(work.title && work.titleEn.endsWith(work.title))
                            ? work.titleEn.slice(0, work.titleEn.length - work.title.length).trim()
                            : work.titleEn}
                        </p>
                        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 400, color: DEEP_PURPLE_MUTED, marginTop: '2px' }}>
                          {work.year}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
