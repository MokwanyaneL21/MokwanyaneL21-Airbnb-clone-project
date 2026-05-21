import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

/**
 * Top header component — shows logo, navigation,
 * and user greeting with dropdown when logged in.
 */
const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="header-logo">
          <span className="logo-icon">🏠</span>
          <span className="logo-text">airbnb</span>
          <span className="logo-admin">admin</span>
        </Link>
      </div>

      <nav className="header-nav">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/listings" className="nav-link">Listings</Link>
        <Link to="/listings/create" className="nav-link nav-link-primary">+ Add Listing</Link>
      </nav>

      <div className="header-right">
        {user ? (
          <div className="profile-menu">
            <button
              className="profile-btn"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span className="profile-avatar">👤</span>
              <span className="profile-name">Hi, {user.username}</span>
              <span className="dropdown-arrow">{dropdownOpen ? '▲' : '▼'}</span>
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <Link
                  to="/listings"
                  className="dropdown-item"
                  onClick={() => setDropdownOpen(false)}
                >
                  📋 View Listings
                </Link>
                <button
                  className="dropdown-item dropdown-logout"
                  onClick={handleLogout}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="become-host-link">Become a host</Link>
        )}
      </div>
    </header>
  );
};

export default Header;