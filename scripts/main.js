// Application State
let currentUser = null;
let currentRole = 'student';

// Sample Data
const sampleData = {
    students: [
        { id: 1, name: 'Rahul Sharma', email: 'rahul@student.edu', department: 'CSE', cgpa: 8.5, status: 'placed', company: 'Google' },
        { id: 2, name: 'Priya Patel', email: 'priya@student.edu', department: 'ECE', cgpa: 8.2, status: 'interviewing', company: 'Microsoft' },
        { id: 3, name: 'Amit Kumar', email: 'amit@student.edu', department: 'ME', cgpa: 7.8, status: 'applied', company: null },
        { id: 4, name: 'Sneha Singh', email: 'sneha@student.edu', department: 'CSE', cgpa: 9.1, status: 'placed', company: 'Amazon' }
    ],
    companies: [
        { id: 1, name: 'Google Inc.', email: 'hr@google.com', gst: '29ABCDE1234F1Z5', contact: 'HR Manager' },
        { id: 2, name: 'Microsoft Corp.', email: 'hr@microsoft.com', gst: '29FGHIJ5678K2L6', contact: 'Talent Acquisition' },
        { id: 3, name: 'Amazon', email: 'hr@amazon.com', gst: '29MNOPQ9012M3N7', contact: 'Recruitment Team' },
        { id: 4, name: 'Apple Inc.', email: 'hr@apple.com', gst: '29RSTUV3456P4Q8', contact: 'HR Director' }
    ],
    internships: [
        { id: 1, company: 'Google', title: 'Software Developer', stipend: 50000, duration: 6, location: 'Bangalore', applications: 45, status: 'active', deadline: '2025-12-25' },
        { id: 2, company: 'Microsoft', title: 'Data Science Intern', stipend: 45000, duration: 4, location: 'Hyderabad', applications: 32, status: 'active', deadline: '2025-12-30' },
        { id: 3, company: 'Amazon', title: 'Full Stack Developer', stipend: 40000, duration: 6, location: 'Chennai', applications: 28, status: 'active', deadline: '2025-12-28' },
        { id: 4, company: 'Apple', title: 'Mobile Developer', stipend: 55000, duration: 5, location: 'Mumbai', applications: 38, status: 'active', deadline: '2025-12-31' }
    ],
    applications: [
        { id: 1, studentId: 1, internshipId: 1, status: 'under-review', appliedDate: '2025-12-15', mentor: 'Dr. Kishore Kumar' },
        { id: 2, studentId: 2, internshipId: 2, status: 'shortlisted', appliedDate: '2025-12-14', mentor: 'Dr. Priya Sharma' },
        { id: 3, studentId: 3, internshipId: 3, status: 'pending', appliedDate: '2025-12-13', mentor: 'Dr. Amit Patel' }
    ]
};

// Test Credentials
const testCredentials = {
    student: { email: 'student@college.edu', password: 'student123' },
    company: { email: 'hr@google.com', password: 'google123' },
    admin: { email: 'admin@college.edu', password: 'admin123' }
};

// DOM Elements
const screens = {
    login: document.getElementById('loginScreen'),
    register: document.getElementById('registerScreen'),
    studentDashboard: document.getElementById('studentDashboard'),
    companyDashboard: document.getElementById('companyDashboard'),
    adminDashboard: document.getElementById('adminDashboard')
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    showScreen('login');
    initializeCharts();
});

// Event Listeners
function initializeEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const role = this.dataset.role;
            switchRole(role);
        });
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Register form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Navigation
    document.getElementById('showRegister').addEventListener('click', () => showScreen('register'));
    document.getElementById('backToLogin').addEventListener('click', () => showScreen('login'));

    // Dashboard navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            const dashboard = this.closest('.dashboard').id;
            switchSection(dashboard, section);
        });
    });

    // Post internship form
    const postForm = document.querySelector('.post-internship-form');
    if (postForm) {
        postForm.addEventListener('submit', handlePostInternship);
    }

    // Application actions
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-success') && e.target.textContent === 'Apply Now') {
            handleApplyInternship(e);
        }
        if (e.target.classList.contains('btn-success') && e.target.textContent === 'Approve') {
            handleApproveApplication(e);
        }
        if (e.target.classList.contains('btn-danger') && e.target.textContent === 'Reject') {
            handleRejectApplication(e);
        }
    });
}

// Role Switching
function switchRole(role) {
    currentRole = role;
    
    // Update tab appearance
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-role="${role}"]`).classList.add('active');

    // Show/hide Google signin for students
    const googleSignin = document.getElementById('googleSignin');
    googleSignin.style.display = role === 'student' ? 'block' : 'none';

    // Update register form fields
    document.querySelectorAll('.role-fields').forEach(field => {
        field.style.display = 'none';
    });
    document.getElementById(`${role}Fields`).style.display = 'block';
}

// Screen Management
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
    }
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Check test credentials
    const testCred = testCredentials[currentRole];
    if (email === testCred.email && password === testCred.password) {
        currentUser = { email, role: currentRole };
        showDashboard(currentRole);
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid credentials. Please use test credentials.', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    showNotification('Registration successful! Please login.', 'success');
    showScreen('login');
}

function logout() {
    currentUser = null;
    showScreen('login');
    document.getElementById('loginForm').reset();
    showNotification('Logged out successfully!', 'success');
}

// Dashboard Management
function showDashboard(role) {
    const dashboardName = `${role}Dashboard`;
    showScreen(dashboardName);
    
    // Load dashboard data
    loadDashboardData(role);
}

function switchSection(dashboard, section) {
    // Update navigation
    const navItems = document.querySelectorAll(`#${dashboard} .nav-item`);
    navItems.forEach(item => item.classList.remove('active'));
    document.querySelector(`#${dashboard} [data-section="${section}"]`).classList.add('active');

    // Show section
    const sections = document.querySelectorAll(`#${dashboard} .section`);
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(`${dashboard.replace('Dashboard', '')}${section.charAt(0).toUpperCase() + section.slice(1)}Section`).classList.add('active');
}

// Data Loading
function loadDashboardData(role) {
    switch(role) {
        case 'student':
            loadStudentData();
            break;
        case 'company':
            loadCompanyData();
            break;
        case 'admin':
            loadAdminData();
            break;
    }
}

function loadStudentData() {
    // Load student-specific data
    const internshipsGrid = document.querySelector('#studentInternshipsSection .internships-grid');
    if (internshipsGrid) {
        internshipsGrid.innerHTML = sampleData.internships.map(internship => `
            <div class="internship-card">
                <div class="company-header">
                    <div class="company-logo">${internship.company.charAt(0)}</div>
                    <div>
                        <h4>${internship.company}</h4>
                        <p>${internship.title}</p>
                    </div>
                </div>
                <div class="internship-details">
                    <p><i class="fas fa-money-bill"></i> ₹${internship.stipend.toLocaleString()}/month</p>
                    <p><i class="fas fa-clock"></i> ${internship.duration} months</p>
                    <p><i class="fas fa-map-marker"></i> ${internship.location}</p>
                </div>
                <button class="btn-primary">Apply Now</button>
            </div>
        `).join('');
    }
}

function loadCompanyData() {
    // Load company-specific data
    const applicationsList = document.querySelector('#companyApplicationsSection .applications-list');
    if (applicationsList) {
        const companyApplications = sampleData.students.slice(0, 3).map((student, index) => `
            <div class="application-card detailed">
                <div class="applicant-header">
                    <h4>${student.name}</h4>
                    <span class="status ${index === 0 ? 'pending' : index === 1 ? 'under-review' : 'shortlisted'}">${index === 0 ? 'Pending' : index === 1 ? 'Under Review' : 'Shortlisted'}</span>
                </div>
                <p>Software Developer • Applied: Dec ${15 - index}, 2025</p>
                <div class="applicant-details">
                    <p><strong>CGPA:</strong> ${student.cgpa} • <strong>Department:</strong> ${student.department}</p>
                    <p><strong>Skills:</strong> Java, Python, React</p>
                </div>
                <div class="application-actions">
                    <button class="btn-success">Shortlist</button>
                    <button class="btn-warning">Review</button>
                    <button class="btn-danger">Reject</button>
                </div>
            </div>
        `).join('');
        applicationsList.innerHTML = companyApplications;
    }
}

function loadAdminData() {
    // Load admin-specific data
    const internshipsTable = document.querySelector('#adminInternshipsSection .internships-table');
    if (internshipsTable && !internshipsTable.querySelector('.table-row')) {
        const tableRows = sampleData.internships.map(internship => `
            <div class="table-row">
                <span>${internship.company}</span>
                <span>${internship.title}</span>
                <span>₹${internship.stipend.toLocaleString()}</span>
                <span>${internship.applications}</span>
                <span class="status active">Active</span>
            </div>
        `).join('');
        internshipsTable.innerHTML = internshipsTable.innerHTML + tableRows;
    }

    const studentsList = document.querySelector('#adminStudentsSection .students-list');
    if (studentsList && !studentsList.querySelector('.student-card')) {
        const studentCards = sampleData.students.map(student => `
            <div class="student-card">
                <div class="student-info">
                    <h4>${student.name}</h4>
                    <p>${student.department} • CGPA: ${student.cgpa}</p>
                </div>
                <div class="student-status">
                    <span class="status ${student.status}">${student.status === 'placed' ? `Placed at ${student.company}` : student.status === 'interviewing' ? `Interviewing at ${student.company}` : 'Applied'}</span>
                </div>
            </div>
        `).join('');
        studentsList.innerHTML = studentCards;
    }
}

// Chart Initialization
function initializeCharts() {
    // Placement Trends Chart
    const ctx = document.getElementById('placementChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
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
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// Event Handlers
function handlePostInternship(e) {
    e.preventDefault();
    showNotification('Internship posted successfully!', 'success');
    e.target.reset();
}

function handleApplyInternship(e) {
    showNotification('Application submitted successfully!', 'success');
    e.target.textContent = 'Applied';
    e.target.disabled = true;
    e.target.classList.remove('btn-primary');
    e.target.classList.add('btn-secondary');
}

function handleApproveApplication(e) {
    const card = e.target.closest('.application-card, .application-item');
    const statusElement = card.querySelector('.status');
    statusElement.textContent = 'Approved';
    statusElement.className = 'status placed';
    showNotification('Application approved!', 'success');
}

function handleRejectApplication(e) {
    const card = e.target.closest('.application-card, .application-item');
    const statusElement = card.querySelector('.status');
    statusElement.textContent = 'Rejected';
    statusElement.className = 'status rejected';
    showNotification('Application rejected!', 'info');
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Google Sign-in (Mock)
function handleGoogleSignin() {
    currentUser = { email: 'student@gmail.com', role: 'student' };
    showDashboard('student');
    showNotification('Google sign-in successful!', 'success');
}

// Export functions for global access
window.logout = logout;
window.handleGoogleSignin = handleGoogleSignin;

// Additional Features
function exportData(format) {
    showNotification(`Exporting data in ${format} format...`, 'info');
}

function generateReport() {
    showNotification('Generating comprehensive report...', 'info');
}

// Search and Filter Functions
function searchInternships(query) {
    const internships = document.querySelectorAll('.internship-card');
    internships.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query.toLowerCase()) ? 'block' : 'none';
    });
}

function filterApplications(status) {
    const applications = document.querySelectorAll('.application-card');
    applications.forEach(card => {
        const statusElement = card.querySelector('.status');
        if (status === 'all' || statusElement.textContent.toLowerCase().includes(status.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Real-time Updates (Mock)
function startRealTimeUpdates() {
    setInterval(() => {
        // Simulate real-time updates
        const randomStat = document.querySelector('.stat-card h3');
        if (randomStat && Math.random() > 0.95) {
            const currentValue = parseInt(randomStat.textContent);
            randomStat.textContent = currentValue + 1;
        }
    }, 5000);
}

// Initialize real-time updates
startRealTimeUpdates();

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'l':
                e.preventDefault();
                logout();
                break;
            case 'h':
                e.preventDefault();
                if (currentUser) {
                    const dashboard = document.querySelector('.dashboard.screen.active');
                    if (dashboard) {
                        switchSection(dashboard.id, 'dashboard');
                    }
                }
                break;
        }
    }
});

// Responsive menu toggle (for mobile)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('mobile-active');
}

// Add mobile menu styles
const mobileStyles = `
    @media (max-width: 768px) {
        .nav-menu.mobile-active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            padding: 20px;
        }
    }
`;

// Add mobile styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = mobileStyles;
document.head.appendChild(styleSheet);