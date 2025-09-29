import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { sampleData } from '../utils/sampleData';

const RecommendationsPage = ({ showNotification }) => {
  const [selectedStudent] = useState({
    ...sampleData.students[0],
    skills: ['Python', 'JavaScript', 'React', 'Node.js', 'MongoDB']
  });
  
  const getRecommendations = () => {
    const studentSkills = selectedStudent.skills || [];
    
    return sampleData.internships.map(internship => {
      const requiredSkills = internship.requirements || ['Python', 'Java', 'JavaScript'];
      const skillMatch = calculateSkillMatch(studentSkills, requiredSkills);
      const cgpaBonus = Math.min((selectedStudent.cgpa - 7.0) * 10, 20);
      const matchScore = Math.min(skillMatch + cgpaBonus, 100);
      
      return {
        ...internship,
        matchScore: Math.round(matchScore),
        skillMatch: Math.round(skillMatch),
        cgpaBonus: Math.round(cgpaBonus),
        matchingSkills: studentSkills.filter(skill => 
          requiredSkills.some(req => req.toLowerCase().includes(skill.toLowerCase()))
        ),
        reasons: generateReasons(skillMatch, cgpaBonus, internship)
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  };

  const calculateSkillMatch = (studentSkills, requiredSkills) => {
    if (!studentSkills.length || !requiredSkills.length) return 0;
    const matches = studentSkills.filter(skill => 
      requiredSkills.some(req => req.toLowerCase().includes(skill.toLowerCase()))
    );
    return (matches.length / requiredSkills.length) * 100;
  };

  const generateReasons = (skillMatch, cgpaBonus, internship) => {
    const reasons = [];
    if (skillMatch > 60) reasons.push('Strong skill alignment with requirements');
    if (cgpaBonus > 10) reasons.push('Excellent academic performance');
    if (internship.location === 'Bangalore') reasons.push('Located in preferred tech hub');
    if (internship.stipend > 40000) reasons.push('Competitive compensation package');
    return reasons.length ? reasons : ['Good overall profile match'];
  };

  const recommendations = getRecommendations();

  const handleApply = (internship) => {
    showNotification(`Applied to ${internship.company} successfully!`, 'success');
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

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '30px' }}>
        <div className="card premium-card" style={{ height: 'fit-content', position: 'sticky', top: '20px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>👤 Your Profile</h3>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div className="profile-avatar" style={{ width: '80px', height: '80px', margin: '0 auto 15px' }}>
              {selectedStudent.name.charAt(0)}
            </div>
            <h4>{selectedStudent.name}</h4>
            <p style={{ color: '#666', fontSize: '14px' }}>{selectedStudent.email}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ fontWeight: '500', color: '#666', fontSize: '14px' }}>Department:</span>
              <span style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{selectedStudent.department}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ fontWeight: '500', color: '#666', fontSize: '14px' }}>CGPA:</span>
              <span style={{ fontWeight: '600', color: '#333', fontSize: '14px' }}>{selectedStudent.cgpa}</span>
            </div>
          </div>
          <div style={{ marginTop: '20px' }}>
            <h5 style={{ marginBottom: '10px', color: '#333' }}>Your Skills</h5>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {selectedStudent.skills.map((skill, index) => (
                <span key={index} className="skill-tag" style={{ fontSize: '11px' }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3>🎯 Personalized Matches</h3>
            <span style={{ color: '#666', fontSize: '14px' }}>{recommendations.length} recommendations</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {recommendations.map((rec, index) => {
              const matchColor = rec.matchScore >= 85 ? '#28a745' : rec.matchScore >= 70 ? '#ffc107' : '#dc3545';
              
              return (
                <motion.div
                  key={rec.id}
                  className="card premium-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.01 }}
                  style={{ border: index === 0 ? '2px solid #28a745' : 'none' }}
                >
                  {index === 0 && (
                    <div style={{ position: 'absolute', top: '-10px', left: '20px', background: '#28a745', color: 'white', padding: '4px 12px', borderRadius: '12px', fontSize: '11px', fontWeight: '600' }}>
                      🏆 BEST MATCH
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div className="company-logo">{rec.company.charAt(0)}</div>
                      <div>
                        <h4>{rec.company}</h4>
                        <p style={{ color: '#667eea', fontWeight: '600', margin: 0 }}>{rec.title}</p>
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <span style={{ color: matchColor, fontSize: '24px', fontWeight: '700', display: 'block' }}>
                        {rec.matchScore}%
                      </span>
                      <small style={{ fontSize: '12px', opacity: 0.8 }}>Match</small>
                    </div>
                  </div>

                  <div style={{ marginBottom: '15px', padding: '12px', background: '#f8f9fa', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
                      <span>Skill Match: <strong>{rec.skillMatch}%</strong></span>
                      <span>CGPA Bonus: <strong>{rec.cgpaBonus}%</strong></span>
                    </div>
                    
                    {rec.matchingSkills.length > 0 && (
                      <div>
                        <span style={{ fontSize: '12px', color: '#666' }}>Matching Skills: </span>
                        {rec.matchingSkills.map((skill, idx) => (
                          <span key={idx} style={{ fontSize: '11px', background: '#28a745', color: 'white', padding: '2px 6px', borderRadius: '8px', marginRight: '4px' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ marginBottom: '20px', padding: '12px', background: '#f0f8ff', borderRadius: '8px' }}>
                    <strong style={{ fontSize: '14px', color: '#333' }}>Why this matches you:</strong>
                    <ul style={{ margin: '8px 0 0 20px', color: '#666', fontSize: '13px' }}>
                      {rec.reasons.map((reason, idx) => (
                        <li key={idx} style={{ marginBottom: '4px' }}>{reason}</li>
                      ))}
                    </ul>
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
                      Details
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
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