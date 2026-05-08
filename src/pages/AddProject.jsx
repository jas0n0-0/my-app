// src/pages/AddProject.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProject } from "../services/projectsApi";
import "./AddProject.css";

const CATEGORIES = ["Frontend", "Full Stack", "AI/ML", "Mobile", "Other"];

const EMPTY_FORM = {
  title: "",
  description: "",
  techStack: "",
  category: "Full Stack",
  githubUrl: "",
  liveUrl: "",
  imageUrl: "",
};

export default function AddProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setError("Title and description are required.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      await addProject({
        ...form,
        techStack: form.techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      navigate("/");
    } catch {
      setError("Failed to add project. Make sure json-server is running.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="add-page">
      <div className="add-container">
        <div className="add-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <div>
            <h1 className="add-title">Add New Project</h1>
            <p className="add-sub">Share what you've been building</p>
          </div>
        </div>

        <form className="project-form" onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label" htmlFor="title">
                Project Title <span className="required">*</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className="form-input"
                placeholder="e.g. E-Commerce Platform"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label className="form-label" htmlFor="description">
                Description <span className="required">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                className="form-input form-textarea"
                placeholder="Describe your project, what it does, and the problem it solves..."
                value={form.description}
                onChange={handleChange}
                rows={4}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="techStack">
                Tech Stack
              </label>
              <input
                id="techStack"
                name="techStack"
                type="text"
                className="form-input"
                placeholder="React, Node.js, MongoDB (comma separated)"
                value={form.techStack}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">
                Category
              </label>
              <select
                id="category"
                name="category"
                className="form-input form-select"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="githubUrl">
                GitHub URL
              </label>
              <input
                id="githubUrl"
                name="githubUrl"
                type="url"
                className="form-input"
                placeholder="https://github.com/..."
                value={form.githubUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="liveUrl">
                Live URL
              </label>
              <input
                id="liveUrl"
                name="liveUrl"
                type="url"
                className="form-input"
                placeholder="https://myproject.com"
                value={form.liveUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label className="form-label" htmlFor="imageUrl">
                Cover Image URL
              </label>
              <input
                id="imageUrl"
                name="imageUrl"
                type="url"
                className="form-input"
                placeholder="https://... (leave blank for random)"
                value={form.imageUrl}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Preview */}
          {form.imageUrl && (
            <div className="image-preview">
              <p className="form-label">Preview</p>
              <img src={form.imageUrl} alt="Preview" onError={(e) => (e.target.style.display = "none")} />
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => navigate("/")}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? "Adding..." : "Add Project ✦"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
