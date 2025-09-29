// Application State
let currentUser = null;
let currentRole = 'student';

// Sample Data
const sampleData = {
    students: [
        { id: 1, name: 'Rahul Sharma', email: 'rahul@student.edu', department: 'CSE', cgpa: 8.5, skills: ['Python', 'Java', 'React'], status: 'placed', company: 'Google' },
        { id: 2, name: 'Priya Patel', email: 'priya@student.edu', department: 'ECE', cgpa: 8.2, skills: ['C++', 'MATLAB', 'IoT'], status: 'interviewing', company: 'Microsoft' },
        { id: 3, name: 'Amit Kumar', email: 'amit@student.edu', department: 'ME', cgpa: 7.8, skills: ['CAD', 'Python', 'ML'], status: 'applied', company: null },
        { id: 4, name: 'Sneha Singh', email: 'sneha@student.edu', department: 'CSE', cgpa: 9.1, skills: ['Python', 'AI', 'Django'], status: 'placed', company: 'Amazon' }
    ],
    companies: [
        { id: 1, name: 'Google Inc.', email: 'hr@google.com', gst: '29ABCDE1234F1Z5', contact: 'HR Manager' },
        { id: 2, name: 'Microsoft Corp.', email: 'hr@microsoft.com', gst: '29FGHIJ5678K2L6', contact: 'Talent Acquisition' },
        { id: 3, name: 'Amazon', email: 'hr@amazon.com', gst: '29MNOPQ9012M3N7', contact: 'Recruitment Team' },
        { id: 4, name: 'Apple Inc.', email: 'hr@apple.com', gst: '29RSTUV3456P4Q8', contact: 'HR Director' }
    ],
    internships: [
        { id: 1, company: 'Google', title: 'Software Developer', skills_required: ['Python', 'Java', 'React'], stipend: 50000, duration: 6, location: 'Bangalore', applications: 45, status: 'active', deadline: '2025-12-25' },
        { id: 2, company: 'Microsoft', title: 'Data Science Intern', skills_required: ['Python', 'ML', 'SQL'], stipend: 45000, duration: 4, location: 'Hyderabad', applications: 32, status: 'active', deadline: '2025-12-30' },
        { id: 3, company: 'Amazon', title: 'Full Stack Developer', skills_required: ['JavaScript', 'Node.js', 'AWS'], stipend: 40000, duration: 6, location: 'Chennai', applications: 28, status: 'active', deadline: '2025-12-28' },
        { id: 4, company: 'Apple', title: 'Mobile Developer', skills_required: ['Swift', 'iOS', 'Xcode'], stipend: 55000, duration: 5, location: 'Mumbai', applications: 38, status: 'active', deadline: '2025-12-31' },
        { id: 5, company: 'TCS', title: 'Software Engineer Intern', skills_required: ['Java', 'Spring', 'MySQL'], stipend: 25000, duration: 6, location: 'Mumbai', applications: 67, status: 'active', deadline: '2025-12-20', source: 'scraped' },
        { id: 6, company: 'Infosys', title: 'Data Analyst Intern', skills_required: ['Python', 'SQL', 'Tableau'], stipend: 30000, duration: 4, location: 'Bangalore', applications: 45, status: 'active', deadline: '2025-12-22', source: 'scraped' }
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
    initializeATS();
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

// This function is now replaced by the enhanced loadStudentData above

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

// ATS Resume Scorer Functions
function initializeATS() {
    const resumeUpload = document.getElementById('resumeUpload');
    if (resumeUpload) {
        resumeUpload.addEventListener('change', handleResumeUpload);
    }
}

function handleResumeUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please upload a PDF or DOCX file', 'error');
        return;
    }
    
    showNotification('Analyzing resume...', 'info');
    
    // Simulate ATS analysis (in real implementation, this would call your Python backend)
    setTimeout(() => {
        const mockScore = Math.floor(Math.random() * 20) + 80; // Random score between 80-100
        displayATSResults(mockScore, file.name);
    }, 2000);
}

function displayATSResults(score, fileName) {
    const atsResults = document.getElementById('atsResults');
    const atsScore = document.getElementById('atsScore');
    const analysisContent = document.getElementById('analysisContent');
    
    atsScore.textContent = score;
    atsResults.style.display = 'block';
    
    const mockAnalysis = `
        <div class="analysis-section">
            <h4>📄 File: ${fileName}</h4>
            <h4>✅ Key Strengths:</h4>
            <ul>
                <li>Strong technical skills section</li>
                <li>Clear work experience format</li>
                <li>Relevant keywords present</li>
            </ul>
            <h4>⚠️ Areas for Improvement:</h4>
            <ul>
                <li>Add more quantified achievements</li>
                <li>Include relevant certifications</li>
                <li>Optimize keyword density</li>
            </ul>
            <h4>🎯 Recommendations:</h4>
            <ul>
                <li>Add action verbs to descriptions</li>
                <li>Include project outcomes with metrics</li>
                <li>Tailor skills to job requirements</li>
            </ul>
        </div>
    `;
    
    analysisContent.innerHTML = mockAnalysis;
    
    // Animate score
    animateScore(score);
    
    showNotification(`ATS Analysis complete! Score: ${score}/100`, 'success');
}

function animateScore(targetScore) {
    const scoreElement = document.getElementById('atsScore');
    let currentScore = 0;
    const increment = targetScore / 50;
    
    const animation = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(animation);
        }
        scoreElement.textContent = Math.floor(currentScore);
    }, 20);
}

// Recommendation System Functions
function calculateSkillMatch(studentSkills, requiredSkills) {
    if (!studentSkills || !requiredSkills) return 0;
    
    const studentSet = new Set(studentSkills.map(skill => skill.toLowerCase()));
    const requiredSet = new Set(requiredSkills.map(skill => skill.toLowerCase()));
    
    const intersection = new Set([...studentSet].filter(x => requiredSet.has(x)));
    return (intersection.size / requiredSet.size) * 100;
}

function getRecommendations(studentId) {
    const student = sampleData.students.find(s => s.id === studentId);
    if (!student) return [];
    
    const recommendations = sampleData.internships.map(internship => {
        const skillMatch = calculateSkillMatch(student.skills, internship.skills_required);
        const cgpaBonus = Math.min((student.cgpa - 7.0) * 10, 20);
        const totalScore = skillMatch + cgpaBonus;
        
        return {
            internship,
            matchScore: totalScore,
            skillMatch,
            cgpaBonus
        };
    });
    
    return recommendations.sort((a, b) => b.matchScore - a.matchScore);
}

function loadRecommendations() {
    const currentStudentId = 1; // In real app, get from current user
    const recommendations = getRecommendations(currentStudentId);
    const recommendationsList = document.getElementById('recommendationsList');
    
    if (!recommendationsList) return;
    
    const html = recommendations.slice(0, 3).map((rec, index) => {
        const internship = rec.internship;
        const matchColor = rec.matchScore >= 80 ? '#28a745' : rec.matchScore >= 60 ? '#ffc107' : '#dc3545';
        
        return `
            <div class="recommendation-card">
                <div class="recommendation-header">
                    <div class="company-info">
                        <div class="company-logo">${internship.company.charAt(0)}</div>
                        <div>
                            <h4>${internship.company}</h4>
                            <p>${internship.title}</p>
                        </div>
                    </div>
                    <div class="match-score" style="color: ${matchColor}">
                        <span class="score">${Math.round(rec.matchScore)}%</span>
                        <small>Match</small>
                    </div>
                </div>
                <div class="recommendation-details">
                    <div class="detail-row">
                        <span><i class="fas fa-map-marker-alt"></i> ${internship.location}</span>
                        <span><i class="fas fa-money-bill"></i> ₹${internship.stipend.toLocaleString()}/month</span>
                    </div>
                    <div class="detail-row">
                        <span><i class="fas fa-clock"></i> ${internship.duration} months</span>
                        <span><i class="fas fa-users"></i> ${internship.applications} applicants</span>
                    </div>
                    <div class="skills-match">
                        <strong>Required Skills:</strong> ${internship.skills_required.join(', ')}
                    </div>
                    <div class="match-breakdown">
                        <small>Skill Match: ${Math.round(rec.skillMatch)}% | CGPA Bonus: ${Math.round(rec.cgpaBonus)}%</small>
                    </div>
                </div>
                <div class="recommendation-actions">
                    <button class="btn-primary" onclick="applyToInternship(${internship.id})">Apply Now</button>
                    <button class="btn-secondary" onclick="viewInternshipDetails(${internship.id})">View Details</button>
                </div>
            </div>
        `;
    }).join('');
    
    recommendationsList.innerHTML = html;
}

// Web Scraping Functions (Mock)
function refreshInternships() {
    showNotification('Fetching latest internships from web...', 'info');
    
    // Simulate web scraping delay
    setTimeout(() => {
        const scrapedInternships = [
            { id: 7, company: 'Wipro', title: 'Web Developer Intern', skills_required: ['HTML', 'CSS', 'JavaScript'], stipend: 28000, duration: 5, location: 'Pune', applications: 23, status: 'active', deadline: '2025-12-18', source: 'scraped' },
            { id: 8, company: 'HCL', title: 'Cloud Engineer Intern', skills_required: ['AWS', 'Docker', 'Kubernetes'], stipend: 35000, duration: 6, location: 'Noida', applications: 31, status: 'active', deadline: '2025-12-24', source: 'scraped' }
        ];
        
        // Add to existing data
        sampleData.internships.push(...scrapedInternships);
        
        // Reload internships display
        loadStudentData();
        
        showNotification(`Found ${scrapedInternships.length} new internships!`, 'success');
    }, 1500);
}

// Enhanced Student Data Loading
function loadStudentData() {
    loadInternshipsGrid();
    loadRecommendations();
}

function loadInternshipsGrid() {
    const internshipsGrid = document.getElementById('internshipsGrid');
    if (!internshipsGrid) return;
    
    const html = sampleData.internships.map(internship => {
        const isScraped = internship.source === 'scraped';
        const badgeHtml = isScraped ? '<span class="new-badge">🆕 New</span>' : '';
        
        return `
            <div class="internship-card ${isScraped ? 'scraped' : ''}">
                <div class="company-header">
                    <div class="company-logo">${internship.company.charAt(0)}</div>
                    <div>
                        <h4>${internship.company} ${badgeHtml}</h4>
                        <p>${internship.title}</p>
                    </div>
                </div>
                <div class="internship-details">
                    <p><i class="fas fa-money-bill"></i> ₹${internship.stipend.toLocaleString()}/month</p>
                    <p><i class="fas fa-clock"></i> ${internship.duration} months</p>
                    <p><i class="fas fa-map-marker"></i> ${internship.location}</p>
                    <p><i class="fas fa-cogs"></i> ${internship.skills_required.join(', ')}</p>
                </div>
                <div class="internship-actions">
                    <button class="btn-primary" onclick="applyToInternship(${internship.id})">Apply Now</button>
                    <small>${internship.applications} applicants</small>
                </div>
            </div>
        `;
    }).join('');
    
    internshipsGrid.innerHTML = html;
}

function applyToInternship(internshipId) {
    const internship = sampleData.internships.find(i => i.id === internshipId);
    if (internship) {
        showNotification(`Application submitted to ${internship.company}!`, 'success');
        internship.applications += 1;
        loadInternshipsGrid(); // Refresh to show updated application count
    }
}

function viewInternshipDetails(internshipId) {
    const internship = sampleData.internships.find(i => i.id === internshipId);
    if (internship) {
        showNotification(`Viewing details for ${internship.company} - ${internship.title}`, 'info');
        // In real app, this would open a detailed modal or navigate to details page
    }
}

// Search and Filter Functions
function initializeSearchAndFilters() {
    const searchInput = document.getElementById('searchInternships');
    const locationFilter = document.getElementById('locationFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterInternships);
    }
    
    if (locationFilter) {
        locationFilter.addEventListener('change', filterInternships);
    }
}

function filterInternships() {
    const searchTerm = document.getElementById('searchInternships')?.value.toLowerCase() || '';
    const locationFilter = document.getElementById('locationFilter')?.value.toLowerCase() || '';
    
    const internshipCards = document.querySelectorAll('.internship-card');
    
    internshipCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const matchesSearch = !searchTerm || text.includes(searchTerm);
        const matchesLocation = !locationFilter || text.includes(locationFilter);
        
        card.style.display = (matchesSearch && matchesLocation) ? 'block' : 'none';
    });
}

// Initialize search and filters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initializeSearchAndFilters, 100);
});