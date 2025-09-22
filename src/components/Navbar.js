import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';
import { ADMIN_CONFIG } from '../utils/adminConfig';
import Logo from './Logo';

// Navigation Component
function Navbar({ onShowAdmin }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const { user, signOut } = useAuth();
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleGetQuote = () => {
    scrollToSection('contact');
  };

  const handleAuthClick = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const isAdmin = ADMIN_CONFIG.isAdmin(user);
  
  return (
    <>
      <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <button 
                onClick={() => scrollToSection('home')} 
                className="hover:opacity-80 transition-opacity"
              >
                <Logo size="default" showText={true} />
              </button>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('tracking')} 
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Track Shipment
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-gray-700 hover:text-blue-900 transition-colors"
            >
              Contact
            </button>
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">
                  Welcome, {user.user_metadata?.full_name || user.email}
                  {isAdmin && <span className="ml-2 text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">ADMIN</span>}
                </span>
                {onShowAdmin && (
                  <button 
                    onClick={onShowAdmin}
                    className="bg-orange-600 text-white px-3 py-1 rounded-md hover:bg-orange-700 transition-colors font-medium text-sm"
                  >
                    Admin Dashboard
                  </button>
                )}
                <button 
                  onClick={handleSignOut}
                  className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
                >
                  Sign Out
                </button>
                <button 
                  onClick={handleGetQuote} 
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Get a Quote
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleAuthClick('signin')}
                  className="text-gray-700 hover:text-orange-500 transition-colors font-medium"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => handleAuthClick('signup')}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-900 focus:outline-none focus:text-blue-900"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            {/* Mobile Logo */}
            <div className="px-3 py-2 border-b border-gray-200 mb-2">
              <Logo size="small" showText={true} />
            </div>
            <button 
              onClick={() => scrollToSection('home')} 
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('tracking')} 
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900"
            >
              Track Shipment
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-900"
            >
              Contact
            </button>
            {user ? (
              <>
                <div className="px-3 py-2 text-gray-700">
                  <div className="flex items-center justify-between">
                    <span>Welcome, {user.user_metadata?.full_name || user.email}</span>
                    {isAdmin && <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">ADMIN</span>}
                  </div>
                </div>
                {onShowAdmin && (
                  <button 
                    onClick={onShowAdmin}
                    className="w-full text-left px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium"
                  >
                    🔧 Admin Dashboard
                  </button>
                )}
                <button 
                  onClick={handleSignOut}
                  className="w-full text-left px-3 py-2 text-gray-700 hover:text-orange-500"
                >
                  Sign Out
                </button>
                <button 
                  onClick={handleGetQuote} 
                  className="w-full text-left px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                  Get a Quote
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => handleAuthClick('signin')}
                  className="w-full text-left px-3 py-2 text-gray-700 hover:text-orange-500"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => handleAuthClick('signup')}
                  className="w-full text-left px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        mode={authMode}
      />
    </>
  );
}

export default Navbar;
