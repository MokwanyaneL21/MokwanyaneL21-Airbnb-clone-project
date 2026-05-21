import React, { useState } from 'react';
import './Footer.css';

/**
 * Static footer with 4 columns of links,
 * copyright bar, social links, language and currency selectors.
 */
const Footer = () => {
  const [language, setLanguage] = useState('English');
  const [currency, setCurrency] = useState('ZAR');

  const footerLinks = {
    Support: [
      'Help Centre',
      'AirCover',
      'Safety information',
      'Supporting people with disabilities',
      'Cancellation options',
      'Our COVID-19 Response',
      'Report a neighbourhood concern',
    ],
    Community: [
      'Airbnb.org: disaster relief housing',
      'Support Afghan refugees',
      'Celebrating diversity & belonging',
      'Combating discrimination',
    ],
    Hosting: [
      'Try hosting',
      'AirCover for Hosts',
      'Explore hosting resources',
      'Visit our community forum',
      'How to host responsibly',
    ],
    Airbnb: [
      'Newsroom',
      'Learn about new features',
      'Letter from our founders',
      'Careers',
      'Investors',
      'Gift cards',
    ],
  };

  return (
    <footer className="footer">
      {/* ── Links Section ── */}
      <div className="footer-links">
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category} className="footer-column">
            <h3 className="footer-column-title">{category}</h3>
            <ul className="footer-link-list">
              {links.map((link) => (
                <li key={link}>
                  <a href="#!" className="footer-link">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Copyright Bar ── */}
      <div className="footer-bottom">
        <div className="footer-copyright">
          <span>© 2024 Airbnb, Inc.</span>
          <span className="footer-dot">·</span>
          <a href="#!" className="footer-bottom-link">Privacy</a>
          <span className="footer-dot">·</span>
          <a href="#!" className="footer-bottom-link">Terms</a>
          <span className="footer-dot">·</span>
          <a href="#!" className="footer-bottom-link">Sitemap</a>
          <span className="footer-dot">·</span>
          <a href="#!" className="footer-bottom-link">Company details</a>
        </div>

        <div className="footer-right">
          {/* Language Selector */}
          <select
            className="footer-selector"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option>English</option>
            <option>French</option>
            <option>Spanish</option>
            <option>German</option>
            <option>Portuguese</option>
          </select>

          {/* Currency Selector */}
          <select
            className="footer-selector"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option>ZAR</option>
            <option>USD</option>
            <option>EUR</option>
            <option>GBP</option>
            <option>JPY</option>
          </select>

          {/* Social Links */}
          <div className="footer-social">
            <a href="#!" className="social-link">📘</a>
            <a href="#!" className="social-link">🐦</a>
            <a href="#!" className="social-link">📸</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;