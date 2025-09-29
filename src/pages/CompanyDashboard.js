import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';

const CompanyDashboard = ({ user, onLogout, showNotification }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const applications = [
    { id: 1, name: 'Rahul Sharma', position: 'Software Developer', status: 'pending', cgpa: 8.5, department: 'CSE' },
    { id: 2, name: 'Priya Patel', position: 'Data Scientist', status: 'under-review', cgpa: 8.2, department: 'ECE' },
    { id: 3, name: 'Amit Kumar', position: 'Full Stack Developer', status: 'shortlisted', cgpa: 7.8, department: 'ME' }
  ];

  const handleApplicationAction = (application, action) => {
    showNotification(`Application ${action} for ${application.name}`, 'success');
  };

  const handlePostInternship = (e) => {
    e.preventDefault();
    showNotification('Internship posted successfully!', 'success');
    e.target.reset();
  };

  const renderDashboard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>🏢 Welcome, {user.name}</h2>
        <p>Manage your internship programs and applications</p>
      </div>
      
      <div className="stats-grid">
        {[
          { icon: 'fas fa-briefcase', value: '5', label: 'Active Jobs' },
          { icon: 'fas fa-users', value: '142', label: 'Applications' },
          { icon: 'fas fa-user-check', value: '23', label: 'Hired' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <i className={stat.icon}></i>
            <div className="content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card">
        <h3>Recent Applications</h3>
        <div style={{ marginTop: '20px' }}>
          {applications.slice(0, 2).map((app, index) => (
            <motion.div
              key={app.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px',
                background: '#f8f9fa',
                borderRadius: '10px',
                marginBottom: '15px'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div>
                <h4>{app.name}</h4>
                <p style={{ color: '#666' }}>{app.position} • {app.department} • CGPA: {app.cgpa}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <motion.button 
                  className="btn btn-success"
                  onClick={() => handleApplicationAction(app, 'approved')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Approve
                </motion.button>
                <motion.button 
                  className="btn btn-danger"
                  onClick={() => handleApplicationAction(app, 'rejected')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Reject
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderPostInternship = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>➕ Post New Internship</h2>
        <p>Create exciting opportunities for talented students</p>
      </div>
      <div className="card">
        <form onSubmit={handlePostInternship}>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Job Title</label>
              <input type="text" placeholder="e.g. Software Developer Intern" required />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select required>
                <option value="">Select Department</option>
                <option value="cse">Computer Science</option>
                <option value="ece">Electronics</option>
                <option value="me">Mechanical</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Job description and requirements" rows="4" required></textarea>
          </div>
          <div className="grid grid-2">
            <div className="form-group">
              <label>Stipend (₹/month)</label>
              <input type="number" placeholder="50000" required />
            </div>
            <div className="form-group">
              <label>Duration (months)</label>
              <input type="number" placeholder="6" required />
            </div>
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="Bangalore, India" required />
          </div>
          <div className="form-group">
            <label>Application Deadline</label>
            <input type="date" required />
          </div>
          <motion.button 
            type="submit" 
            className="btn btn-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Post Internship
          </motion.button>
        </form>
      </div>
    </motion.div>
  );

  const renderApplications = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>📋 Manage Applications</h2>
        <p>Review and process student applications</p>
      </div>
      {applications.map((app, index) => (
        <motion.div
          key={app.id}
          className="card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          style={{ marginBottom: '20px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h4>{app.name}</h4>
            <span className={`status ${app.status}`}>{app.status.replace('-', ' ')}</span>
          </div>
          <p style={{ color: '#666', marginBottom: '15px' }}>
            {app.position} • Applied: Dec 15, 2025
          </p>
          <div style={{ marginBottom: '15px', color: '#666' }}>
            <p><strong>CGPA:</strong> {app.cgpa} • <strong>Department:</strong> {app.department}</p>
            <p><strong>Skills:</strong> Java, Python, React</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <motion.button 
              className="btn btn-success"
              onClick={() => handleApplicationAction(app, 'shortlisted')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Shortlist
            </motion.button>
            <motion.button 
              className="btn btn-warning"
              onClick={() => handleApplicationAction(app, 'reviewed')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Review
            </motion.button>
            <motion.button 
              className="btn btn-danger"
              onClick={() => handleApplicationAction(app, 'rejected')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Reject
            </motion.button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );

  const renderProfile = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>🏢 Company Profile</h2>
        <p>Manage your company information and settings</p>
      </div>
      <div className="card">
        <div className="grid grid-2">
          <div>
            <label style={{ fontWeight: 500, color: '#666', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Company Name</label>
            <p style={{ color: '#333', fontSize: '16px', marginBottom: '20px' }}>Google Inc.</p>
          </div>
          <div>
            <label style={{ fontWeight: 500, color: '#666', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Industry</label>
            <p style={{ color: '#333', fontSize: '16px', marginBottom: '20px' }}>Technology</p>
          </div>
          <div>
            <label style={{ fontWeight: 500, color: '#666', fontSize: '14px', display: 'block', marginBottom: '5px' }}>Email</label>
            <p style={{ color: '#333', fontSize: '16px', marginBottom: '20px' }}>hr@google.com</p>
          </div>
          <div>
            <label style={{ fontWeight: 500, color: '#666', fontSize: '14px', display: 'block', marginBottom: '5px' }}>GST Number</label>
            <p style={{ color: '#333', fontSize: '16px', marginBottom: '20px' }}>29ABCDE1234F1Z5</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return renderDashboard();
      case 'post': return renderPostInternship();
      case 'applications': return renderApplications();
      case 'profile': return renderProfile();
      default: return renderDashboard();
    }
  };

  return (
    <div>
      <Navbar 
        user={user} 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
        onLogout={onLogout} 
      />
      <div className="dashboard-content">
        <AnimatePresence mode="wait">
          {renderSection()}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CompanyDashboard;