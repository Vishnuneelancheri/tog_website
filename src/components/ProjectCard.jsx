import { COLORS } from '../styles/tokens.js';
import { DEFAULT_IMAGES } from '../hooks/useSiteImages.js';

export default function ProjectCard({ project, image, videoUrl }) {
  const fallback = DEFAULT_IMAGES.projects[project.id];
  const PlayBadge = (
    <div
      style={{
        position: 'absolute',
        bottom: 14,
        left: 14,
        width: 44,
        height: 44,
        borderRadius: '50%',
        background: 'rgba(84,41,41,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 0,
          height: 0,
          borderTop: '7px solid transparent',
          borderBottom: '7px solid transparent',
          borderLeft: `11px solid ${COLORS.cream}`,
          marginLeft: 3,
        }}
      />
    </div>
  );

  const content = (
    <>
      <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
        <img
          src={image}
          alt={project.title}
          className="tog-img-zoom"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            if (fallback && e.currentTarget.src !== window.location.origin + fallback) {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallback;
            }
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            background: 'rgba(21,15,15,0.75)',
            color: COLORS.cream,
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            letterSpacing: '0.05em',
            padding: '5px 12px',
            borderRadius: 20,
          }}
        >
          {project.category}
        </div>
        {PlayBadge}
      </div>
      <div style={{ padding: 24 }}>
        <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: 17, margin: '0 0 10px', color: COLORS.cream }}>
          {project.title}
        </h3>
        <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'rgba(243,239,233,0.58)', margin: '0 0 16px' }}>{project.description}</p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 12, color: 'rgba(243,239,233,0.45)' }}>
          <span>{project.client}</span>
          <span>{project.year}</span>
          <span>{project.duration}</span>
        </div>
      </div>
    </>
  );

  const cardStyle = { background: COLORS.bgAlt, borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(243,239,233,0.1)' };

  // If a real video URL is configured for this project, wrap the whole
  // card in a link so the play badge actually opens the video.
  if (videoUrl) {
    return (
      <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="tog-card-hover" style={{ ...cardStyle, display: 'block' }}>
        {content}
      </a>
    );
  }

  return (
    <div className="tog-card-hover" style={cardStyle}>
      {content}
    </div>
  );
}
