export default function AboutGlassImage({ src, height }) {
  return (
    <div className="tog-about-glass-image tog-glass-sweep">
      <img src={src} alt="Creative team working" style={{ height }} />
    </div>
  );
}
