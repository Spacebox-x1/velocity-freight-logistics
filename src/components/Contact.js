import React, { useState } from 'react';
import { contactService } from '../services/contactService';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const { data, error } = await contactService.submitContactForm(formData);
      
      if (error) {
        setSubmitMessage('Error submitting message. Please try again.');
      } else {
        setSubmitMessage('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', company: '', message: '' });
      }
    } catch (err) {
      setSubmitMessage('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section-padding bg-blue-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl opacity-90">Ready to streamline your logistics? Contact us today!</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <span className="text-3xl mr-4 mt-1">📍</span>
                <div>
                  <div className="font-semibold text-lg">Address</div>
                  <div className="opacity-90">
                    Velocity Freight Logistics LLC<br />
                    7300 Alum Creek Drive, Suite L12<br />
                    Columbus, OH 43217<br />
                    United States
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4 mt-1">📞</span>
                <div>
                  <div className="font-semibold text-lg">Phone</div>
                  <div className="opacity-90">
                    <a href="tel:+13802541883" className="hover:text-orange-300 transition-colors">
                      +1 (380) 254-1883
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4 mt-1">✉️</span>
                <div>
                  <div className="font-semibold text-lg">Email</div>
                  <div className="opacity-90">
                    <a href="mailto:info@velocityfreightlogistics.help" className="hover:text-orange-300 transition-colors">
                      info@velocityfreightlogistics.help
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-3xl mr-4 mt-1">🕐</span>
                <div>
                  <div className="font-semibold text-lg">Hours</div>
                  <div className="opacity-90">Mon - Fri: 8:00 AM - 6:00 PM<br />Sat: 9:00 AM - 4:00 PM</div>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <button 
                  onClick={() => window.open('https://facebook.com', '_blank')}
                  className="bg-white text-blue-600 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  title="Facebook"
                >
                  <FaFacebook size={24} />
                </button>
                <button 
                  onClick={() => window.open('https://twitter.com', '_blank')}
                  className="bg-white text-blue-400 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  title="Twitter"
                >
                  <FaTwitter size={24} />
                </button>
                <button 
                  onClick={() => window.open('https://instagram.com', '_blank')}
                  className="bg-white text-pink-500 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  title="Instagram"
                >
                  <FaInstagram size={24} />
                </button>
                <button 
                  onClick={() => window.open('https://linkedin.com', '_blank')}
                  className="bg-white text-blue-700 p-3 rounded-full hover:bg-gray-100 transition-colors transform hover:scale-110"
                  title="LinkedIn"
                >
                  <FaLinkedin size={24} />
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-white rounded-xl p-8 text-gray-900">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Send us a Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              
              <input
                type="text"
                name="company"
                placeholder="Company (Optional)"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent mb-4"
              />
              
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent mb-6 resize-none"
              ></textarea>
              
              {submitMessage && (
                <div className={`mb-4 p-3 rounded-lg text-sm ${
                  submitMessage.includes('Thank you') 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {submitMessage}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
