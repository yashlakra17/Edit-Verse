import { Play } from "lucide-react";

export default function ProjectCard({ project, onOpen }) {
  const { title, category, description, video, hue } = project;
  const poster = {
    background: `radial-gradient(circle at 30% 20%, hsla(${hue}, 90%, 60%, 0.55), transparent 55%), radial-gradient(circle at 80% 90%, hsla(${hue + 40}, 90%, 45%, 0.5), transparent 55%), #0c0c12`,
  };

  // Preview video plays silently on hover / keyboard focus
  const play = (e) => e.currentTarget.querySelector("video")?.play().catch(() => {});
  const stop = (e) => {
    const v = e.currentTarget.querySelector("video");
    if (v) { v.pause(); v.currentTime = 0; }
  };

  return (
    <button className="project-card" onClick={() => onOpen(project)} onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop} aria-label={`Open preview: ${title}`}>
      <div className="project-media">
        <div className="project-poster" style={poster} />
        <video src={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <span className="demo-badge">Demo project</span>
        <span className="project-play"><Play size={24} fill="currentColor" aria-hidden="true" /></span>
      </div>
      <div className="project-body">
        <span className="project-cat">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </button>
  );
}
