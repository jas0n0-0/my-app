// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  const handleAddClick = () => {
    if (user) {
      navigate("/add");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">⬡</span>
        <span className="brand-text">DevShowcase</span>
      </Link>

      <div className="navbar-actions">
        <button className="btn-add" onClick={handleAddClick}>
          + Add Project
        </button>

        {user ? (
          <div className="user-menu">
            <img
              src={user.photoURL || "https://ui-avatars.com/api/?name=" + user.displayName}
              alt={user.displayName}
              className="user-avatar"
              title={user.displayName}
            />
            <button className="btn-logout" onClick={logout}>
              Sign Out
            </button>
          </div>
        ) : (
          <button className="btn-login" onClick={login}>
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
