import { useEffect, useRef, useState, type ReactNode } from 'react';

interface PistonChamberProps {
  id: string;
  title: string;
  subtitle: string;
  primaryColor: string;
  secondaryColor: string;
  children: ReactNode;
}

/**
 * Scroll-responsive Cyber/Minecraft piston-door section.
 * Doors drag smoothly open as the visitor enters the section, stay open while
 * viewing it, and smoothly slide shut when the visitor scrolls away.
 */
export function PistonChamber({
  id,
  title,
  subtitle,
  primaryColor,
  secondaryColor,
  children,
}: PistonChamberProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [openProgress, setOpenProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpenProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Distance from bottom entrance (vh * 0.92) to fully open zone (vh * 0.64)
      const enterStart = vh * 0.94;
      const enterFull = vh * 0.62;
      // Distance when leaving top (rect.bottom crosses vh * 0.34 down to vh * 0.08)
      const exitStart = vh * 0.36;
      const exitEnd = vh * 0.06;

      let progress = 0;

      if (rect.top >= enterStart || rect.bottom <= exitEnd) {
        progress = 0;
      } else if (rect.top <= enterFull && rect.bottom >= exitStart) {
        progress = 1;
      } else if (rect.top > enterFull) {
        progress = Math.min(1, Math.max(0, (enterStart - rect.top) / (enterStart - enterFull)));
      } else {
        progress = Math.min(1, Math.max(0, (rect.bottom - exitEnd) / (exitStart - exitEnd)));
      }

      setOpenProgress((prev) => (Math.abs(prev - progress) < 0.008 ? prev : progress));
    };

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const isOpen = openProgress > 0.65;
  const doorShiftPct = openProgress * 92;

  return (
    <section
      id={id}
      ref={sectionRef}
      className="chamber-section"
      aria-label={title}
    >
      {/* Scroll-Driven Rolling Piston Door Header */}
      <div className="piston-gate" data-open={isOpen ? 'true' : 'false'}>
        <div
          className="piston-beam"
          style={{
            background: `linear-gradient(90deg, transparent, ${primaryColor}, ${secondaryColor}, transparent)`,
            opacity: 0.25 + 0.75 * openProgress,
          }}
        />

        {/* Revealed Heading Plaque */}
        <div
          className="piston-plaque"
          style={{
            borderColor: primaryColor,
            opacity: 0.2 + 0.8 * openProgress,
            transform: `scale(${0.94 + 0.06 * openProgress})`,
          }}
        >
          <span
            className="piston-led"
            style={{
              backgroundColor: isOpen ? secondaryColor : '#64748B',
              boxShadow: isOpen ? `0 0 10px ${secondaryColor}` : 'none',
            }}
          />
          <span className="piston-title">{title}</span>
          <span className="piston-state" style={{ color: primaryColor }}>
            {isOpen ? 'OPEN' : 'SEALED'}
          </span>
        </div>

        {/* Left Metallic Piston Door */}
        <div
          className="piston-leaf piston-leaf-left"
          style={{
            transform: `translate3d(-${doorShiftPct}%, 0, 0)`,
          }}
        >
          <span className="piston-teeth">
            <i style={{ backgroundColor: primaryColor }} />
            <i style={{ backgroundColor: secondaryColor }} />
            <i style={{ backgroundColor: primaryColor }} />
          </span>
        </div>

        {/* Right Metallic Piston Door */}
        <div
          className="piston-leaf piston-leaf-right"
          style={{
            transform: `translate3d(${doorShiftPct}%, 0, 0)`,
          }}
        >
          <span className="piston-teeth">
            <i style={{ backgroundColor: primaryColor }} />
            <i style={{ backgroundColor: secondaryColor }} />
            <i style={{ backgroundColor: primaryColor }} />
          </span>
        </div>
      </div>

      <p className="chamber-subtitle">{subtitle}</p>

      {/* Chamber Content Unveils Smoothly as Doors Open */}
      <div
        className="chamber-body"
        style={{
          opacity: 0.25 + 0.75 * openProgress,
          transform: `translate3d(0, ${(1 - openProgress) * 14}px, 0)`,
        }}
      >
        {children}
      </div>
    </section>
  );
}
