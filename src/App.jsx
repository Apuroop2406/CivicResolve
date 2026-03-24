import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ReportIssue from './pages/ReportIssue';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import MapView from './pages/MapView';
import LocationTracking from './pages/LocationTracking';
import './App.css';

const FloatingReportButton = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <button
      onClick={() => navigate('/report')}
      className="btn-primary hover-glow"
      style={{
        position: 'fixed',
        bottom: '2.5rem',
        right: '2.5rem',
        zIndex: 100,
        padding: '0.9rem 1.25rem',
        boxShadow: '0 16px 40px -14px rgba(0,0,0,0.55)',
      }}
    >
      Report Issue
    </button>
  );
};

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="app-container light-theme">
            <Helmet>
              <title>CivicResolve</title>
              <link rel="icon" type="image/png" href="/favicon.png" />
            </Helmet>
            <Navbar />
          <main className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/report" element={<ReportIssue />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/tracking" element={<LocationTracking />} />
            </Routes>
          </main>
          <FloatingReportButton />
        </div>
      </BrowserRouter>
    </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
