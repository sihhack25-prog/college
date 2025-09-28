import React from 'react';
import { motion } from 'framer-motion';
import { sampleData } from '../utils/sampleData';

const RecommendationsPage = ({ showNotification }) => {
  const handleApply = (recommendation) => {
    showNotification(`Applied to ${recommendation.company} for ${recommendation.title}!`, 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="animated-gradient" style={{ padding: '40px', borderRadius: '20px', marginBottom: '30px', textAlign: 'center', color: 'white' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>🎯 Personalized Recommendations</h2>
        <p>AI-powered internship matches based on your skills and preferences</p>
      </div>

      <div className="grid grid-2">
        {sampleData.recommendations.map((rec, index) => (
          <motion.div
            key={rec.id}
            className="card premium-card floating"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div>
                <h3 style={{ color: '#333', marginBottom: '5px' }}>{rec.title}</h3>
                <p style={{ color: '#667eea', fontWeight: '600' }}>{rec.company}</p>
              </div>
              <div className="match-percentage">
                {rec.match}% Match
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
                <i className="fas fa-lightbulb" style={{ color: '#ffc107', marginRight: '8px' }}></i>
                {rec.reason}
              </p>
              <p style={{ color: '#28a745', fontWeight: '600' }}>
                <i className="fas fa-money-bill" style={{ marginRight: '8px' }}></i>
                ₹{rec.stipend.toLocaleString()}/month
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <motion.button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => handleApply(rec)}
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

      <motion.div
        className="card"
        style={{ marginTop: '30px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 style={{ marginBottom: '20px', color: '#333' }}>
          <i className="fas fa-chart-line" style={{ color: '#667eea', marginRight: '10px' }}></i>
          Recommendation Insights
        </h3>
        <div className="grid grid-3">
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <i className="fas fa-target" style={{ fontSize: '24px', color: '#28a745', marginBottom: '10px' }}></i>
            <h4>High Match Rate</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>95% compatibility with top companies</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <i className="fas fa-code" style={{ fontSize: '24px', color: '#667eea', marginBottom: '10px' }}></i>
            <h4>Skill Alignment</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>Perfect match for React & Python</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <i className="fas fa-trophy" style={{ fontSize: '24px', color: '#ffc107', marginBottom: '10px' }}></i>
            <h4>Premium Offers</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>Top-tier company opportunities</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RecommendationsPage;