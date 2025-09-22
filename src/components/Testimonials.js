import React, { useState, useEffect } from 'react';
import { testimonialService } from '../services/testimonialService';

// Testimonials Section
function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const { data, error } = await testimonialService.getTestimonials();
        
        if (error) {
          console.error('Error fetching testimonials:', error);
          // Fallback to static data
          setTestimonials([
            {
              name: "Sarah Johnson",
              company: "TechCorp Solutions",
              text: "Velocity has been our logistics partner for 3 years. Their reliability and customer service are unmatched.",
              rating: 5,
              avatar: "👩‍💼"
            },
            {
              name: "Michael Chen",
              company: "Global Manufacturing Inc.",
              text: "Fast delivery times and excellent tracking system. Highly recommended for international shipping.",
              rating: 5,
              avatar: "👨‍💼"
            },
            {
              name: "Emily Rodriguez",
              company: "Retail Dynamics",
              text: "Their warehousing solutions have streamlined our entire supply chain. Fantastic service!",
              rating: 5,
              avatar: "👩‍💻"
            }
          ]);
        } else {
          setTestimonials(data || []);
        }
      } catch (err) {
        console.error('Error fetching testimonials:', err);
        // Fallback to static data
        setTestimonials([
          {
            name: "Sarah Johnson",
            company: "TechCorp Solutions",
            text: "Velocity has been our logistics partner for 3 years. Their reliability and customer service are unmatched.",
            rating: 5,
            avatar: "👩‍💼"
          },
          {
            name: "Michael Chen",
            company: "Global Manufacturing Inc.",
            text: "Fast delivery times and excellent tracking system. Highly recommended for international shipping.",
            rating: 5,
            avatar: "👨‍💼"
          },
          {
            name: "Emily Rodriguez",
            company: "Retail Dynamics",
            text: "Their warehousing solutions have streamlined our entire supply chain. Fantastic service!",
            rating: 5,
            avatar: "👩‍💻"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600">Trusted by businesses worldwide</p>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id || index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-blue-900">{testimonial.name}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
