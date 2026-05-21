import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './HomePage.css';

/**
 * Home Page — hero banner, inspiration sections,
 * experiences, ShopAirbnb, future getaways tabs, footer.
 */
const HomePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Beaches');

  const inspirationCards = [
    { city: 'New York', time: '1 hour away' },
    { city: 'Cape Town', time: '2 hours away' },
    { city: 'Paris', time: '8 hours away' },
    { city: 'Tokyo', time: '16 hours away' },
    { city: 'Sydney', time: '22 hours away' },
    { city: 'London', time: '10 hours away' },
  ];

  const tabs = ['Beaches', 'Mountains', 'Cities', 'Countryside', 'Islands'];

  const tabContent = {
    Beaches: ['Maldives', 'Bali', 'Miami Beach', 'Santorini', 'Phuket'],
    Mountains: ['Swiss Alps', 'Rocky Mountains', 'Himalayas', 'Andes', 'Dolomites'],
    Cities: ['New York', 'Paris', 'Tokyo', 'London', 'Cape Town'],
    Countryside: ['Tuscany', 'Provence', 'Cotswolds', 'Napa Valley', 'Bavaria'],
    Islands: ['Hawaii', 'Maldives', 'Ibiza', 'Mykonos', 'Bora Bora'],
  };

  return (
    <div className="home-page">
      <Header />

      {/* ── Hero Banner ── */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Find your next adventure</h1>
          <p className="hero-subtitle">
            Discover unique stays and experiences around the world
          </p>
          <button
            className="hero-btn"
            onClick={() => navigate('/locations')}
          >
            Start exploring
          </button>
        </div>
        <div className="hero-overlay" />
      </section>

      {/* ── Inspiration Section ── */}
      <section className="section">
        <div className="section-container">
          <h2 className="section-title">Inspiration for your next trip</h2>
          <div className="inspiration-grid">
            {inspirationCards.map((card) => (
              <div
                key={card.city}
                className="inspiration-card"
                onClick={() => navigate(`/locations?location=${card.city}`)}
              >
                <div className="inspiration-image">
                  <span className="inspiration-emoji">🏙️</span>
                </div>
                <div className="inspiration-info">
                  <h3>{card.city}</h3>
                  <p>{card.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Discover Experiences ── */}
      <section className="section section-gray">
        <div className="section-container">
          <h2 className="section-title">Discover Airbnb Experiences</h2>
          <div className="experiences-grid">
            <div className="experience-card experience-trip">
              <div className="experience-content">
                <h3>Things to do on your trip</h3>
                <p>Unique activities hosted by locals</p>
                <button className="experience-btn">Explore experiences</button>
              </div>
            </div>
            <div className="experience-card experience-home">
              <div className="experience-content">
                <h3>Things to do at home</h3>
                <p>Online experiences from anywhere</p>
                <button className="experience-btn">Explore online</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ShopAirbnb ── */}
      <section className="section">
        <div className="section-container">
          <div className="shop-grid">
            <div className="shop-text">
              <h2>Shop Airbnb gift cards</h2>
              <p>
                Give the gift of travel. Perfect for any occasion — birthdays,
                holidays, or just because.
              </p>
              <button className="shop-btn">Shop now</button>
            </div>
            <div className="shop-image">
              <div className="gift-card-visual">
                <span>🎁</span>
                <p>Airbnb Gift Card</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Future Getaways ── */}
      <section className="section section-gray">
        <div className="section-container">
          <h2 className="section-title">Inspiration for future getaways</h2>

          {/* Tabs */}
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'tab-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            <ul className="getaway-list">
              {tabContent[activeTab].map((place) => (
                <li
                  key={place}
                  className="getaway-item"
                  onClick={() => navigate(`/locations?location=${place}`)}
                >
                  <span className="getaway-icon">📍</span>
                  <div>
                    <strong>{place}</strong>
                    <p>Explore stays in {place}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;