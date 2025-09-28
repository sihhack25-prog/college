import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Login = ({ onLogin, showNotification }) => {
  const [activeRole, setActiveRole] = useState('student');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerData, setRegisterData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    gstNumber: '', companyName: '', collegeId: '', department: '',
    studentId: '', contactPerson: '', designation: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ ...formData, role: activeRole });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      showNotification('Passwords do not match!', 'error');
      return;
    }
    showNotification('Registration successful! Please login with your credentials.', 'success');
    setIsRegistering(false);
    setRegisterData({ 
      name: '', email: '', password: '', confirmPassword: '', 
      gstNumber: '', companyName: '', collegeId: '', department: '',
      studentId: '', contactPerson: '', designation: ''
    });
  };

  return (
    <motion.div 
      className="login-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="login-header">
        <h1><i className="fas fa-graduation-cap"></i> Campus Internship Portal</h1>
        <p>Streamlining internships from application to placement</p>
      </div>
      
      <div className="login-tabs">
        {['student', 'company', 'admin'].map(role => (
          <motion.button
            key={role}
            className={`tab-btn ${activeRole === role ? `active ${role}` : ''}`}
            onClick={() => setActiveRole(role)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </motion.button>
        ))}
      </div>

      {!isRegistering ? (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <motion.button 
            type="submit" 
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: '15px' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Login
          </motion.button>
          
          <motion.button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%' }}
            onClick={() => setIsRegistering(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Create New Account
          </motion.button>
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div style={{ textAlign: 'center', marginBottom: '25px' }}>
            <h3 style={{ color: '#333', marginBottom: '10px' }}>Create {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} Account</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Join our internship management platform</p>
          </div>
          
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Full Name"
                value={registerData.name}
                onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                placeholder="Email Address"
                value={registerData.email}
                onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                required
              />
            </div>
            
            {activeRole === 'student' && (
              <>
                <div className="form-group">
                  <select
                    value={registerData.department || ''}
                    onChange={(e) => setRegisterData({...registerData, department: e.target.value})}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">Computer Science Engineering</option>
                    <option value="ECE">Electronics & Communication</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="EEE">Electrical Engineering</option>
                    <option value="Civil">Civil Engineering</option>
                  </select>
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Student ID"
                    value={registerData.studentId || ''}
                    onChange={(e) => setRegisterData({...registerData, studentId: e.target.value})}
                    required
                  />
                </div>
              </>
            )}
            
            {activeRole === 'company' && (
              <>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={registerData.companyName}
                    onChange={(e) => setRegisterData({...registerData, companyName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="GST Number (e.g., 29ABCDE1234F1Z5)"
                    value={registerData.gstNumber}
                    onChange={(e) => setRegisterData({...registerData, gstNumber: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Contact Person"
                    value={registerData.contactPerson || ''}
                    onChange={(e) => setRegisterData({...registerData, contactPerson: e.target.value})}
                    required
                  />
                </div>
              </>
            )}
            
            {activeRole === 'admin' && (
              <>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="College ID"
                    value={registerData.collegeId}
                    onChange={(e) => setRegisterData({...registerData, collegeId: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Designation"
                    value={registerData.designation || ''}
                    onChange={(e) => setRegisterData({...registerData, designation: e.target.value})}
                    required
                  />
                </div>
              </>
            )}
            
            <div className="form-group">
              <input
                type="password"
                placeholder="Password (min 8 characters)"
                value={registerData.password}
                onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                minLength="8"
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="password"
                placeholder="Confirm Password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                required
              />
            </div>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
              <motion.button
                type="button"
                className="btn btn-secondary"
                style={{ flex: 1 }}
                onClick={() => {
                  setIsRegistering(false);
                  setRegisterData({ 
                    name: '', email: '', password: '', confirmPassword: '', 
                    gstNumber: '', companyName: '', collegeId: '', department: '',
                    studentId: '', contactPerson: '', designation: ''
                  });
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <i className="fas fa-arrow-left" style={{ marginRight: '8px' }}></i>
                Back to Login
              </motion.button>
              <motion.button 
                type="submit" 
                className="btn btn-primary"
                style={{ flex: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <i className="fas fa-user-plus" style={{ marginRight: '8px' }}></i>
                Create Account
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}


    </motion.div>
  );
};

export default Login;