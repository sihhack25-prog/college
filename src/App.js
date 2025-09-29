import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './components/Login';
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Notification from './components/Notification';
import { useAuth } from './hooks/useAuth';
import './App.css';

function App() {
  const { user, login, logout } = useAuth();
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (credentials) => {
    const success = login(credentials);
    if (success) {
      showNotification('Login successful!', 'success');
    } else {
      showNotification('Invalid credentials. Please check email and password.', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    showNotification('Logged out successfully!', 'info');
  };

  const renderDashboard = () => {
    switch (user?.role) {
      case 'student':
        return <StudentDashboard user={user} onLogout={handleLogout} showNotification={showNotification} />;
      case 'company':
        return <CompanyDashboard user={user} onLogout={handleLogout} showNotification={showNotification} />;
      case 'admin':
        return <AdminDashboard user={user} onLogout={handleLogout} showNotification={showNotification} />;
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Login onLogin={handleLogin} showNotification={showNotification} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            {renderDashboard()}
          </motion.div>
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;