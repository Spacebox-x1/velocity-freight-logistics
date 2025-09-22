import React, { useState } from 'react';
import { shipmentService } from '../services/shipmentService';

// Tracking Section
function TrackingSection() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async () => {
    if (!trackingNumber.trim()) return;
    
    setIsTracking(true);
    setError('');
    setTrackingResult(null);
    
    try {
      const { data, error } = await shipmentService.getShipmentByTrackingNumber(trackingNumber);
      
      if (error) {
        setError('Shipment not found. Please check your tracking number.');
        setTrackingResult(null);
      } else {
        setTrackingResult(data);
        setError('');
      }
    } catch (err) {
      setError('An error occurred while tracking your shipment.');
      setTrackingResult(null);
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <section id="tracking" className="section-padding bg-blue-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Track Your Shipment</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Enter your tracking number to get real-time updates on your shipment
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter tracking number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={handleTrack}
                disabled={!trackingNumber.trim() || isTracking}
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isTracking ? 'Tracking...' : 'Track'}
              </button>
            </div>
            
            {error && (
              <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {error}
              </div>
            )}
            
            {trackingResult && (
              <div className="mt-8 p-6 bg-gray-50 rounded-lg text-gray-900">
                <h3 className="text-xl font-bold mb-4">Tracking Results</h3>
                <div className="space-y-3">
                  <p><strong>Tracking Number:</strong> {trackingResult.tracking_number}</p>
                  <p><strong>Status:</strong> <span className="text-green-600 font-semibold">{trackingResult.status}</span></p>
                  <p><strong>Current Location:</strong> {trackingResult.current_location || 'N/A'}</p>
                  <p><strong>Estimated Delivery:</strong> {trackingResult.estimated_delivery || 'N/A'}</p>
                  <p><strong>Service Type:</strong> {trackingResult.service_type}</p>
                  
                  {trackingResult.tracking_events && trackingResult.tracking_events.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-semibold mb-3">Tracking History</h4>
                      <div className="space-y-2">
                        {trackingResult.tracking_events.map((event, index) => (
                          <div key={index} className="flex items-start space-x-3 p-2 bg-gray-100 rounded">
                            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="font-medium">{event.status}</div>
                              <div className="text-sm text-gray-600">{event.location}</div>
                              <div className="text-xs text-gray-500">
                                {new Date(event.timestamp).toLocaleString()}
                              </div>
                              {event.description && (
                                <div className="text-sm text-gray-700 mt-1">{event.description}</div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrackingSection;
