import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { OutlineButton } from '../components/Buttons.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import { COLORS } from '../styles/tokens.js';
import { testimonials, teamMembers, stats } from '../data/siteData.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

export default function AboutPage({ goContact }) {
  const images = useSiteImages();
  const [testimonialIndex] = useState(0);
  const visibleTestimonials = [0, 1, 2].map((i) => testimonials[(testimonialIndex + i) % testimonials.length]);

  return (
    <div>
      <div style={{ position: 'relative', padding: 'clamp(110px, 20vw, 170px) clamp(20px, 5vw, 32px) clamp(60px, 10vw, 90px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={images.brand.captureEditorial} alt="Creative team meeting" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(21,15,15,0.87)' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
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
            Who We Are
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', margin: '0 0 20px', color: COLORS.cream }}>
            About Us
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(243,239,233,0.68)', margin: 0 }}>
            We are passionate storytellers dedicated to transforming ideas into compelling visual narratives that
            move, inspire, and captivate audiences worldwide.
          </p>
        </div>
      </div>

      <div style={{ background: COLORS.cream, color: COLORS.ink, padding: 'clamp(60px, 12vw, 100px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div className="tog-split-grid" style={{ gap: 64, alignItems: 'center', marginBottom: 90 }}>
            <div>
              <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)', margin: '0 0 24px' }}>
                Crafting Stories That Resonate
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: COLORS.inkMuted, margin: '0 0 18px' }}>
                Since our founding, we've been at the forefront of visual storytelling, combining cutting-edge
                technology with timeless narrative techniques to create content that moves, inspires, and captivates
                audiences.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: COLORS.inkMuted, margin: '0 0 18px' }}>
                Our team of creative professionals brings together diverse expertise in cinematography, editing,
                sound design, and post-production to deliver exceptional results that exceed expectations.
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: COLORS.inkMuted, margin: 0 }}>
                From intimate documentaries to large-scale commercial productions, we approach every project with the
                same level of passion, creativity, and attention to detail that has made us industry leaders.
              </p>
            </div>
            <div className="tog-about-glass-image">
              <img
                src={images.brand.aboutStudio}
                alt="Creative team working"
                style={{ height: 400 }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 24,
              background: COLORS.bg,
              color: COLORS.cream,
              borderRadius: 4,
              padding: '48px 32px',
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 34, color: COLORS.roseLight, marginBottom: 6 }}>{stat.number}</div>
                <div style={{ fontSize: 13, color: 'rgba(243,239,233,0.6)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: COLORS.bgMuted, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', marginBottom: 56 }}>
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
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: 0, color: COLORS.cream }}>
            What Do Clients Say
          </h2>
        </div>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1240, margin: '0 auto' }}>
          {visibleTestimonials.map((t) => (
            <TestimonialCard key={t.author} t={t} background="rgba(21,15,15,0.35)" />
          ))}
        </div>
      </div>

      <div style={{ background: COLORS.cream, color: COLORS.ink, padding: 'clamp(70px, 14vw, 120px) clamp(20px, 5vw, 32px)' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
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
              Our People
            </div>
            <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)', margin: '0 0 16px' }}>Meet the Team</h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: COLORS.inkMuted, margin: 0 }}>
              Meet the talented individuals who bring creativity, expertise, and passion to every project.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28 }}>
            {teamMembers.map((member) => (
              <Reveal key={member.name} className="tog-card-hover-light" style={{ background: '#fff', border: '1px solid rgba(21,15,15,0.08)', borderRadius: 8, padding: '36px 28px', textAlign: 'center', transitionDuration: '0.7s' }}>
                <div
                  style={{
                    width: 76,
                    height: 76,
                    borderRadius: '50%',
                    background: COLORS.wine,
                    color: COLORS.cream,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: 20,
                  }}
                >
                  {member.initials}
                </div>
                <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 18, margin: '0 0 6px' }}>{member.name}</h3>
                <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 12, letterSpacing: '0.05em', textTransform: 'uppercase', color: COLORS.wine, marginBottom: 14 }}>
                  {member.role}
                </div>
                <p style={{ fontSize: 13.5, lineHeight: 1.7, color: COLORS.inkMuted, margin: 0 }}>{member.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '0 clamp(20px, 5vw, 32px) clamp(70px, 14vw, 120px)' }}>
        <OutlineButton onClick={goContact} style={{ padding: '16px 34px' }}>
          Get In Touch
        </OutlineButton>
      </div>
    </div>
  );
}
