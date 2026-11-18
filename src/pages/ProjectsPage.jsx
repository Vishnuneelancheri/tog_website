import { useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { COLORS } from '../styles/tokens.js';
import { allProjects } from '../data/siteData.js';
import { useSiteImages } from '../hooks/useSiteImages.js';

export default function ProjectsPage({ projectVideos = {} }) {
  const images = useSiteImages();
  const [category, setCategory] = useState('All');
  const categoryNames = ['All', ...Array.from(new Set(allProjects.map((p) => p.category)))];
  const filtered = category === 'All' ? allProjects : allProjects.filter((p) => p.category === category);

  return (
    <div>
      <div style={{ position: 'relative', padding: 'clamp(110px, 20vw, 170px) clamp(20px, 5vw, 32px) clamp(60px, 10vw, 90px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={images.brand.captureEditorial} alt="Film reel" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(21,15,15,0.86)' }} />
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
            Our Portfolio
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 500, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', margin: '0 0 20px', color: COLORS.cream }}>
            Our Projects
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(243,239,233,0.68)', margin: 0 }}>
            Explore our diverse portfolio of visual storytelling across multiple genres and formats.
          </p>
        </div>
      </div>

      <div style={{ padding: 'clamp(36px, 8vw, 56px) clamp(20px, 5vw, 32px) 0', maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          {categoryNames.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                padding: '10px 22px',
                borderRadius: 20,
                cursor: 'pointer',
                background: c === category ? COLORS.wine : 'transparent',
                border: '1px solid rgba(243,239,233,0.2)',
                color: COLORS.cream,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 'clamp(36px, 8vw, 56px) clamp(20px, 5vw, 32px) clamp(70px, 14vw, 120px)', maxWidth: 1240, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} image={images.projects[project.id]} videoUrl={projectVideos[project.id]} />
          ))}
        </div>
      </div>
    </div>
  );
}
