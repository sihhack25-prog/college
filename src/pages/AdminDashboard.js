import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import Navbar from '../components/Navbar';
import { sampleData } from '../utils/sampleData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const AdminDashboard = ({ user, onLogout, showNotification }) => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Placements',
      data: [12, 19, 15, 25, 32, 28, 35, 42, 38, 45, 52, 48],
      borderColor: '#667eea',
      backgroundColor: 'rgba(102, 126, 234, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.1)' } },
      x: { grid: { display: false } }
    }
  };

  const internships = [
    { company: 'Google', position: 'Software Developer', stipend: 50000, applications: 45, status: 'active' },
    { company: 'Microsoft', position: 'Data Science', stipend: 45000, applications: 32, status: 'active' },
    { company: 'Amazon', position: 'Full Stack', stipend: 40000, applications: 28, status: 'active' },
    { company: 'Apple', position: 'Mobile Developer', stipend: 55000, applications: 38, status: 'active' }
  ];

  const students = [
    { name: 'Rahul Sharma', department: 'CSE', cgpa: 8.5, status: 'placed', company: 'Google' },
    { name: 'Priya Patel', department: 'ECE', cgpa: 8.2, status: 'interviewing', company: 'Microsoft' },
    { name: 'Amit Kumar', department: 'ME', cgpa: 7.8, status: 'applied', company: null },
    { name: 'Sneha Singh', department: 'CSE', cgpa: 9.1, status: 'placed', company: 'Amazon' }
  ];

  const renderDashboard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header admin">
        <h2>Admin Dashboard</h2>
        <p>Complete system overview</p>
      </div>
      
      <div className="grid grid-4 mb-20">
        {[
          { icon: 'fas fa-users', value: '1,247', label: 'Total Students' },
          { icon: 'fas fa-briefcase', value: '89', label: 'Active Internships' },
          { icon: 'fas fa-chart-line', value: '78%', label: 'Placement Rate' },
          { icon: 'fas fa-clock', value: '23', label: 'Pending Approvals' }
        ].map((kpi, index) => (
          <motion.div
            key={index}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <i className={kpi.icon} style={{ color: '#3f51b5' }}></i>
            <div className="content">
              <h3>{kpi.value}</h3>
              <p>{kpi.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-2 mb-20">
        <motion.div
          className="chart-container"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3>Placement Trends</h3>
          <div style={{ height: '300px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </motion.div>
        
        <motion.div
          className="card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Department Distribution</h3>
          {[
            { name: 'Computer Science', percentage: 35 },
            { name: 'Electronics', percentage: 25 },
            { name: 'Mechanical', percentage: 20 },
            { name: 'Others', percentage: 20 }
          ].map((dept, index) => (
            <motion.div
              key={index}
              style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <span style={{ minWidth: '120px', fontSize: '14px' }}>{dept.name}</span>
              <div style={{ flex: 1, height: '8px', background: '#e9ecef', borderRadius: '4px', overflow: 'hidden' }}>
                <motion.div
                  style={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '4px' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${dept.percentage}%` }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                />
              </div>
              <span style={{ fontWeight: 500 }}>{dept.percentage}%</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3>Upcoming Deadlines</h3>
        <div style={{ marginTop: '20px' }}>
          {[
            { company: 'Amazon', date: 'Dec 25, 2025' },
            { company: 'Google', date: 'Dec 30, 2025' },
            { company: 'Microsoft', date: 'Jan 5, 2026' }
          ].map((deadline, index) => (
            <motion.div
              key={index}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '10px',
                marginBottom: '10px'
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <span style={{ fontWeight: 500 }}>{deadline.company}</span>
              <span style={{ color: '#666', fontSize: '14px' }}>{deadline.date}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );

  const departmentData = {
    labels: ['CSE', 'ECE', 'ME', 'EEE', 'Civil', 'Others'],
    datasets: [{
      data: [35, 25, 20, 10, 7, 3],
      backgroundColor: ['#667eea', '#f093fb', '#ffeaa7', '#74b9ff', '#fd79a8', '#fdcb6e'],
      borderWidth: 0
    }]
  };

  const salaryData = {
    labels: ['0-3L', '3-5L', '5-8L', '8-12L', '12L+'],
    datasets: [{
      label: 'Number of Students',
      data: [45, 89, 156, 78, 32],
      backgroundColor: 'rgba(102, 126, 234, 0.8)',
      borderColor: '#667eea',
      borderWidth: 2
    }]
  };

  const companyTypeData = {
    labels: ['Product', 'Service', 'Startup', 'MNC', 'Government'],
    datasets: [{
      data: [40, 30, 15, 12, 3],
      backgroundColor: ['#00b894', '#e17055', '#a29bfe', '#fd79a8', '#fdcb6e']
    }]
  };

  const monthlyTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Applications',
        data: [120, 190, 300, 500, 200, 300, 450, 600, 400, 350, 280, 200],
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4
      },
      {
        label: 'Placements',
        data: [12, 19, 25, 45, 28, 35, 42, 58, 38, 45, 52, 48],
        borderColor: '#00b894',
        backgroundColor: 'rgba(0, 184, 148, 0.1)',
        tension: 0.4
      }
    ]
  };

  const renderAnalytics = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="animated-gradient" style={{ padding: '40px', borderRadius: '20px', marginBottom: '30px', textAlign: 'center', color: 'white' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>📊 Advanced Analytics</h2>
        <p>Comprehensive insights and data-driven decisions</p>
      </div>

      <div className="grid grid-4 mb-20">
        {[
          { value: '1,247', label: 'Total Students', icon: 'fas fa-users', color: '#667eea', trend: '+12%' },
          { value: '342', label: 'Placed Students', icon: 'fas fa-user-check', color: '#00b894', trend: '+8%' },
          { value: '₹6.8L', label: 'Avg Package', icon: 'fas fa-money-bill', color: '#fdcb6e', trend: '+15%' },
          { value: '89', label: 'Partner Companies', icon: 'fas fa-building', color: '#fd79a8', trend: '+5%' }
        ].map((metric, index) => (
          <motion.div
            key={index}
            className="card premium-card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <i className={metric.icon} style={{ fontSize: '32px', color: metric.color, marginBottom: '15px' }}></i>
            <h3 style={{ fontSize: '28px', fontWeight: 700, color: '#333', marginBottom: '5px' }}>{metric.value}</h3>
            <p style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>{metric.label}</p>
            <span style={{ 
              background: 'linear-gradient(135deg, #00b894 0%, #00a085 100%)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {metric.trend}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-2 mb-20">
        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 style={{ marginBottom: '20px' }}>📈 Monthly Trends</h3>
          <div style={{ height: '300px' }}>
            <Line data={monthlyTrendData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>

        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 style={{ marginBottom: '20px' }}>🏢 Company Types</h3>
          <div style={{ height: '300px' }}>
            <Pie data={companyTypeData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-2 mb-20">
        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={{ marginBottom: '20px' }}>💰 Salary Distribution</h3>
          <div style={{ height: '300px' }}>
            <Bar data={salaryData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>

        <motion.div
          className="card premium-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 style={{ marginBottom: '20px' }}>🎓 Department Wise</h3>
          <div style={{ height: '300px' }}>
            <Doughnut data={departmentData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-3 mb-20">
        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <i className="fas fa-trophy" style={{ fontSize: '48px', color: '#fdcb6e', marginBottom: '20px' }}></i>
          <h3>Top Performer</h3>
          <p style={{ color: '#333', fontWeight: '600', marginBottom: '10px' }}>CSE Department</p>
          <p style={{ color: '#666', fontSize: '14px' }}>95% Placement Rate</p>
        </motion.div>

        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <i className="fas fa-star" style={{ fontSize: '48px', color: '#fd79a8', marginBottom: '20px' }}></i>
          <h3>Highest Package</h3>
          <p style={{ color: '#333', fontWeight: '600', marginBottom: '10px' }}>₹25 LPA</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Google - Kishore Kumar</p>
        </motion.div>

        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <i className="fas fa-rocket" style={{ fontSize: '48px', color: '#a29bfe', marginBottom: '20px' }}></i>
          <h3>Growth Rate</h3>
          <p style={{ color: '#333', fontWeight: '600', marginBottom: '10px' }}>+23%</p>
          <p style={{ color: '#666', fontSize: '14px' }}>vs Last Year</p>
        </motion.div>
      </div>

      <motion.div
        className="card premium-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <h3 style={{ marginBottom: '20px' }}>📋 Detailed Reports</h3>
        <div className="grid grid-4">
          {[
            { icon: 'fas fa-file-pdf', label: 'Placement Report', desc: 'Comprehensive placement analysis', color: '#e74c3c' },
            { icon: 'fas fa-file-excel', label: 'Student Data', desc: 'Complete student database', color: '#27ae60' },
            { icon: 'fas fa-chart-line', label: 'Trend Analysis', desc: 'Multi-year comparison', color: '#3498db' },
            { icon: 'fas fa-share-alt', label: 'Share Dashboard', desc: 'Real-time analytics sharing', color: '#9b59b6' }
          ].map((report, index) => (
            <motion.button
              key={index}
              className="btn"
              style={{
                background: 'white',
                border: `2px solid ${report.color}`,
                color: report.color,
                padding: '20px',
                borderRadius: '15px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px'
              }}
              onClick={() => showNotification(`${report.label} generated successfully!`, 'success')}
              whileHover={{ scale: 1.05, backgroundColor: report.color, color: 'white' }}
              whileTap={{ scale: 0.95 }}
            >
              <i className={report.icon} style={{ fontSize: '24px' }}></i>
              <div>
                <h4 style={{ marginBottom: '5px', fontSize: '14px' }}>{report.label}</h4>
                <p style={{ fontSize: '12px', opacity: 0.8 }}>{report.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );

  const renderInternships = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2>Manage Internships</h2>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '30px', justifyContent: 'center' }}>
        {[
          { number: '89', label: 'Total' },
          { number: '67', label: 'Active' },
          { number: '22', label: 'Closed' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span style={{ display: 'block', fontSize: '32px', fontWeight: 700, color: '#333' }}>{stat.number}</span>
            <span style={{ color: '#666', fontSize: '14px' }}>{stat.label}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', padding: '20px', background: '#f8f9fa', fontWeight: 600, borderBottom: '1px solid #e9ecef' }}>
          <span>Company</span>
          <span>Position</span>
          <span>Stipend</span>
          <span>Applications</span>
          <span>Status</span>
        </div>
        {internships.map((internship, index) => (
          <motion.div
            key={index}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', padding: '20px', borderBottom: '1px solid #e9ecef', alignItems: 'center' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span>{internship.company}</span>
            <span>{internship.position}</span>
            <span>₹{internship.stipend.toLocaleString()}</span>
            <span>{internship.applications}</span>
            <span className={`status ${internship.status}`}>{internship.status}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderStudents = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h2>Students Management</h2>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '30px', justifyContent: 'center' }}>
        {[
          { number: '1,247', label: 'Total' },
          { number: '342', label: 'Placed' },
          { number: '905', label: 'Active' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            style={{ textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <span style={{ display: 'block', fontSize: '32px', fontWeight: 700, color: '#333' }}>{stat.number}</span>
            <span style={{ color: '#666', fontSize: '14px' }}>{stat.label}</span>
          </motion.div>
        ))}
      </div>
      
      <div className="card">
        {students.map((student, index) => (
          <motion.div
            key={index}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '20px',
              borderBottom: index < students.length - 1 ? '1px solid #e9ecef' : 'none'
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div>
              <h4 style={{ marginBottom: '5px' }}>{student.name}</h4>
              <p style={{ color: '#666', fontSize: '14px' }}>{student.department} • CGPA: {student.cgpa}</p>
            </div>
            <div>
              <span className={`status ${student.status}`}>
                {student.status === 'placed' ? `Placed at ${student.company}` : 
                 student.status === 'interviewing' ? `Interviewing at ${student.company}` : 
                 'Applied'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderSettings = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="animated-gradient" style={{ padding: '40px', borderRadius: '20px', marginBottom: '30px', textAlign: 'center', color: 'white' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>⚙️ System Settings</h2>
        <p>Configure and manage your internship portal</p>
      </div>

      <div className="grid grid-2 mb-20">
        {[
          { 
            title: 'Account & Security', 
            icon: 'fas fa-shield-alt',
            color: '#e74c3c',
            settings: [
              { label: 'Two-factor authentication', checked: true, desc: 'Enhanced security for admin accounts' },
              { label: 'Auto-logout after inactivity', checked: true, desc: '30 minutes timeout' },
              { label: 'Password complexity requirements', checked: true, desc: 'Enforce strong passwords' },
              { label: 'Login attempt monitoring', checked: false, desc: 'Track failed login attempts' }
            ]
          },
          { 
            title: 'Notifications & Alerts', 
            icon: 'fas fa-bell',
            color: '#f39c12',
            settings: [
              { label: 'Email notifications', checked: true, desc: 'Send updates via email' },
              { label: 'SMS alerts for urgent matters', checked: false, desc: 'Critical notifications only' },
              { label: 'Push notifications', checked: true, desc: 'Browser notifications' },
              { label: 'Weekly digest reports', checked: true, desc: 'Summary of activities' }
            ]
          },
          { 
            title: 'Application Management', 
            icon: 'fas fa-cogs',
            color: '#3498db',
            settings: [
              { label: 'Auto-approval for eligible students', checked: false, desc: 'Based on CGPA criteria' },
              { label: 'Application deadline reminders', checked: true, desc: '3 days before deadline' },
              { label: 'Bulk application processing', checked: true, desc: 'Process multiple applications' },
              { label: 'Interview scheduling automation', checked: false, desc: 'Auto-schedule based on availability' }
            ]
          },
          { 
            title: 'Data & Backup', 
            icon: 'fas fa-database',
            color: '#27ae60',
            settings: [
              { label: 'Daily automatic backups', checked: true, desc: 'Backup at 2:00 AM daily' },
              { label: 'Data encryption', checked: true, desc: 'Encrypt sensitive information' },
              { label: 'Export data permissions', checked: false, desc: 'Allow data export for authorized users' },
              { label: 'Data retention policy', checked: true, desc: 'Keep data for 7 years' }
            ]
          }
        ].map((group, groupIndex) => (
          <motion.div
            key={groupIndex}
            className="card premium-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
              <i className={group.icon} style={{ fontSize: '24px', color: group.color, marginRight: '15px' }}></i>
              <h4 style={{ color: '#333' }}>{group.title}</h4>
            </div>
            {group.settings.map((setting, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start', 
                marginBottom: '20px',
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '10px'
              }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontWeight: '500', color: '#333', display: 'block', marginBottom: '5px' }}>
                    {setting.label}
                  </label>
                  <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>{setting.desc}</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '50px', height: '25px' }}>
                  <input 
                    type="checkbox" 
                    defaultChecked={setting.checked}
                    style={{ opacity: 0, width: 0, height: 0 }}
                  />
                  <span style={{
                    position: 'absolute',
                    cursor: 'pointer',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: setting.checked ? '#28a745' : '#ccc',
                    transition: '0.4s',
                    borderRadius: '25px'
                  }}>
                    <span style={{
                      position: 'absolute',
                      content: '',
                      height: '19px',
                      width: '19px',
                      left: setting.checked ? '28px' : '3px',
                      bottom: '3px',
                      backgroundColor: 'white',
                      transition: '0.4s',
                      borderRadius: '50%'
                    }}></span>
                  </span>
                </label>
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-3 mb-20">
        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <i className="fas fa-users-cog" style={{ fontSize: '48px', color: '#9b59b6', marginBottom: '20px' }}></i>
          <h4>User Management</h4>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>Manage user roles and permissions</p>
          <button className="btn btn-secondary" onClick={() => showNotification('User management opened', 'info')}>
            Manage Users
          </button>
        </motion.div>

        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <i className="fas fa-download" style={{ fontSize: '48px', color: '#e67e22', marginBottom: '20px' }}></i>
          <h4>System Backup</h4>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>Download complete system backup</p>
          <button className="btn btn-secondary" onClick={() => showNotification('Backup initiated', 'success')}>
            Download Backup
          </button>
        </motion.div>

        <motion.div
          className="card premium-card text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <i className="fas fa-sync-alt" style={{ fontSize: '48px', color: '#1abc9c', marginBottom: '20px' }}></i>
          <h4>System Update</h4>
          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>Check for system updates</p>
          <button className="btn btn-secondary" onClick={() => showNotification('System is up to date', 'success')}>
            Check Updates
          </button>
        </motion.div>
      </div>

      <motion.div
        className="card premium-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h4 style={{ marginBottom: '20px', color: '#333' }}>
          <i className="fas fa-chart-pie" style={{ color: '#667eea', marginRight: '10px' }}></i>
          System Information
        </h4>
        <div className="grid grid-4">
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <h3 style={{ color: '#28a745', marginBottom: '10px' }}>99.9%</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>System Uptime</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <h3 style={{ color: '#3498db', marginBottom: '10px' }}>2.1GB</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Database Size</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <h3 style={{ color: '#e74c3c', marginBottom: '10px' }}>v2.4.1</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Current Version</p>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '15px' }}>
            <h3 style={{ color: '#f39c12', marginBottom: '10px' }}>156</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Active Sessions</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return renderDashboard();
      case 'analytics': return renderAnalytics();
      case 'internships': return renderInternships();
      case 'students': return renderStudents();
      case 'settings': return renderSettings();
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

export default AdminDashboard;