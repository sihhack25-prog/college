import React, { useState } from 'react';
import { motion } from 'framer-motion';

const WebScraper = ({ showNotification, onInternshipsUpdate }) => {
  const [scraping, setScraping] = useState(false);
  const [scrapedData, setScrapedData] = useState([]);
  const [lastScrapeTime, setLastScrapeTime] = useState(null);

  const mockScrapedInternships = [
    {
      id: Date.now() + 1,
      company: 'TCS',
      title: 'Software Engineer Intern',
      location: 'Mumbai',
      stipend: 25000,
      duration: 6,
      skills: ['Java', 'Spring', 'MySQL'],
      applications: 67,
      source: 'naukri.com',
      isNew: true
    },
    {
      id: Date.now() + 2,
      company: 'Infosys',
      title: 'Data Analyst Intern',
      location: 'Bangalore',
      stipend: 30000,
      duration: 4,
      skills: ['Python', 'SQL', 'Tableau'],
      applications: 45,
      source: 'internshala.com',
      isNew: true
    },
    {
      id: Date.now() + 3,
      company: 'Wipro',
      title: 'Web Developer Intern',
      location: 'Pune',
      stipend: 28000,
      duration: 5,
      skills: ['HTML', 'CSS', 'JavaScript'],
      applications: 23,
      source: 'linkedin.com',
      isNew: true
    },
    {
      id: Date.now() + 4,
      company: 'HCL',
      title: 'Cloud Engineer Intern',
      location: 'Noida',
      stipend: 35000,
      duration: 6,
      skills: ['AWS', 'Docker', 'Kubernetes'],
      applications: 31,
      source: 'glassdoor.com',
      isNew: true
    }
  ];

  const scrapeInternships = async () => {
    setScraping(true);
    showNotification('Scraping latest internships from job portals...', 'info');

    // Simulate scraping delay
    setTimeout(() => {
      setScrapedData(mockScrapedInternships);
      setLastScrapeTime(new Date());
      setScraping(false);
      
      // Update parent component with new internships
      if (onInternshipsUpdate) {
        onInternshipsUpdate(mockScrapedInternships);
      }
      
      showNotification(`Found ${mockScrapedInternships.length} new internships!`, 'success');
    }, 3000);
  };

  const getSourceIcon = (source) => {
    switch (source) {
      case 'naukri.com': return 'fas fa-briefcase';
      case 'internshala.com': return 'fas fa-graduation-cap';
      case 'linkedin.com': return 'fab fa-linkedin';
      case 'glassdoor.com': return 'fas fa-building';
      default: return 'fas fa-globe';
    }
  };

  const getSourceColor = (source) => {
    switch (source) {
      case 'naukri.com': return '#4a90e2';
      case 'internshala.com': return '#00a5ec';
      case 'linkedin.com': return '#0077b5';
      case 'glassdoor.com': return '#0caa41';
      default: return '#667eea';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>🔍 Live Internship Scraper</h2>
        <p>Discover fresh opportunities from top job portals</p>
      </div>

      <div className="card premium-card" style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3 style={{ marginBottom: '5px' }}>Web Scraping Dashboard</h3>
            {lastScrapeTime && (
              <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
                Last updated: {lastScrapeTime.toLocaleString()}
              </p>
            )}
          </div>
          
          <motion.button
            className="btn btn-primary"
            onClick={scrapeInternships}
            disabled={scraping}
            whileHover={{ scale: scraping ? 1 : 1.05 }}
            whileTap={{ scale: scraping ? 1 : 0.95 }}
          >
            {scraping ? (
              <>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }}></i>
                Scraping...
              </>
            ) : (
              <>
                <i className="fas fa-sync-alt" style={{ marginRight: '10px' }}></i>
                Scrape Latest
              </>
            )}
          </motion.button>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
          {[
            { label: 'Naukri.com', count: scrapedData.filter(d => d.source === 'naukri.com').length, icon: 'fas fa-briefcase', color: '#4a90e2' },
            { label: 'Internshala', count: scrapedData.filter(d => d.source === 'internshala.com').length, icon: 'fas fa-graduation-cap', color: '#00a5ec' },
            { label: 'LinkedIn', count: scrapedData.filter(d => d.source === 'linkedin.com').length, icon: 'fab fa-linkedin', color: '#0077b5' },
            { label: 'Glassdoor', count: scrapedData.filter(d => d.source === 'glassdoor.com').length, icon: 'fas fa-building', color: '#0caa41' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              style={{ textAlign: 'center', padding: '20px' }}
            >
              <i className={stat.icon} style={{ fontSize: '24px', color: stat.color, marginBottom: '10px' }}></i>
              <h3 style={{ fontSize: '24px', margin: '5px 0' }}>{stat.count}</h3>
              <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {scrapedData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <i className="fas fa-star" style={{ color: '#ffc107' }}></i>
            Fresh Opportunities ({scrapedData.length})
          </h3>
          
          <div className="grid grid-2">
            {scrapedData.map((internship, index) => (
              <motion.div
                key={internship.id}
                className="card premium-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                style={{ position: 'relative', border: '2px solid #28a745' }}
              >
                <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                  <span style={{
                    background: '#28a745',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: '600'
                  }}>
                    🆕 NEW
                  </span>
                </div>

                <div className="company-header" style={{ marginBottom: '15px' }}>
                  <div className="company-logo">{internship.company.charAt(0)}</div>
                  <div style={{ flex: 1 }}>
                    <h4>{internship.company}</h4>
                    <p style={{ color: '#667eea', fontWeight: '600' }}>{internship.title}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '5px' }}>
                      <i className={getSourceIcon(internship.source)} style={{ color: getSourceColor(internship.source), fontSize: '12px' }}></i>
                      <span style={{ fontSize: '12px', color: '#666' }}>via {internship.source}</span>
                    </div>
                  </div>
                </div>

                <div className="internship-details" style={{ marginBottom: '15px' }}>
                  <p><i className="fas fa-money-bill"></i> ₹{internship.stipend.toLocaleString()}/month</p>
                  <p><i className="fas fa-clock"></i> {internship.duration} months</p>
                  <p><i className="fas fa-map-marker"></i> {internship.location}</p>
                  <p><i className="fas fa-users"></i> {internship.applications} applicants</p>
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '8px', color: '#333' }}>Required Skills:</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {internship.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag" style={{ fontSize: '11px' }}>{skill}</span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <motion.button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => showNotification(`Applied to ${internship.company}!`, 'success')}
                  >
                    <i className="fas fa-paper-plane"></i>
                    Quick Apply
                  </motion.button>
                  <motion.button
                    className="btn btn-view"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fas fa-external-link-alt"></i>
                    View Source
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {scraping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card premium-card"
          style={{ textAlign: 'center', padding: '40px' }}
        >
          <div className="loading-animation" style={{ marginBottom: '20px' }}>
            <i className="fas fa-spinner fa-spin" style={{ fontSize: '48px', color: '#667eea' }}></i>
          </div>
          <h3>Scraping in Progress...</h3>
          <p style={{ color: '#666' }}>Fetching latest internships from multiple job portals</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
            {['Naukri.com', 'Internshala', 'LinkedIn', 'Glassdoor'].map((source, index) => (
              <motion.div
                key={source}
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.5, repeat: Infinity, repeatType: 'reverse', duration: 1 }}
                style={{ fontSize: '12px', color: '#666' }}
              >
                {source}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WebScraper;