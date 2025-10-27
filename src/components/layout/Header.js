import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ points, darkMode, setDarkMode }) => {
  const location = useLocation();

  const navItems = [
    { path: '/medications', label: 'Medications' },
    { path: '/mood-check', label: 'Mood Check' },
    { path: '/resources', label: 'Resources' },
    { path: '/achievements', label: 'Achievements' }
  ];

  return (
    <header className="web-header">
      <div className="header-content">
        <Link to="/" className="logo">
          <span className="logo-icon">🎮</span>
          <h1>Gaming Life</h1>
        </Link>
        <nav className="nav-menu">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="user-menu">
          <span className="points-badge">🏆 {points} pts</span>
          <button 
            className="dark-mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Light Mode" : "Dark Mode"}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button className="profile-btn">👤</button>
        </div>
      </div>
    </header>
  );
};

export default Header;