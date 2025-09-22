import React, { useState, useEffect } from 'react';
import { supabase, TABLES } from '../lib/supabase';

// Services Section
function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from(TABLES.SERVICES)
          .select('*')
          .eq('active', true)
          .order('created_at', { ascending: true });

        if (error) {
          console.error('Error fetching services:', error);
          // Fallback to static data
          setServices([
            {
              title: "Freight Shipping",
              description: "Reliable ground transportation for all your cargo needs",
              icon: "🚛"
            },
            {
              title: "Air Cargo",
              description: "Fast international shipping by air for urgent deliveries",
              icon: "✈️"
            },
            {
              title: "Sea Cargo",
              description: "Cost-effective ocean freight for large shipments",
              icon: "🚢"
            },
            {
              title: "Warehousing",
              description: "Secure storage solutions with inventory management",
              icon: "🏢"
            },
            {
              title: "Express Delivery",
              description: "Same-day and next-day delivery services",
              icon: "⚡"
            }
          ]);
        } else {
          setServices(data || []);
        }
      } catch (err) {
        console.error('Error fetching services:', err);
        // Fallback to static data
        setServices([
          {
            title: "Freight Shipping",
            description: "Reliable ground transportation for all your cargo needs",
            icon: "🚛"
          },
          {
            title: "Air Cargo",
            description: "Fast international shipping by air for urgent deliveries",
            icon: "✈️"
          },
          {
            title: "Sea Cargo",
            description: "Cost-effective ocean freight for large shipments",
            icon: "🚢"
          },
          {
            title: "Warehousing",
            description: "Secure storage solutions with inventory management",
            icon: "🏢"
          },
          {
            title: "Express Delivery",
            description: "Same-day and next-day delivery services",
            icon: "⚡"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive logistics solutions tailored to your business needs
          </p>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id || index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Services;
