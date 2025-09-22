import React from 'react';

// Hero Section
function Hero() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Modern Shipment Background with Animated Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 animate-grid-move" style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}></div>
        </div>

        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0">
          {/* Large Container-like Shapes */}
          <div className="absolute top-20 left-10 w-16 h-10 bg-orange-500 opacity-30 rounded transform rotate-12 animate-bounce-slow"></div>
          <div className="absolute top-40 right-20 w-20 h-12 bg-teal-400 opacity-25 rounded transform -rotate-6 animate-float"></div>
          <div className="absolute bottom-32 left-1/4 w-12 h-8 bg-blue-400 opacity-30 rounded transform rotate-45 animate-drift"></div>
          <div className="absolute top-60 left-1/3 w-14 h-9 bg-orange-400 opacity-20 rounded transform -rotate-12 animate-float-delayed"></div>
          <div className="absolute bottom-40 right-1/3 w-18 h-11 bg-teal-500 opacity-25 rounded transform rotate-30 animate-bounce-slow"></div>

          {/* Route Lines */}
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-30 animate-pulse"></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-20 animate-pulse-delayed"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-25 animate-pulse"></div>

          {/* Moving Dots (representing shipments) */}
          <div className="absolute top-1/4 w-2 h-2 bg-orange-500 rounded-full animate-move-right"></div>
          <div className="absolute top-1/2 w-2 h-2 bg-teal-400 rounded-full animate-move-left"></div>
          <div className="absolute top-3/4 w-2 h-2 bg-blue-400 rounded-full animate-move-right-delayed"></div>
        </div>

        {/* Digital Network Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 400">
            <defs>
              <pattern id="network" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="2" fill="white" opacity="0.5">
                  <animate attributeName="opacity" values="0.2;0.8;0.2" dur="3s" repeatCount="indefinite" />
                </circle>
                <line x1="50" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.5" opacity="0.3" />
                <line x1="50" y1="50" x2="50" y2="100" stroke="white" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#network)" />
          </svg>
        </div>

        {/* Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-indigo-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white px-4 max-w-5xl">
          <div className="mb-6 inline-block">
            <div className="flex items-center justify-center space-x-4 text-orange-400 mb-4">
              <div className="w-12 h-px bg-orange-400"></div>
              <span className="text-sm font-medium tracking-widest uppercase">Global Logistics Leader</span>
              <div className="w-12 h-px bg-orange-400"></div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-blue-100 to-teal-200 bg-clip-text text-transparent">
              Fast. Reliable. Global.
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto text-gray-300 leading-relaxed">
            Advanced logistics solutions powered by cutting-edge technology and global expertise
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('tracking')}
              className="group btn-primary"
            >
              <span className="flex items-center">
                Track Shipment
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
            
            <button 
              onClick={() => scrollToSection('contact')}
              className="group btn-secondary"
            >
              <span className="flex items-center">
                Get Quote
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
            </button>
          </div>
          
          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-2xl md:text-3xl font-bold text-orange-400 mb-1">150+</div>
              <div className="text-sm text-gray-300">Countries Served</div>
            </div>
            <div className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-2xl md:text-3xl font-bold text-teal-400 mb-1">1M+</div>
              <div className="text-sm text-gray-300">Shipments Delivered</div>
            </div>
            <div className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10">
              <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1">99.8%</div>
              <div className="text-sm text-gray-300">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
