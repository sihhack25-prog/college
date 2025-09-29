import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import { sampleData } from '../utils/sampleData';
import RecommendationsPage from './RecommendationsPage';
import ProfilePage from './ProfilePage';
import ATSScorer from '../components/ATSScorer';
import WebScraper from '../components/WebScraper';

const StudentDashboard = ({ user, onLogout, showNotification }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const internships = sampleData.internships;
  const applications = sampleData.applications.map(app => {
    const internship = sampleData.internships.find(i => i.id === app.internshipId);
    const student = sampleData.students.find(s => s.id === app.studentId);
    return {
      ...app,
      company: internship?.company,
      title: internship?.title,
      studentName: student?.name
    };
  });

  const handleApply = (internship) => {
    showNotification(`Applied to ${internship.company} successfully!`, 'success');
  };

  const renderDashboard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <div className="profile-avatar">K</div>
        <h2>Welcome back, Kishore Kumar! 🚀</h2>
        <p>Your internship journey awaits - let's make it amazing!</p>
      </div>
      
      <div className="stats-grid">
        {[
          { icon: 'fas fa-paper-plane', value: '8', label: 'Applications Sent', color: '#667eea' },
          { icon: 'fas fa-eye', value: '3', label: 'Under Review', color: '#ffc107' },
          { icon: 'fas fa-calendar-check', value: '2', label: 'Interviews', color: '#28a745' },
          { icon: 'fas fa-trophy', value: '1', label: 'Offers', color: '#dc3545' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <i className={stat.icon} style={{ color: stat.color }}></i>
            <div className="content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card premium-card">
        <h3>
          <i className="fas fa-clock" style={{ color: '#667eea', marginRight: '10px' }}></i>
          Recent Activities
        </h3>
        <div style={{ marginTop: '20px' }}>
          {[
            { icon: 'fas fa-check-circle', text: 'Application approved by Google! 🎉', time: '2 hours ago', color: '#28a745' },
            { icon: 'fas fa-eye', text: 'Microsoft reviewed your application', time: '1 day ago', color: '#ffc107' },
            { icon: 'fas fa-calendar-alt', text: 'Interview scheduled with Amazon', time: '2 days ago', color: '#17a2b8' },
            { icon: 'fas fa-star', text: 'Profile viewed by Netflix recruiter', time: '3 days ago', color: '#6f42c1' }
          ].map((activity, index) => (
            <motion.div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '10px',
                marginBottom: '10px'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <i className={activity.icon} style={{ color: activity.color }}></i>
              <span style={{ flex: 1 }}>{activity.text}</span>
              <small style={{ color: '#666' }}>{activity.time}</small>
            </motion.div>
          ))}
        </div>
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
        <h2>📋 My Applications</h2>
        <p>Track your internship application journey</p>
      </div>
      
      <div className="grid grid-2">
        {applications.slice(0, 6).map((app, index) => (
          <motion.div
            key={app.id}
            className="card premium-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '15px' }}>
              <div className="company-logo">{app.company?.charAt(0) || 'C'}</div>
              <div style={{ flex: 1 }}>
                <h4>{app.company} - {app.title}</h4>
                <p style={{ color: '#666', fontSize: '14px' }}>Applied: {app.appliedDate}</p>
              </div>
              <span className={`status ${app.status}`}>{app.status.replace('-', ' ')}</span>
            </div>
            
            <div style={{ marginBottom: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                <i className="fas fa-user-tie" style={{ marginRight: '8px', color: '#667eea' }}></i>
                Mentor: {app.mentor}
              </p>
              {app.interviewDate && (
                <p style={{ color: '#28a745', fontSize: '14px', marginBottom: '8px' }}>
                  <i className="fas fa-calendar" style={{ marginRight: '8px' }}></i>
                  Interview: {app.interviewDate}
                </p>
              )}
              {app.feedback && (
                <p style={{ color: '#667eea', fontSize: '14px' }}>
                  <i className="fas fa-comment" style={{ marginRight: '8px' }}></i>
                  {app.feedback}
                </p>
              )}
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button
                className="btn btn-view"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-eye"></i>
                View Details
              </motion.button>
              {app.status === 'approved' && (
                <motion.button
                  className="btn btn-success"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <i className="fas fa-download"></i>
                  Download Offer
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderInternships = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>🔍 Browse Internships</h2>
        <p>Discover amazing opportunities from top companies</p>
      </div>
      
      <div className="grid grid-2">
        {internships.map((internship, index) => (
          <motion.div
            key={internship.id}
            className="card premium-card floating"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="company-header">
              <div className="company-logo">{internship.company.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <h4>{internship.company}</h4>
                <p style={{ color: '#667eea', fontWeight: '600' }}>{internship.title}</p>
                <span style={{ 
                  background: internship.type === 'Full-time' ? '#28a745' : '#ffc107',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: '600'
                }}>
                  {internship.type}
                </span>
              </div>
            </div>
            
            <div style={{ margin: '20px 0' }}>
              <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '15px' }}>
                {internship.description}
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '15px' }}>
                {internship.requirements?.map((req, idx) => (
                  <span key={idx} className="skill-tag" style={{ fontSize: '10px', padding: '2px 8px' }}>
                    {req}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="internship-details" style={{ marginBottom: '20px' }}>
              <p><i className="fas fa-money-bill"></i> ₹{internship.stipend.toLocaleString()}/month</p>
              <p><i className="fas fa-clock"></i> {internship.duration} months</p>
              <p><i className="fas fa-map-marker"></i> {internship.location}</p>
              <p><i className="fas fa-users"></i> {internship.applications} applications</p>
            </div>
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => handleApply(internship)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <i className="fas fa-paper-plane"></i>
                Apply Now
              </motion.button>
              <motion.button
                className="btn btn-view"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-eye"></i>
                View
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return renderDashboard();
      case 'profile': return <ProfilePage user={user} showNotification={showNotification} />;
      case 'applications': return renderApplications();
      case 'internships': return renderInternships();
      case 'recommendations': return <RecommendationsPage showNotification={showNotification} />;
      case 'ats': return <ATSScorer showNotification={showNotification} />;
      case 'scraper': return <WebScraper showNotification={showNotification} onInternshipsUpdate={(data) => showNotification(`${data.length} new internships added!`, 'success')} />;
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

export default StudentDashboard;