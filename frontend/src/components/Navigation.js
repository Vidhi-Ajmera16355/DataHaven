import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.js";
import { useAuth } from "../context/AuthContext.js";
import { Code, Sun, Moon, Menu, X } from "lucide-react";

const Navigation = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`nav ${isDarkMode ? "nav-dark" : "nav-light"}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={handleNavClick}>
          <Code className="logo-icon" />
          <span>DataHaven.ai</span>
        </Link>

        <div className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}>
          <a href="#features" onClick={handleNavClick}>
            Features
          </a>
          <a href="#how-it-works" onClick={handleNavClick}>
            How It Works
          </a>
          <a href="#about" onClick={handleNavClick}>
            About
          </a>
          <a href="#contact" onClick={handleNavClick}>
            Contact
          </a>
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isAuthenticated ? (
            <div className="user-menu">
              <span className="welcome-text">
                Welcome, {user?.name || user?.email?.split("@")[0]}!
              </span>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link
                to="/login"
                className="btn btn-outline"
                onClick={handleNavClick}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary"
                onClick={handleNavClick}
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
