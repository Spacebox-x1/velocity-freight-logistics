import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { ADMIN_CONFIG } from '../utils/adminConfig';

const AdminGuard = ({ children, fallback = null }) => {
  const { user, loading } = useAuth();

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking access permissions...</p>
        </div>
      </div>
    );
  }

  // Check if user is logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p>You must be logged in to access the admin dashboard.</p>
          </div>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  // Check if user has admin access
  const adminStatus = ADMIN_CONFIG.getAdminStatus(user);
  if (!adminStatus.isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <h2 className="text-xl font-bold mb-2">Access Denied</h2>
            <p>You don't have permission to access the admin dashboard.</p>
            <p className="text-sm mt-2 text-red-600">
              Reason: {adminStatus.reason}
            </p>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => window.location.href = '/'}
              className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors block w-full"
            >
              Go to Homepage
            </button>
            <button
              onClick={() => window.location.href = 'mailto:contactvelocityfreight@gmail.com'}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors block w-full"
            >
              Contact Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  // User has admin access, render the children
  return children;
};

export default AdminGuard;
