// src/components/ProjectCard.jsx
import { Link } from "react-router-dom";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const { id, title, description, techStack = [], imageUrl, category, liveUrl, githubUrl } = project;

  return (
    <article className="project-card">
      <div className="card-image-wrap">
        <img
          src={imageUrl || `https://picsum.photos/seed/${id}/600/340`}
          alt={title}
          className="card-image"
          loading="lazy"
        />
        {category && <span className="card-badge">{category}</span>}
      </div>

      <div className="card-body">
        <h3 className="card-title">
          <Link to={`/projects/${id}`}>{title}</Link>
        </h3>
        <p className="card-desc">{description}</p>

        <div className="card-tech">
          {techStack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="card-links">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="card-link live">
              ↗ Live
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="card-link github">
              ⌥ Code
            </a>
          )}
          <Link to={`/projects/${id}`} className="card-link details">
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
