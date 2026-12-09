import { useParams, Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { getArtworkById, allArtworks } from '../data/artworks';
import { artworkThumbnail } from '../lib/images';

const DEEP_PURPLE = '#4a3866';
const DEEP_PURPLE_MUTED = '#9e8fb0';

export default function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [imageExpanded, setImageExpanded] = useState(false);

  const work = getArtworkById(Number(id));

  const categoryWorks = allArtworks.filter((w) => w.category === work?.category);
  const currentIndex = categoryWorks.findIndex((w) => w.id === Number(id));
  const prevWork = currentIndex > 0 ? categoryWorks[currentIndex - 1] : null;
  const nextWork = currentIndex < categoryWorks.length - 1 ? categoryWorks[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [id]);

  useEffect(() => {
    if (work) {
      setSelectedImage(work.image);
      setImageExpanded(false);
    }
  }, [work]);

  useEffect(() => {
    if (!imageExpanded) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setImageExpanded(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [imageExpanded]);

  if (!work) {
    return (
      <div
        style={{
          minHeight: '100vh',
          paddingTop: '120px',
          textAlign: 'center',
          backgroundColor: '#FFFFFF',
        }}
      >
        <p style={{ color: DEEP_PURPLE_MUTED, fontSize: '14px' }}>Work not found.</p>
        <Link
          to="/works"
          style={{
            fontSize: '13px',
            color: DEEP_PURPLE,
            textDecoration: 'none',
            borderBottom: `1px solid ${DEEP_PURPLE}`,
            paddingBottom: '2px',
          }}
        >
          Back to Works
        </Link>
      </div>
    );
  }

  const allImages = [work.image, ...work.detailImages];
  const backUrl = `/works/${work.category}`;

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
        <div className="mb-10">
          <Link
            to={backUrl}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DEEP_PURPLE_MUTED,
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.color = DEEP_PURPLE; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.color = DEEP_PURPLE_MUTED; }}
          >
            ← Works
          </Link>
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5" style={{ gap: '40px' }}>
            <div className="lg:col-span-3">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                {prevWork ? (
                  <button
                    onClick={() => navigate(`/work/${prevWork.id}`)}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: DEEP_PURPLE_MUTED,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = DEEP_PURPLE; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = DEEP_PURPLE_MUTED; }}
                  >
                    ‹ Prev
                  </button>
                ) : <span />}

                {nextWork ? (
                  <button
                    onClick={() => navigate(`/work/${nextWork.id}`)}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '12px',
                      letterSpacing: '0.05em',
                      color: DEEP_PURPLE_MUTED,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'color 0.3s ease',
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = DEEP_PURPLE; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = DEEP_PURPLE_MUTED; }}
                  >
                    Next ›
                  </button>
                ) : <span />}
              </div>

              <button
                type="button"
                onClick={() => setImageExpanded(true)}
                aria-label="View original image"
                style={{
                  position: 'relative',
                  display: 'block',
                  width: '100%',
                  aspectRatio: '4/3',
                  overflow: 'hidden',
                  padding: 0,
                  border: 0,
                  background: 'transparent',
                  cursor: 'zoom-in',
                }}
              >
                <img
                  src={selectedImage}
                  alt={work.titleEn}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    right: '12px',
                    bottom: '12px',
                    padding: '6px 10px',
                    background: 'rgba(255,255,255,0.88)',
                    color: DEEP_PURPLE,
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    letterSpacing: '0.04em',
                    opacity: 0.8,
                  }}
                >
                  Click to enlarge
                </span>
              </button>

              {imageExpanded && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Original artwork image"
                  onClick={() => setImageExpanded(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    background: 'rgba(20, 16, 24, 0.92)',
                    cursor: 'zoom-out',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Close enlarged image"
                    onClick={() => setImageExpanded(false)}
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '24px',
                      border: 0,
                      background: 'transparent',
                      color: '#fff',
                      fontSize: '32px',
                      lineHeight: 1,
                      cursor: 'pointer',
                    }}
                  >
                    ×
                  </button>
                  <img
                    src={selectedImage}
                    alt={work.titleEn}
                    onClick={(event) => event.stopPropagation()}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain',
                      cursor: 'default',
                    }}
                  />
                </div>
              )}

              {allImages.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    marginTop: '12px',
                    overflowX: 'auto',
                  }}
                >
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      style={{
                        width: '72px',
                        height: '72px',
                        flexShrink: 0,
                        border: selectedImage === img
                          ? `2px solid ${DEEP_PURPLE}`
                          : '2px solid transparent',
                        padding: 0,
                        cursor: 'pointer',
                        overflow: 'hidden',
                        opacity: selectedImage === img ? 1 : 0.5,
                        transition: 'opacity 0.3s ease, border-color 0.3s ease',
                      }}
                    >
                      <img
                        src={artworkThumbnail(img)}
                        alt={`view ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-2 flex flex-col justify-start">
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '28px',
                  fontWeight: 400,
                  color: DEEP_PURPLE,
                  lineHeight: 1.2,
                  marginBottom: '4px',
                }}
              >
                {(work.title && work.titleEn.endsWith(work.title))
                  ? work.titleEn.slice(0, work.titleEn.length - work.title.length).trim()
                  : work.titleEn}
              </h1>

              {work.title && (
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '16px',
                    color: DEEP_PURPLE,
                    marginBottom: '12px',
                  }}
                >
                  {work.title}
                </p>
              )}

              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: DEEP_PURPLE_MUTED,
                  lineHeight: 1.8,
                  marginBottom: '32px',
                }}
              >
                <p>{work.medium}</p>
                <p>{work.size}</p>
                <p>{work.year}</p>
              </div>

              {work.description && (
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    color: DEEP_PURPLE,
                    lineHeight: 1.7,
                  }}
                >
                  {work.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
