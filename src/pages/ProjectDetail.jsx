// src/pages/ProjectDetail.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProjectById, deleteProject } from "../services/projectsApi";
import { useAuth } from "../context/AuthContext";
import "./ProjectDetail.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProjectById(id);
        setProject(data);
      } catch {
        setError("Project not found.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${project.title}"?`)) return;
    await deleteProject(id);
    navigate("/");
  };

  if (loading) return (
    <div className="detail-state">
      <div className="spinner" />
      <p>Loading project...</p>
    </div>
  );

  if (error || !project) return (
    <div className="detail-state error">
      <span>⚠</span>
      <p>{error || "Project not found"}</p>
      <Link to="/" className="back-link">← Back to projects</Link>
    </div>
  );

  return (
    <main className="detail-page">
      <div className="detail-container">
        <div className="detail-nav">
          <Link to="/" className="back-link">← All Projects</Link>
          {user && (
            <button className="btn-delete" onClick={handleDelete}>
              Delete Project
            </button>
          )}
        </div>

        <div className="detail-hero">
          <img
            src={project.imageUrl || `https://picsum.photos/seed/${id}/1200/500`}
            alt={project.title}
            className="detail-image"
          />
        </div>

        <div className="detail-content">
          <div className="detail-main">
            {project.category && (
              <span className="detail-badge">{project.category}</span>
            )}
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-desc">{project.description}</p>

            <div className="detail-links">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="detail-link live">
                  ↗ View Live
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="detail-link github">
                  ⌥ Source Code
                </a>
              )}
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="sidebar-card">
              <h3>Tech Stack</h3>
              <div className="tech-list">
                {(project.techStack || []).map((tech) => (
                  <span key={tech} className="tech-chip">{tech}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
