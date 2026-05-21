import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './Dashboard.css';

/**
 * Dashboard — shows summary stats and quick action cards.
 */
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalListings: 0,
    totalReservations: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [listingsRes, reservationsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/accommodations'),
          axios.get('http://localhost:5000/api/reservations'),
        ]);
        setStats({
          totalListings: listingsRes.data.count,
          totalReservations: reservationsRes.data.count,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page">
      <Header />
      <main className="dashboard-main">
        <div className="dashboard-hero">
          <h1>Admin Dashboard</h1>
          <p>Manage your Airbnb listings and reservations</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">🏠</span>
            <div className="stat-info">
              <span className="stat-number">
                {loading ? '...' : stats.totalListings}
              </span>
              <span className="stat-label">Total Listings</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📅</span>
            <div className="stat-info">
              <span className="stat-number">
                {loading ? '...' : stats.totalReservations}
              </span>
              <span className="stat-label">Total Reservations</span>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">✅</span>
            <div className="stat-info">
              <span className="stat-number">Active</span>
              <span className="stat-label">System Status</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/listings" className="action-card">
            <span className="action-icon">📋</span>
            <h3>View Listings</h3>
            <p>See all property listings</p>
          </Link>
          <Link to="/listings/create" className="action-card">
            <span className="action-icon">➕</span>
            <h3>Add Listing</h3>
            <p>Create a new property</p>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;