import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.js';
import HomePage from './pages/HomePage.js';
import LocationPage from './pages/LocationPage.js';
import LocationDetailsPage from './pages/LocationDetailsPage.js';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/locations" element={<LocationPage />} />
          <Route path="/locations/:id" element={<LocationDetailsPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;