// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import StorageUnits from './components/StorageUnits';
import BookingForm from './components/BookingForm';
import BookingsList from './components/BookingsList';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';

import PricingPlans from './components/PricingPlans';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import RentUnit from './components/RentUnit';
import About from './components/About';
import Services from './components/Services';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    fetchData();
    // Check if admin is already logged in
    const token = localStorage.getItem('admin_token');
    const user = localStorage.getItem('admin_user');
    if (token && user) {
      setIsAdminLoggedIn(true);
    }
  }, []);

  const fetchData = async () => {
    try {
      console.log('Fetching units...');
      const unitsRes = await fetch('/api/units');
      const unitsData = await unitsRes.json();
      console.log('Units received:', unitsData);
      
      setUnits(unitsData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleAdminLogin = (admin) => {
    setIsAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <>
                  <HeroSection />
                  <HowItWorks />

                  <StorageUnits units={units} loading={loading} onRefresh={fetchData} />
                  <PricingPlans />
                </>
              } 
            />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/storage" element={<StorageUnits units={units} loading={loading} onRefresh={fetchData} />} />
            <Route path="/rent" element={<RentUnit units={units} loading={loading} />} />
            <Route path="/book/:unitId" element={<BookingForm units={units} />} />
            <Route path="/bookings" element={<BookingsList />} />
            <Route path="/admin-secret-login" element={
              isAdminLoggedIn ? 
                <AdminDashboard onLogout={handleAdminLogout} /> : 
                <AdminLogin onLogin={handleAdminLogin} />
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;