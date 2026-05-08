// src/pages/LandingPage.jsx
import { useState, useEffect, useMemo } from "react";
import { getProjects } from "../services/projectsApi";
import ProjectCard from "../components/ProjectCard";
import SearchBar from "../components/SearchBar";
import "./LandingPage.css";

const CATEGORIES = ["All", "Full Stack", "Frontend", "AI/ML", "Mobile", "Other"];

export default function LandingPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await getProjects();
        setProjects(data);
      } catch {
        setError("Could not connect to the server. Make sure json-server is running on port 3001.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return projects.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.techStack || []).some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [projects, search, activeCategory]);

  return (
    <main className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-orb orb-1" />
          <div className="hero-orb orb-2" />
          <div className="hero-grid" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">✦ Portfolio</p>
          <h1 className="hero-title">
            Projects That <br />
            <span className="hero-highlight">Speak for Themselves</span>
          </h1>
          <p className="hero-sub">
            A curated collection of work — from ideas to shipped products.
          </p>
          <SearchBar value={search} onChange={setSearch} resultCount={filtered.length} />
        </div>
      </section>

      {/* Category filter */}
      <section className="filter-section">
        <div className="container">
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-section">
        <div className="container">
          {loading && (
            <div className="state-box">
              <div className="spinner" />
              <p>Loading projects...</p>
            </div>
          )}

          {error && (
            <div className="state-box error">
              <span className="state-icon">⚠</span>
              <p>{error}</p>
              <code>npm run server</code>
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="state-box">
              <span className="state-icon">◎</span>
              <p>No projects match your search.</p>
              <button className="btn-reset" onClick={() => { setSearch(""); setActiveCategory("All"); }}>
                Clear filters
              </button>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <>
              <div className="section-header">
                <h2 className="section-title">
                  {activeCategory === "All" ? "All Projects" : activeCategory}
                </h2>
                <span className="project-count">{filtered.length}</span>
              </div>
              <div className="projects-grid">
                {filtered.map((project, i) => (
                  <div key={project.id} style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
