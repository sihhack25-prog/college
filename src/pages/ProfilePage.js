import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProfilePage = ({ user, showNotification }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Kishore Kumar',
    email: 'kishore@student.edu',
    phone: '+91 9876543210',
    department: 'Computer Science Engineering',
    year: '4th Year',
    cgpa: '9.2',
    linkedin: 'linkedin.com/in/kishore-kumar',
    github: 'github.com/kishore-kumar',
    portfolio: 'kishore-portfolio.dev',
    skills: ['React', 'Node.js', 'Python', 'MongoDB', 'AWS', 'Docker'],
    bio: 'Passionate full-stack developer with expertise in modern web technologies. Love building scalable applications and exploring new tech stacks.',
    achievements: [
      'Winner - Smart India Hackathon 2024',
      'Google Summer of Code Participant',
      'Published 3 research papers',
      'Led development team of 8 members'
    ]
  });

  const handleSave = () => {
    setIsEditing(false);
    showNotification('Profile updated successfully!', 'success');
  };

  const handleSkillRemove = (skillToRemove) => {
    setProfileData({
      ...profileData,
      skills: profileData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const addSkill = (newSkill) => {
    if (newSkill && !profileData.skills.includes(newSkill)) {
      setProfileData({
        ...profileData,
        skills: [...profileData.skills, newSkill]
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="animated-gradient" style={{ padding: '40px', borderRadius: '20px', marginBottom: '30px', textAlign: 'center', color: 'white' }}>
        <div className="profile-avatar">K</div>
        <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>Kishore Kumar</h2>
        <p>Computer Science Engineering • 4th Year</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
          <motion.button
            className="btn btn-secondary"
            onClick={() => setIsEditing(!isEditing)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <i className={`fas fa-${isEditing ? 'times' : 'edit'}`}></i>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </motion.button>
          {isEditing && (
            <motion.button
              className="btn btn-success"
              onClick={handleSave}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-save"></i>
              Save Changes
            </motion.button>
          )}
        </div>
      </div>

      <div className="grid grid-2">
        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 style={{ marginBottom: '25px', color: '#333' }}>
            <i className="fas fa-user" style={{ color: '#667eea', marginRight: '10px' }}></i>
            Personal Information
          </h3>
          
          <div className="form-group">
            <label>Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              />
            ) : (
              <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0 }}>{profileData.name}</p>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>
            <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0 }}>{profileData.email}</p>
          </div>

          <div className="form-group">
            <label>Phone</label>
            {isEditing ? (
              <input
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              />
            ) : (
              <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0 }}>{profileData.phone}</p>
            )}
          </div>

          <div className="form-group">
            <label>Bio</label>
            {isEditing ? (
              <textarea
                rows="4"
                value={profileData.bio}
                onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
              />
            ) : (
              <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0, lineHeight: '1.6' }}>{profileData.bio}</p>
            )}
          </div>
        </motion.div>

        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 style={{ marginBottom: '25px', color: '#333' }}>
            <i className="fas fa-graduation-cap" style={{ color: '#667eea', marginRight: '10px' }}></i>
            Academic Details
          </h3>

          <div className="form-group">
            <label>Department</label>
            <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0 }}>{profileData.department}</p>
          </div>

          <div className="form-group">
            <label>Year</label>
            <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0 }}>{profileData.year}</p>
          </div>

          <div className="form-group">
            <label>CGPA</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <p style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', margin: 0, flex: 1 }}>{profileData.cgpa}</p>
              <div style={{ 
                background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)', 
                color: 'white', 
                padding: '10px 15px', 
                borderRadius: '15px', 
                fontSize: '14px', 
                fontWeight: '600' 
              }}>
                Excellent
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>
              <i className="fas fa-trophy" style={{ color: '#ffc107', marginRight: '8px' }}></i>
              Achievements
            </label>
            <div style={{ background: '#f8f9fa', borderRadius: '10px', padding: '15px' }}>
              {profileData.achievements.map((achievement, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  marginBottom: '8px',
                  fontSize: '14px',
                  color: '#333'
                }}>
                  <i className="fas fa-medal" style={{ color: '#ffc107', marginRight: '10px', fontSize: '12px' }}></i>
                  {achievement}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="card premium-card"
        style={{ marginTop: '30px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 style={{ marginBottom: '25px', color: '#333' }}>
          <i className="fas fa-link" style={{ color: '#667eea', marginRight: '10px' }}></i>
          Social Links & Portfolio
        </h3>

        <div className="grid grid-3">
          <div className="form-group">
            <label>
              <i className="fab fa-linkedin" style={{ color: '#0077b5', marginRight: '8px' }}></i>
              LinkedIn
            </label>
            {isEditing ? (
              <input
                type="url"
                value={profileData.linkedin}
                onChange={(e) => setProfileData({...profileData, linkedin: e.target.value})}
              />
            ) : (
              <a href={`https://${profileData.linkedin}`} target="_blank" rel="noopener noreferrer" 
                 style={{ 
                   display: 'block', 
                   padding: '15px', 
                   background: '#f8f9fa', 
                   borderRadius: '10px', 
                   textDecoration: 'none', 
                   color: '#0077b5',
                   transition: 'all 0.3s'
                 }}>
                {profileData.linkedin}
              </a>
            )}
          </div>

          <div className="form-group">
            <label>
              <i className="fab fa-github" style={{ color: '#333', marginRight: '8px' }}></i>
              GitHub
            </label>
            {isEditing ? (
              <input
                type="url"
                value={profileData.github}
                onChange={(e) => setProfileData({...profileData, github: e.target.value})}
              />
            ) : (
              <a href={`https://${profileData.github}`} target="_blank" rel="noopener noreferrer"
                 style={{ 
                   display: 'block', 
                   padding: '15px', 
                   background: '#f8f9fa', 
                   borderRadius: '10px', 
                   textDecoration: 'none', 
                   color: '#333',
                   transition: 'all 0.3s'
                 }}>
                {profileData.github}
              </a>
            )}
          </div>

          <div className="form-group">
            <label>
              <i className="fas fa-globe" style={{ color: '#667eea', marginRight: '8px' }}></i>
              Portfolio
            </label>
            {isEditing ? (
              <input
                type="url"
                value={profileData.portfolio}
                onChange={(e) => setProfileData({...profileData, portfolio: e.target.value})}
              />
            ) : (
              <a href={`https://${profileData.portfolio}`} target="_blank" rel="noopener noreferrer"
                 style={{ 
                   display: 'block', 
                   padding: '15px', 
                   background: '#f8f9fa', 
                   borderRadius: '10px', 
                   textDecoration: 'none', 
                   color: '#667eea',
                   transition: 'all 0.3s'
                 }}>
                {profileData.portfolio}
              </a>
            )}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="card premium-card"
        style={{ marginTop: '30px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 style={{ marginBottom: '25px', color: '#333' }}>
          <i className="fas fa-code" style={{ color: '#667eea', marginRight: '10px' }}></i>
          Skills & Technologies
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
          {profileData.skills.map((skill, index) => (
            <motion.span
              key={index}
              className="skill-tag"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              style={{ position: 'relative', cursor: isEditing ? 'pointer' : 'default' }}
              onClick={() => isEditing && handleSkillRemove(skill)}
            >
              {skill}
              {isEditing && (
                <i className="fas fa-times" style={{ marginLeft: '8px', fontSize: '10px' }}></i>
              )}
            </motion.span>
          ))}
        </div>

        {isEditing && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="Add new skill"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addSkill(e.target.value);
                  e.target.value = '';
                }
              }}
              style={{ flex: 1 }}
            />
            <button
              className="btn btn-secondary"
              onClick={(e) => {
                const input = e.target.previousElementSibling;
                addSkill(input.value);
                input.value = '';
              }}
            >
              Add Skill
            </button>
          </div>
        )}
      </motion.div>

      <motion.div
        className="card premium-card"
        style={{ marginTop: '30px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 style={{ marginBottom: '25px', color: '#333' }}>
          <i className="fas fa-file-alt" style={{ color: '#667eea', marginRight: '10px' }}></i>
          Documents
        </h3>

        <div className="grid grid-2">
          <div style={{ 
            padding: '20px', 
            background: '#f8f9fa', 
            borderRadius: '15px', 
            textAlign: 'center',
            border: '2px dashed #dee2e6'
          }}>
            <i className="fas fa-file-pdf" style={{ fontSize: '48px', color: '#dc3545', marginBottom: '15px' }}></i>
            <h4>Resume</h4>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>kishore_resume.pdf</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-view">
                <i className="fas fa-eye"></i>
                View
              </button>
              <button className="btn btn-secondary">
                <i className="fas fa-upload"></i>
                Update
              </button>
            </div>
          </div>

          <div style={{ 
            padding: '20px', 
            background: '#f8f9fa', 
            borderRadius: '15px', 
            textAlign: 'center',
            border: '2px dashed #dee2e6'
          }}>
            <i className="fas fa-certificate" style={{ fontSize: '48px', color: '#28a745', marginBottom: '15px' }}></i>
            <h4>Certificates</h4>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>5 certificates uploaded</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button className="btn btn-view">
                <i className="fas fa-eye"></i>
                View All
              </button>
              <button className="btn btn-secondary">
                <i className="fas fa-plus"></i>
                Add New
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProfilePage;