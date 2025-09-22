import React, { useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TrackingSection from './components/TrackingSection';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import AdminGuard from './components/AdminGuard';
import { ADMIN_CONFIG } from './utils/adminConfig';
import './index.css';

// Main App Component
function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { user } = useAuth();

  const showAdminDashboard = () => setCurrentPage('admin');
  const showHomePage = () => setCurrentPage('home');

  if (currentPage === 'admin') {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-gray-50">
          <div className="bg-white shadow-sm border-b">
            <div className="container mx-auto px-4 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <button
                  onClick={showHomePage}
                  className="text-orange-600 hover:text-orange-800 font-medium"
                >
                  ← Back to Website
                </button>
              </div>
            </div>
          </div>
          <AdminDashboard />
        </div>
      </AdminGuard>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onShowAdmin={ADMIN_CONFIG.isAdmin(user) ? showAdminDashboard : null} />
      <Hero />
      <Services />
      <TrackingSection />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
