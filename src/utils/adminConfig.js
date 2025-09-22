// Admin configuration and access control
export const ADMIN_CONFIG = {
  // Add your email addresses that should have admin access
  ADMIN_EMAILS: [
    'info@velocityfreightlogistics.help', // Your main admin email
    // Add more admin emails here if needed
  ],
  
  // Admin role identifier
  ADMIN_ROLE: 'admin',
  
  // Check if user has admin access
  isAdmin: (user) => {
    if (!user || !user.email) return false;
    return ADMIN_CONFIG.ADMIN_EMAILS.includes(user.email.toLowerCase());
  },
  
  // Get admin status for display
  getAdminStatus: (user) => {
    if (!user) return { isAdmin: false, reason: 'Not logged in' };
    if (!user.email) return { isAdmin: false, reason: 'No email found' };
    if (!ADMIN_CONFIG.ADMIN_EMAILS.includes(user.email.toLowerCase())) {
      return { isAdmin: false, reason: 'Not authorized' };
    }
    return { isAdmin: true, reason: 'Authorized' };
  }
};

// Admin access levels
export const ACCESS_LEVELS = {
  NONE: 'none',
  USER: 'user', 
  ADMIN: 'admin'
};

// Get user access level
export const getUserAccessLevel = (user) => {
  if (!user) return ACCESS_LEVELS.NONE;
  if (ADMIN_CONFIG.isAdmin(user)) return ACCESS_LEVELS.ADMIN;
  return ACCESS_LEVELS.USER;
};
