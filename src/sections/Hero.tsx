import { useState, useEffect } from 'react';

interface ScatteredLetter {
  char: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  fontSize: string;
  opacity: number;
  delay: number;
  gradientAngle: string;
  floatDuration: number;
  floatX: number;
  floatY: number;
}

const letters: ScatteredLetter[] = [
  { char: 'N', top: '16%', left: '6%', fontSize: 'clamp(40px, 5.5vw, 80px)', opacity: 0.8, delay: 0, gradientAngle: '135deg', floatDuration: 5, floatX: 4, floatY: -6 },
  { char: 'i', top: '12%', left: '22%', fontSize: 'clamp(32px, 4.2vw, 60px)', opacity: 0.65, delay: 0.06, gradientAngle: '120deg', floatDuration: 6, floatX: -3, floatY: 5 },
  { char: 'a', top: '14%', left: '36%', fontSize: 'clamp(36px, 4.8vw, 68px)', opacity: 0.72, delay: 0.12, gradientAngle: '100deg', floatDuration: 4.5, floatX: 5, floatY: 4 },
  { char: 'n', top: '12%', right: '36%', fontSize: 'clamp(34px, 4.5vw, 64px)', opacity: 0.7, delay: 0.18, gradientAngle: '80deg', floatDuration: 5.5, floatX: -4, floatY: -5 },
  { char: 'z', top: '17%', right: '22%', fontSize: 'clamp(30px, 4vw, 56px)', opacity: 0.6, delay: 0.24, gradientAngle: '60deg', floatDuration: 7, floatX: 3, floatY: 6 },
  { char: 'i', top: '12%', right: '8%', fontSize: 'clamp(28px, 3.8vw, 54px)', opacity: 0.55, delay: 0.30, gradientAngle: '45deg', floatDuration: 4, floatX: -5, floatY: -4 },
  { char: 'Z', top: '36%', right: '5%', fontSize: 'clamp(42px, 5.8vw, 82px)', opacity: 0.82, delay: 0.36, gradientAngle: '30deg', floatDuration: 6, floatX: 3, floatY: -5 },
  { char: 'h', top: '56%', right: '8%', fontSize: 'clamp(34px, 4.6vw, 66px)', opacity: 0.68, delay: 0.42, gradientAngle: '15deg', floatDuration: 5, floatX: -4, floatY: 6 },
  { char: 'a', bottom: '18%', right: '18%', fontSize: 'clamp(38px, 5vw, 72px)', opacity: 0.75, delay: 0.48, gradientAngle: '-30deg', floatDuration: 4.5, floatX: 5, floatY: 3 },
  { char: 'o', bottom: '10%', right: '6%', fontSize: 'clamp(36px, 4.8vw, 70px)', opacity: 0.7, delay: 0.54, gradientAngle: '-45deg', floatDuration: 6.5, floatX: -3, floatY: -5 },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #E8E4EB 0%, #DDD8E1 50%, #E8E4EB 100%)',
          opacity: 0.6,
        }}
      />

      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="liquid-wave" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.01"
              numOctaves="2"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="8s"
                values="0.015 0.01;0.02 0.012;0.015 0.01"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="12"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {letters.map((letter, index) => (
        <span
          key={index}
          className="hero-letter"
          data-float-x={letter.floatX}
          data-float-y={letter.floatY}
          data-float-duration={letter.floatDuration}
          style={{
            position: 'absolute',
            top: letter.top,
            left: letter.left,
            right: letter.right,
            bottom: letter.bottom,
            fontFamily: "'Noto Serif SC', 'Times New Roman', serif",
            fontSize: letter.fontSize,
            fontWeight: 400,
            textDecoration: 'none',
            cursor: 'default',
            filter: 'url(#liquid-wave)',
            opacity: visible ? letter.opacity : 0,
            transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
            transition: `opacity 1s ease-out ${letter.delay}s, transform 1s ease-out ${letter.delay}s`,
            lineHeight: 1,
            zIndex: 10,
            letterSpacing: '-0.02em',
            background: `linear-gradient(${letter.gradientAngle}, #4a5167 0%, #5c6379 40%, #4a5167 70%, #3d4459 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: visible ? `letterFloat-${index} ${letter.floatDuration}s ease-in-out infinite alternate` : 'none',
          }}
        >
          {letter.char}
        </span>
      ))}

      <style>{`
        ${letters.map((_, i) => {
          const l = letters[i];
          return `
          @keyframes letterFloat-${i} {
            0% { transform: translate(0, 0); }
            100% { transform: translate(${l.floatX}px, ${l.floatY}px); }
          }`;
        }).join('\n')}
      `}</style>
    </section>
  );
}
