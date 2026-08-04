import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        🍫 <span>CodeLoom</span>
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/home">🏠 Home</Link>
        </li>

        <li>
          <Link to="/python">🐍 Python</Link>
        </li>

        <li>
          <Link to="/sql">💾 SQL</Link>
        </li>

        <li>
          <Link to="/notes">📝 My Notes</Link>
        </li>

        <li>
          <Link to="/create">➕ Create Note</Link>
        </li>

        <li>
          <Link to="/profile">👤 Profile</Link>
        </li>

      </ul>

      <div className="right-section">

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          🚪 Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;