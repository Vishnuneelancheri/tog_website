import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { PrimaryButton, OutlineButton, CarouselArrow } from '../components/Buttons.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import { COLORS } from '../styles/tokens.js';
import { processSteps, videoTypes, testimonials, clientPlaceholders, extractYouTubeId } from '../data/siteData.js';
import { useSiteImages, DEFAULT_IMAGES } from '../hooks/useSiteImages.js';

export default function HomePage({ goProjects, goServices, goAbout, goContact, showreelUrl }) {
  const images = useSiteImages();
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const titleRef = useRef(null);
  const videoWrapRef = useRef(null);
  const rowRef = useRef(null);
  const thumbRef = useRef(null);
  const rafRef = useRef(null);

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const nextTestimonial = () => setTestimonialIndex((i) => (i + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const visibleTestimonials = [0, 1, 2].map((i) => {
    const idx = (testimonialIndex + i) % testimonials.length;
    return { ...testimonials[idx], featured: i === 1 ? 'rgba(84,41,41,0.4)' : 'rgba(243,239,233,0.04)' };
  });

  const showreelId = extractYouTubeId(showreelUrl) || 'K_ffJVoX2ig';
  const showreelSrc = `https://www.youtube-nocookie.com/embed/${showreelId}?autoplay=1&mute=1&loop=1&playlist=${showreelId}&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&enablejsapi=1`;

  const updateShowreel = useCallback(() => {
    try {
      const sectionEl = sectionRef.current;
      const stickyEl = stickyRef.current;
      const titleEl = titleRef.current;
      const videoWrapEl = videoWrapRef.current;
      if (sectionEl && titleEl && videoWrapEl) {
        const rect = sectionEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = rect.height - vh;
        const scrolled = -rect.top;
        let p = total > 0 ? scrolled / total : 0;
        p = Math.max(0, Math.min(1, p));

        if (stickyEl) {
          if (rect.top > 0) {
            stickyEl.style.position = 'absolute';
            stickyEl.style.top = '0px';
          } else if (rect.bottom < vh) {
            stickyEl.style.position = 'absolute';
            stickyEl.style.top = `${rect.height - vh}px`;
          } else {
            stickyEl.style.position = 'fixed';
            stickyEl.style.top = '0px';
          }
          const fadeIn = Math.min(1, p / 0.08);
          stickyEl.style.opacity = String(fadeIn);
        }

        const titleScale = 1 - p * 0.7;
        const titleOpacity = Math.max(0, 1 - p / 0.5);
        titleEl.style.transform = `translateX(-50%) scale(${titleScale})`;
        titleEl.style.opacity = String(titleOpacity);

        const videoWidthVw = 46 + p * 54;
        const videoHeightVh = 34 + p * 66;
        const videoTopVh = 46 - p * 46;
        const videoRadius = 21 - p * 21;
        videoWrapEl.style.width = `${videoWidthVw}vw`;
        videoWrapEl.style.height = `${videoHeightVh}vh`;
        videoWrapEl.style.top = `${videoTopVh}vh`;
        videoWrapEl.style.borderRadius = `${videoRadius}px`;
      }
    } catch (e) {
      /* no-op */
    }
  }, []);

  const updateVideoTypesProgress = useCallback(() => {
    const row = rowRef.current;
    const thumb = thumbRef.current;
    if (!row || !thumb) return;
    const maxScroll = row.scrollWidth - row.clientWidth;
    const ratio = maxScroll > 0 ? row.scrollLeft / maxScroll : 0;
    const thumbPct = Math.max(10, (row.clientWidth / row.scrollWidth) * 100);
    thumb.style.width = `${thumbPct}%`;
    thumb.style.transform = `translateX(${((ratio * (100 - thumbPct)) / thumbPct) * 100}%)`;
  }, []);

  useEffect(() => {
    const loop = () => {
      updateShowreel();
      rafRef.current = requestAnimationFrame(loop);
    };
    window.addEventListener('scroll', updateShowreel, { passive: true, capture: true });
    document.addEventListener('scroll', updateShowreel, { passive: true, capture: true });
    updateShowreel();
    rafRef.current = requestAnimationFrame(loop);

    const row = rowRef.current;
    if (row) {
      row.addEventListener('scroll', updateVideoTypesProgress, { passive: true });
      updateVideoTypesProgress();
    }

    return () => {
      window.removeEventListener('scroll', updateShowreel, { capture: true });
      document.removeEventListener('scroll', updateShowreel, { capture: true });
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (row) row.removeEventListener('scroll', updateVideoTypesProgress);
    };
  }, [updateShowreel, updateVideoTypesProgress]);

  return (
    <div>
      {/* Hero */}
      <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={images.brand.hero} alt="TOG Pictures — dark studio portrait" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(21,15,15,0.75), rgba(21,15,15,0.9))' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1240, margin: '0 auto', padding: 'clamp(120px, 22vw, 160px) clamp(20px, 5vw, 32px) clamp(70px, 12vw, 120px)', width: '100%' }}>
          <div style={{ width: 48, height: 2, background: COLORS.roseMid, marginBottom: 20 }} />
          <div
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: COLORS.roseLight,
              marginBottom: 24,
            }}
          >
            Visuals That Speak Beyond Words
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: 'italic',
              fontWeight: 500,
              fontSize: 'clamp(2.6rem, 6vw, 5.2rem)',
              lineHeight: 1.08,
              margin: '0 0 28px',
              maxWidth: 900,
              color: COLORS.cream,
            }}
          >
            Capturing Moments,
            <br />
            Crafting Stories
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: 'rgba(243,239,233,0.72)', maxWidth: 540, margin: '0 0 44px', fontWeight: 300 }}>
            We create powerful visuals that inspire, engage, and leave a lasting impact &mdash; from commercials and
            corporate films to social content, crafted with expert storytelling.
          </p>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <PrimaryButton onClick={goProjects}>View Our Work</PrimaryButton>
            <OutlineButton onClick={goContact}>Book a Shoot</OutlineButton>
          </div>
        </div>
      </div>

      {/* Showreel scroll-jack section */}
      <div id="tog-showreel-section" ref={sectionRef} style={{ position: 'relative', height: '250vh', background: COLORS.bg }}>
        <div
          id="tog-showreel-sticky"
          ref={stickyRef}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', overflow: 'hidden', background: COLORS.bg, zIndex: 50 }}
        >
          <div
            id="tog-showreel-title"
            ref={titleRef}
            style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center', pointerEvents: 'none', zIndex: 10 }}
          >
            <h2
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(2rem, 8vw, 6rem)',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                color: COLORS.cream,
                margin: 0,
                whiteSpace: 'nowrap',
              }}
            >
              Showreel
            </h2>
          </div>
          <div
            id="tog-showreel-video-wrap"
            ref={videoWrapRef}
            style={{
              position: 'absolute',
              left: '50%',
              top: '46vh',
              transform: 'translateX(-50%)',
              width: '46vw',
              height: '34vh',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(0,0,0,0.55)',
              background: '#000',
              borderRadius: 21,
              willChange: 'width, height, top, border-radius',
              zIndex: 20,
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <iframe
                title="TOG Pictures showreel"
                src={showreelSrc}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  display: 'block',
                  pointerEvents: 'none',
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>

      {/* Client marquee */}
      <div style={{ background: COLORS.bg, padding: '0 0 100px', overflow: 'hidden' }}>
        <Reveal style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px', textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: COLORS.cream, margin: '56px 0 0' }}>
            Standing Tall with Our Clients
          </h2>
        </Reveal>
        <div style={{ position: 'relative', padding: '24px 0', borderTop: '1px solid rgba(243,239,233,0.12)', borderBottom: '1px solid rgba(243,239,233,0.12)' }}>
          <div style={{ display: 'flex', width: 'max-content', gap: 40, animation: 'tog-marquee 30s linear infinite' }}>
            {[...clientPlaceholders, ...clientPlaceholders].map((client, i) => (
              <div
                key={i}
                style={{
                  flexShrink: 0,
                  width: 180,
                  height: 72,
                  border: '1px solid rgba(243,239,233,0.18)',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  color: 'rgba(243,239,233,0.45)',
                }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What we do — process grid */}
      <div style={{ background: COLORS.cream, color: COLORS.ink, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <Reveal style={{ maxWidth: 640, margin: '0 auto 64px', textAlign: 'center' }}>
            <div style={{ width: 40, height: 2, background: COLORS.wine, margin: '0 auto 18px' }} />
            <div
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.wine,
                marginBottom: 18,
              }}
            >
              What We Do
            </div>
            <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)', lineHeight: 1.15, margin: 0 }}>
              Creative Solutions for Every Vision
            </h2>
          </Reveal>
          <div className="tog-process-grid">
            {processSteps.map((step) => (
              <Reveal
                key={step.n}
                className="tog-process-card tog-card-hover-light"
                style={{
                  position: 'relative',
                  background: '#fff',
                  border: '1px solid rgba(21,15,15,0.08)',
                  borderRadius: 12,
                  padding: '44px 30px 32px',
                  boxShadow: '0 4px 18px rgba(21,15,15,0.06)',
                }}
              >
                <div
                  className="tog-process-badge"
                  style={{
                    position: 'absolute',
                    top: -24,
                    left: 30,
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: COLORS.cream,
                    border: `2px solid ${COLORS.wine}`,
                    color: COLORS.wine,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: 16,
                  }}
                >
                  {step.n}
                </div>
                <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 21, margin: '14px 0 12px' }}>{step.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.7, color: COLORS.inkMuted, margin: 0 }}>{step.description}</p>
                <div style={{ width: 36, height: 3, borderRadius: 2, background: COLORS.wine, marginTop: 22, opacity: 0.5 }} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Video types horizontal scroller */}
      <div style={{ background: COLORS.bg, padding: '120px 0' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px' }}>
          <Reveal style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 56px' }}>
            <div
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.roseLight,
                marginBottom: 18,
              }}
            >
              Our Work
            </div>
            <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: '0 0 16px', color: COLORS.cream }}>
              Experienced in Various Video Types
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(243,239,233,0.6)', margin: 0 }}>
              From documentaries to commercials, we craft compelling visual stories across every format and genre.
            </p>
          </Reveal>
        </div>
        <div
          id="tog-videotypes-row"
          ref={rowRef}
          className="tog-hide-scrollbar"
          style={{ maxWidth: 1240, margin: '0 auto', padding: '0 32px', display: 'flex', gap: 20, overflowX: 'auto', overflowY: 'hidden' }}
        >
          {videoTypes.map((vt) => (
            <Reveal
              key={vt.n}
              className="tog-card-hover"
              style={{
                flex: '0 0 280px',
                height: 320,
                background: COLORS.bgAlt,
                border: '1px solid rgba(243,239,233,0.1)',
                borderRadius: 8,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                transitionDuration: '0.7s',
              }}
            >
              <div style={{ position: 'relative', height: 130, overflow: 'hidden', flexShrink: 0 }}>
                <img
                  src={images.videoTypes[vt.n]}
                  alt={vt.title}
                  className="tog-img-zoom"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    const fallback = DEFAULT_IMAGES.videoTypes[vt.n];
                    if (fallback && e.currentTarget.src !== window.location.origin + fallback) {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallback;
                    }
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(21,15,15,0) 40%, rgba(21,15,15,0.85))' }} />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 14,
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: 12,
                    letterSpacing: '0.08em',
                    color: COLORS.roseLight,
                  }}
                >
                  {vt.n}
                </div>
              </div>
              <div style={{ padding: '18px 20px 22px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 17, margin: 0, color: COLORS.cream }}>{vt.title}</h3>
                <p
                  style={{
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    color: 'rgba(243,239,233,0.58)',
                    margin: 0,
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {vt.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <div style={{ width: 200, height: 4, borderRadius: 2, background: 'rgba(243,239,233,0.15)', margin: '28px auto 0', overflow: 'hidden' }}>
          <div id="tog-videotypes-thumb" ref={thumbRef} style={{ height: '100%', width: '20%', background: COLORS.roseMid, borderRadius: 2, transform: 'translateX(0%)' }} />
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <PrimaryButton onClick={goProjects} style={{ padding: '17px 36px' }}>
            Explore All Categories
          </PrimaryButton>
        </div>
      </div>

      {/* About teaser */}
      <div style={{ background: COLORS.bgMuted, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div className="tog-split-grid" style={{ maxWidth: 1240, margin: '0 auto', gap: 64, alignItems: 'center' }}>
          <Reveal>
            <div
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.roseLight,
                marginBottom: 18,
              }}
            >
              About Us
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)',
                lineHeight: 1.2,
                margin: '0 0 22px',
                color: COLORS.cream,
              }}
            >
              Crafting Stories That Inspire
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(243,239,233,0.68)', margin: '0 0 36px', maxWidth: 480 }}>
              We are passionate storytellers dedicated to transforming ideas into compelling visual narratives. Our
              creative expertise combines cutting-edge technology with timeless storytelling techniques.
            </p>
            <div style={{ display: 'flex', gap: 40, marginBottom: 40 }}>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 26, color: COLORS.cream }}>10+</div>
                <div style={{ fontSize: 13, color: 'rgba(243,239,233,0.5)' }}>Years</div>
              </div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 26, color: COLORS.roseLight }}>500+</div>
                <div style={{ fontSize: 13, color: 'rgba(243,239,233,0.5)' }}>Projects</div>
              </div>
              <div>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 26, color: COLORS.cream }}>50+</div>
                <div style={{ fontSize: 13, color: 'rgba(243,239,233,0.5)' }}>Awards</div>
              </div>
            </div>
            <OutlineButton onClick={goAbout} style={{ padding: '15px 30px' }}>
              Learn More About Us
            </OutlineButton>
          </Reveal>
          <div style={{ position: 'relative' }}>
            <img
              src={images.brand.aboutStudio}
              alt="Creative team working"
              style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: 4 }}
            />
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background: COLORS.bg, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <Reveal style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
            <div
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.roseLight,
                marginBottom: 18,
              }}
            >
              Client Stories
            </div>
            <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: '0 0 16px', color: COLORS.cream }}>
              What Do Clients Say
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(243,239,233,0.6)', margin: 0 }}>
              Real testimonials from clients who trusted us with their vision and got extraordinary results.
            </p>
          </Reveal>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <CarouselArrow onClick={prevTestimonial} label="←" />
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', flex: 1 }}>
              {visibleTestimonials.map((t, i) => (
                <TestimonialCard key={t.author + i} t={t} background={t.featured} />
              ))}
            </div>
            <CarouselArrow onClick={nextTestimonial} label="→" />
          </div>
        </div>
      </div>
    </div>
  );
}
