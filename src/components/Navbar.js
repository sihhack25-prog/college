import React from 'react';
import { motion } from 'framer-motion';

const Navbar = ({ user, activeSection, onSectionChange, onLogout }) => {
  const getNavItems = () => {
    switch (user.role) {
      case 'student':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
          { id: 'recommendations', label: 'Recommendations', icon: 'fas fa-star' },
          { id: 'ats', label: 'ATS Scorer', icon: 'fas fa-file-alt' },
          { id: 'scraper', label: 'Live Jobs', icon: 'fas fa-sync-alt' },
          { id: 'profile', label: 'Profile', icon: 'fas fa-user' },
          { id: 'applications', label: 'Applications', icon: 'fas fa-paper-plane' },
          { id: 'internships', label: 'Browse', icon: 'fas fa-search' }
        ];
      case 'company':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
          { id: 'post', label: 'Post Internship', icon: 'fas fa-plus' },
          { id: 'applications', label: 'Applications', icon: 'fas fa-users' },
          { id: 'profile', label: 'Profile', icon: 'fas fa-building' }
        ];
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
          { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
          { id: 'internships', label: 'Internships', icon: 'fas fa-briefcase' },
          { id: 'students', label: 'Students', icon: 'fas fa-user-graduate' },
          { id: 'settings', label: 'Settings', icon: 'fas fa-cog' }
        ];
      default:
        return [];
    }
  };

  const getRoleIcon = () => {
    switch (user.role) {
      case 'student': return 'fas fa-user-graduate';
      case 'company': return 'fas fa-building';
      case 'admin': return 'fas fa-user-shield';
      default: return 'fas fa-user';
    }
  };

  return (
    <motion.nav 
      className={`navbar`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`nav-brand ${user.role}`}>
        <i className={getRoleIcon()}></i>
        {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Portal
      </div>
      
      <div className="nav-menu">
        {getNavItems().map(item => (
          <motion.div
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onSectionChange(item.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <i className={item.icon}></i>
            {item.label}
          </motion.div>
        ))}
      </div>
      
      <motion.button 
        className="btn btn-danger"
        onClick={onLogout}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <i className="fas fa-sign-out-alt"></i>
        Logout
      </motion.button>
    </motion.nav>
  );
};

export default Navbar;