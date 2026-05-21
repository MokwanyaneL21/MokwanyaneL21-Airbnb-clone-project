import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

/**
 * Top header — logo, location search filter,
 * and profile section with login/logout dropdown.
 */
const Header = ({ onSearch }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const { login } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/locations?location=${encodeURIComponent(searchValue.trim())}`);
    } else {
      navigate('/locations');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      await login(loginData.email, loginData.password);
      setShowLogin(false);
      setLoginData({ email: '', password: '' });
    } catch (err) {
      setLoginError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  return (
    <>
      <header className="header">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <span className="logo-icon">🏠</span>
          <span className="logo-text">airbnb</span>
        </Link>

        {/* Search Filter */}
        <form className="header-search" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search destinations..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button type="submit" className="search-btn">🔍</button>
        </form>

        {/* Profile Section */}
        <div className="header-profile">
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
                    to="/locations"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    🏠 View Listings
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
            <button
              className="login-trigger-btn"
              onClick={() => setShowLogin(true)}
            >
              <span className="profile-avatar">👤</span>
              <span>Login</span>
            </button>
          )}
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Log in</h2>
              <button className="modal-close" onClick={() => setShowLogin(false)}>✕</button>
            </div>
            <form onSubmit={handleLogin} className="modal-form">
              {loginError && (
                <div className="modal-error">⚠️ {loginError}</div>
              )}
              <div className="modal-group">
                <label>Email</label>
                <input
                  type="text"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="modal-input"
                />
              </div>
              <div className="modal-group">
                <label>Password</label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="••••••••"
                  className="modal-input"
                />
              </div>
              <button type="submit" className="modal-btn">Log in</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;