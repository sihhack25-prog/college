export const sampleData = {
  students: [
    { id: 1, name: 'Kishore Kumar', email: 'kishore@student.edu', department: 'CSE', cgpa: 8.5, status: 'active', company: null, skills: ['Python', 'JavaScript', 'React', 'Node.js', 'MongoDB'], year: '4th Year' },
    { id: 2, name: 'Priya Sharma', email: 'priya@student.edu', department: 'ECE', cgpa: 8.8, status: 'interviewing', company: 'Microsoft', skills: ['Java', 'Spring', 'AWS'], year: '3rd Year' },
    { id: 3, name: 'Rahul Patel', email: 'rahul@student.edu', department: 'ME', cgpa: 8.5, status: 'applied', company: null, skills: ['AutoCAD', 'SolidWorks', 'MATLAB'], year: '4th Year' },
    { id: 4, name: 'Sneha Singh', email: 'sneha@student.edu', department: 'CSE', cgpa: 9.1, status: 'placed', company: 'Amazon', skills: ['Python', 'Django', 'PostgreSQL'], year: '4th Year' },
    { id: 5, name: 'Arjun Reddy', email: 'arjun@student.edu', department: 'ECE', cgpa: 8.3, status: 'under-review', company: 'Apple', skills: ['Swift', 'iOS', 'Objective-C'], year: '3rd Year' },
    { id: 6, name: 'Ananya Gupta', email: 'ananya@student.edu', department: 'CSE', cgpa: 8.9, status: 'shortlisted', company: 'Netflix', skills: ['JavaScript', 'React', 'MongoDB'], year: '4th Year' },
    { id: 7, name: 'Vikram Joshi', email: 'vikram@student.edu', department: 'ME', cgpa: 8.1, status: 'applied', company: null, skills: ['Mechanical Design', 'CAD', 'Simulation'], year: '3rd Year' },
    { id: 8, name: 'Kavya Nair', email: 'kavya@student.edu', department: 'ECE', cgpa: 8.7, status: 'placed', company: 'Intel', skills: ['VLSI', 'Verilog', 'FPGA'], year: '4th Year' }
  ],
  
  companies: [
    { id: 1, name: 'Google Inc.', email: 'hr@google.com', gst: '29ABCDE1234F1Z5', contact: 'Kishore HR Manager', industry: 'Technology', location: 'Bangalore', employees: '50000+' },
    { id: 2, name: 'Microsoft Corp.', email: 'hr@microsoft.com', gst: '29FGHIJ5678K2L6', contact: 'Talent Acquisition', industry: 'Technology', location: 'Hyderabad', employees: '25000+' },
    { id: 3, name: 'Amazon', email: 'hr@amazon.com', gst: '29MNOPQ9012M3N7', contact: 'Recruitment Team', industry: 'E-commerce', location: 'Chennai', employees: '100000+' },
    { id: 4, name: 'Apple Inc.', email: 'hr@apple.com', gst: '29RSTUV3456P4Q8', contact: 'HR Director', industry: 'Technology', location: 'Mumbai', employees: '15000+' },
    { id: 5, name: 'Netflix', email: 'hr@netflix.com', gst: '29WXYZ7890R5S9', contact: 'Kishore Talent Lead', industry: 'Entertainment', location: 'Pune', employees: '8000+' },
    { id: 6, name: 'Intel Corporation', email: 'hr@intel.com', gst: '29ABCD1357T6U0', contact: 'Campus Relations', industry: 'Semiconductors', location: 'Bangalore', employees: '30000+' }
  ],
  
  internships: [
    { id: 1, company: 'Google', title: 'Software Developer Intern', stipend: 75000, duration: 6, location: 'Bangalore', applications: 156, status: 'active', deadline: '2025-12-25', description: 'Full-stack development with modern technologies', requirements: ['React', 'Node.js', 'Python'], type: 'Full-time' },
    { id: 2, company: 'Microsoft', title: 'Data Science Intern', stipend: 65000, duration: 4, location: 'Hyderabad', applications: 89, status: 'active', deadline: '2025-12-30', description: 'Machine learning and data analytics projects', requirements: ['Python', 'ML', 'SQL'], type: 'Full-time' },
    { id: 3, company: 'Amazon', title: 'Cloud Engineer Intern', stipend: 70000, duration: 6, location: 'Chennai', applications: 134, status: 'active', deadline: '2025-12-28', description: 'AWS cloud infrastructure and DevOps', requirements: ['AWS', 'Docker', 'Kubernetes'], type: 'Full-time' },
    { id: 4, company: 'Apple', title: 'iOS Developer Intern', stipend: 80000, duration: 5, location: 'Mumbai', applications: 67, status: 'active', deadline: '2025-12-31', description: 'Native iOS app development', requirements: ['Swift', 'iOS', 'Xcode'], type: 'Full-time' },
    { id: 5, company: 'Netflix', title: 'Frontend Developer Intern', stipend: 60000, duration: 4, location: 'Pune', applications: 98, status: 'active', deadline: '2026-01-05', description: 'React-based streaming platform development', requirements: ['React', 'JavaScript', 'CSS'], type: 'Part-time' },
    { id: 6, company: 'Intel', title: 'Hardware Engineer Intern', stipend: 55000, duration: 6, location: 'Bangalore', applications: 45, status: 'active', deadline: '2026-01-10', description: 'Chip design and verification', requirements: ['Verilog', 'VLSI', 'Digital Design'], type: 'Full-time' },
    { id: 7, company: 'Google', title: 'Product Manager Intern', stipend: 85000, duration: 3, location: 'Bangalore', applications: 78, status: 'active', deadline: '2026-01-15', description: 'Product strategy and user research', requirements: ['Analytics', 'Strategy', 'Communication'], type: 'Full-time' },
    { id: 8, company: 'Microsoft', title: 'UX Designer Intern', stipend: 50000, duration: 4, location: 'Hyderabad', applications: 56, status: 'active', deadline: '2026-01-20', description: 'User experience design for enterprise products', requirements: ['Figma', 'Design Thinking', 'Prototyping'], type: 'Part-time' }
  ],
  
  applications: [
    { id: 1, studentId: 1, internshipId: 1, status: 'approved', appliedDate: '2025-12-15', mentor: 'Dr. Kishore Kumar', interviewDate: '2025-12-22', feedback: 'Excellent technical skills' },
    { id: 2, studentId: 2, internshipId: 2, status: 'under-review', appliedDate: '2025-12-14', mentor: 'Dr. Priya Sharma', interviewDate: null, feedback: null },
    { id: 3, studentId: 3, internshipId: 3, status: 'shortlisted', appliedDate: '2025-12-13', mentor: 'Dr. Amit Patel', interviewDate: '2025-12-25', feedback: 'Good potential' },
    { id: 4, studentId: 4, internshipId: 4, status: 'approved', appliedDate: '2025-12-12', mentor: 'Dr. Kishore Kumar', interviewDate: '2025-12-20', feedback: 'Strong coding abilities' },
    { id: 5, studentId: 5, internshipId: 5, status: 'pending', appliedDate: '2025-12-11', mentor: 'Dr. Sneha Singh', interviewDate: null, feedback: null },
    { id: 6, studentId: 6, internshipId: 6, status: 'rejected', appliedDate: '2025-12-10', mentor: 'Dr. Rahul Gupta', interviewDate: '2025-12-18', feedback: 'Needs more experience' },
    { id: 7, studentId: 7, internshipId: 7, status: 'under-review', appliedDate: '2025-12-09', mentor: 'Dr. Kishore Kumar', interviewDate: null, feedback: null },
    { id: 8, studentId: 8, internshipId: 8, status: 'shortlisted', appliedDate: '2025-12-08', mentor: 'Dr. Ananya Reddy', interviewDate: '2025-12-26', feedback: 'Creative approach' }
  ],

  recommendations: [
    { id: 1, title: 'Google Software Developer', match: 95, reason: 'Perfect match for your React and Python skills', company: 'Google', stipend: 75000 },
    { id: 2, title: 'Netflix Frontend Developer', match: 88, reason: 'Your JavaScript expertise aligns well', company: 'Netflix', stipend: 60000 },
    { id: 3, title: 'Amazon Cloud Engineer', match: 82, reason: 'Good fit for your technical background', company: 'Amazon', stipend: 70000 },
    { id: 4, title: 'Microsoft Data Science', match: 78, reason: 'Your analytical skills are valuable', company: 'Microsoft', stipend: 65000 }
  ]
};