import React from 'react';
import ThreeScene from './ThreeScene';
import Logo from './Logo';

// About Section
function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <Logo size="xl" showText={true} />
            </div>
            <h2 className="text-4xl font-bold text-blue-900 mb-6">About Our Company</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              With over 25 years of experience in the logistics industry, Velocity Freight Logistics 
              has established itself as a trusted partner for businesses worldwide. We pride ourselves 
              on delivering fast, reliable, and cost-effective shipping solutions.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our global network spans across 150+ countries, ensuring your cargo reaches its 
              destination safely and on time, every time.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                <div className="text-3xl font-bold text-orange-500 mb-2">25+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <div className="text-3xl font-bold text-blue-500 mb-2">150+</div>
                <div className="text-gray-600">Countries Served</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg">
                <div className="text-3xl font-bold text-teal-500 mb-2">1M+</div>
                <div className="text-gray-600">Packages Delivered</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                <div className="text-3xl font-bold text-green-500 mb-2">99.8%</div>
                <div className="text-gray-600">On-Time Delivery</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-xl p-8 h-96">
              <ThreeScene animationType="about" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
