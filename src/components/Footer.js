import React, { useState } from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import Logo from './Logo';

// Footer Component
function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    // TODO: Integrate with Supabase to store newsletter subscriptions
    console.log('Newsletter signup:', email);
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <Logo size="large" showText={true} textColor="white" />
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner in global logistics and freight management.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={() => window.open('https://facebook.com', '_blank')}
                className="text-gray-400 hover:text-blue-500 transition-colors transform hover:scale-110"
                title="Facebook"
              >
                <FaFacebook size={20} />
              </button>
              <button 
                onClick={() => window.open('https://twitter.com', '_blank')}
                className="text-gray-400 hover:text-blue-400 transition-colors transform hover:scale-110"
                title="Twitter"
              >
                <FaTwitter size={20} />
              </button>
              <button 
                onClick={() => window.open('https://instagram.com', '_blank')}
                className="text-gray-400 hover:text-pink-500 transition-colors transform hover:scale-110"
                title="Instagram"
              >
                <FaInstagram size={20} />
              </button>
              <button 
                onClick={() => window.open('https://linkedin.com', '_blank')}
                className="text-gray-400 hover:text-blue-600 transition-colors transform hover:scale-110"
                title="LinkedIn"
              >
                <FaLinkedin size={20} />
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('tracking')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Track Shipment
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">Freight Shipping</span></li>
              <li><span className="text-gray-400">Air Cargo</span></li>
              <li><span className="text-gray-400">Sea Cargo</span></li>
              <li><span className="text-gray-400">Warehousing</span></li>
              <li><span className="text-gray-400">Express Delivery</span></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to get updates on logistics trends and company news.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
              />
              <button
                onClick={handleNewsletterSubmit}
                className="bg-orange-500 px-4 py-2 rounded-r-lg hover:bg-orange-600 transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Velocity Freight Logistics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
