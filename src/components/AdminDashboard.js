import React, { useState, useEffect } from 'react';
import { shipmentService } from '../services/shipmentService';
import { contactService } from '../services/contactService';
import { testimonialService } from '../services/testimonialService';
import ShipmentForm from './ShipmentForm';
import ShipmentList from './ShipmentList';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('shipments');
  const [shipments, setShipments] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingShipment, setEditingShipment] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Fetch all data in parallel
      const [shipmentsData, messagesData, testimonialsData] = await Promise.all([
        shipmentService.getAllShipments(),
        contactService.getContactMessages(),
        testimonialService.getAllTestimonials()
      ]);

      setShipments(shipmentsData.data || []);
      setContactMessages(messagesData.data || []);
      setTestimonials(testimonialsData.data || []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShipmentCreated = (newShipment) => {
    setShipments(prev => [newShipment, ...prev]);
  };

  const handleShipmentUpdated = (updatedShipment) => {
    setShipments(prev => 
      prev.map(shipment => 
        shipment.id === updatedShipment.id ? updatedShipment : shipment
      )
    );
    setEditingShipment(null);
  };

  const handleEditShipment = (shipment) => {
    setEditingShipment(shipment);
  };

  const handleCancelEdit = () => {
    setEditingShipment(null);
  };

  const handleDeleteShipment = async (shipmentId) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      try {
        const { error } = await shipmentService.deleteShipment(shipmentId);
        if (!error) {
          setShipments(prev => prev.filter(s => s.id !== shipmentId));
        }
      } catch (error) {
        console.error('Error deleting shipment:', error);
      }
    }
  };

  const handleUpdateMessageStatus = async (messageId, status) => {
    try {
      const { error } = await contactService.updateMessageStatus(messageId, status);
      if (!error) {
        setContactMessages(prev => 
          prev.map(msg => 
            msg.id === messageId ? { ...msg, status } : msg
          )
        );
      }
    } catch (error) {
      console.error('Error updating message status:', error);
    }
  };

  const handleApproveTestimonial = async (testimonialId) => {
    try {
      const { error } = await testimonialService.approveTestimonial(testimonialId);
      if (!error) {
        setTestimonials(prev => 
          prev.map(t => 
            t.id === testimonialId ? { ...t, approved: true } : t
          )
        );
      }
    } catch (error) {
      console.error('Error approving testimonial:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage shipments, messages, and testimonials</p>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'shipments', name: 'Shipments', count: shipments.length },
                { id: 'messages', name: 'Messages', count: contactMessages.length },
                { id: 'testimonials', name: 'Testimonials', count: testimonials.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm">
          {activeTab === 'shipments' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Shipment Management</h2>
                <button
                  onClick={() => setEditingShipment({})}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Add New Shipment
                </button>
              </div>
              
              {editingShipment ? (
                <ShipmentForm
                  shipment={editingShipment}
                  onSave={editingShipment.id ? handleShipmentUpdated : handleShipmentCreated}
                  onCancel={handleCancelEdit}
                />
              ) : (
                <ShipmentList
                  shipments={shipments}
                  onEdit={handleEditShipment}
                  onDelete={handleDeleteShipment}
                />
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Messages</h2>
              <div className="space-y-4">
                {contactMessages.map((message) => (
                  <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{message.name}</h3>
                        <p className="text-sm text-gray-600">{message.email}</p>
                        {message.company && (
                          <p className="text-sm text-gray-500">{message.company}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          message.status === 'new' ? 'bg-blue-100 text-blue-800' :
                          message.status === 'read' ? 'bg-yellow-100 text-yellow-800' :
                          message.status === 'replied' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {message.status}
                        </span>
                        <select
                          value={message.status}
                          onChange={(e) => handleUpdateMessageStatus(message.id, e.target.value)}
                          className="text-sm border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </div>
                    <p className="text-gray-700 mt-2">{message.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(message.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Testimonials</h2>
              <div className="space-y-4">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                        <p className="text-sm text-gray-600">{testimonial.company}</p>
                        <div className="flex mt-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400">⭐</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          testimonial.approved 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {testimonial.approved ? 'Approved' : 'Pending'}
                        </span>
                        {!testimonial.approved && (
                          <button
                            onClick={() => handleApproveTestimonial(testimonial.id)}
                            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-700 italic">"{testimonial.text}"</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(testimonial.created_at).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
