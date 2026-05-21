import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './ViewListings.css';

/**
 * ViewListings — displays all property listings
 * with options to edit or delete each one.
 */
const ViewListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteMessage, setDeleteMessage] = useState('');

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/accommodations');
      setListings(res.data.data);
    } catch (err) {
      setError('Failed to load listings. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await axios.delete(`http://localhost:5000/api/accommodations/${id}`);
      setListings(listings.filter((l) => l._id !== id));
      setDeleteMessage(`"${title}" deleted successfully.`);
      setTimeout(() => setDeleteMessage(''), 3000);
    } catch (err) {
      setError('Failed to delete listing.');
    }
  };

  return (
    <div className="page">
      <Header />
      <main className="listings-main">
        <div className="listings-header">
          <div>
            <h1>All Listings</h1>
            <p>{listings.length} properties found</p>
          </div>
          <Link to="/listings/create" className="btn-primary">
            + Add New Listing
          </Link>
        </div>

        {/* Feedback messages */}
        {deleteMessage && (
          <div className="success-banner">✅ {deleteMessage}</div>
        )}
        {error && <div className="error-banner">⚠️ {error}</div>}

        {/* Loading */}
        {loading && <div className="loading">Loading listings...</div>}

        {/* Listings */}
        {!loading && listings.length === 0 && (
          <div className="empty-state">
            <span>🏠</span>
            <h3>No listings yet</h3>
            <p>Create your first listing to get started.</p>
            <Link to="/listings/create" className="btn-primary">
              + Add Listing
            </Link>
          </div>
        )}

        <div className="listings-grid">
          {listings.map((listing) => (
            <div key={listing._id} className="listing-card">
              {/* Image */}
              <div className="listing-image">
                {listing.images && listing.images.length > 0 ? (
                  <img src={listing.images[0]} alt={listing.title}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <div className="image-placeholder">🏠</div>
                )}
                <span className="listing-type">{listing.type}</span>
              </div>

              {/* Details */}
              <div className="listing-details">
                <h3 className="listing-title">{listing.title}</h3>
                <p className="listing-location">📍 {listing.location}</p>
                <div className="listing-meta">
                  <span>🛏 {listing.bedrooms} beds</span>
                  <span>🛁 {listing.bathrooms} baths</span>
                  <span>👥 {listing.guests} guests</span>
                </div>
                <div className="listing-footer">
                  <span className="listing-price">
                    <strong>${listing.price}</strong> / night
                  </span>
                  <div className="listing-actions">
                    <Link
                      to={`/listings/edit/${listing._id}`}
                      className="btn-edit"
                    >
                      ✏️ Edit
                    </Link>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(listing._id, listing.title)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ViewListings;