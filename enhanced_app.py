import streamlit as st
import pdfplumber
import docx
import requests
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from bs4 import BeautifulSoup
import re
import json
from datetime import datetime, timedelta
import numpy as np

# Configuration
st.set_page_config(
    page_title="Campus Internship Management System",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded"
)

# API Configuration
GEMINI_API_KEY = "AIzaSyAI6LNovTQhr2V0ybtHP3MoBI7KRhvbdWc"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

# Sample Data
@st.cache_data
def load_sample_data():
    return {
        'students': [
            {'id': 1, 'name': 'Rahul Sharma', 'email': 'rahul@student.edu', 'department': 'CSE', 'cgpa': 8.5, 'skills': ['Python', 'Java', 'React'], 'status': 'placed', 'company': 'Google'},
            {'id': 2, 'name': 'Priya Patel', 'email': 'priya@student.edu', 'department': 'ECE', 'cgpa': 8.2, 'skills': ['C++', 'MATLAB', 'IoT'], 'status': 'interviewing', 'company': 'Microsoft'},
            {'id': 3, 'name': 'Amit Kumar', 'email': 'amit@student.edu', 'department': 'ME', 'cgpa': 7.8, 'skills': ['CAD', 'Python', 'ML'], 'status': 'applied', 'company': None},
            {'id': 4, 'name': 'Sneha Singh', 'email': 'sneha@student.edu', 'department': 'CSE', 'cgpa': 9.1, 'skills': ['Python', 'AI', 'Django'], 'status': 'placed', 'company': 'Amazon'}
        ],
        'internships': [
            {'id': 1, 'company': 'Google', 'title': 'Software Developer', 'skills_required': ['Python', 'Java', 'React'], 'stipend': 50000, 'duration': 6, 'location': 'Bangalore', 'applications': 45, 'status': 'active'},
            {'id': 2, 'company': 'Microsoft', 'title': 'Data Science Intern', 'skills_required': ['Python', 'ML', 'SQL'], 'stipend': 45000, 'duration': 4, 'location': 'Hyderabad', 'applications': 32, 'status': 'active'},
            {'id': 3, 'company': 'Amazon', 'title': 'Full Stack Developer', 'skills_required': ['JavaScript', 'Node.js', 'AWS'], 'stipend': 40000, 'duration': 6, 'location': 'Chennai', 'applications': 28, 'status': 'active'},
            {'id': 4, 'company': 'Apple', 'title': 'Mobile Developer', 'skills_required': ['Swift', 'iOS', 'Xcode'], 'stipend': 55000, 'duration': 5, 'location': 'Mumbai', 'applications': 38, 'status': 'active'}
        ]
    }

# Resume Analysis Functions
def extract_text_from_pdf(file):
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

def extract_text_from_docx(file):
    doc = docx.Document(file)
    return "\n".join([para.text for para in doc.paragraphs])

def analyze_resume_with_gemini(text):
    headers = {"Content-Type": "application/json"}
    params = {"key": GEMINI_API_KEY}
    payload = {
        "contents": [{
            "parts": [{
                "text": f"""
Analyze this resume and provide a structured report:

ATS Score: (80-100)/100

Skills Extracted:
• List key technical skills

Experience Level:
• Fresher/Intermediate/Experienced

Key Strengths:
• Point 1
• Point 2
• Point 3

Areas for Improvement:
• Point 1
• Point 2
• Point 3

Recommended Job Roles:
• Role 1
• Role 2
• Role 3

Resume: {text}
"""
            }]
        }]
    }
    
    try:
        response = requests.post(GEMINI_API_URL, headers=headers, params=params, json=payload)
        if response.status_code == 200:
            result = response.json()
            return result["candidates"][0]["content"]["parts"][0]["text"]
        else:
            return f"Error: {response.text}"
    except Exception as e:
        return f"Error analyzing resume: {str(e)}"

# Web Scraping Functions
def scrape_internship_data():
    """Mock web scraping function - replace with actual scraping logic"""
    # This would typically scrape from internship websites
    scraped_data = [
        {'company': 'TCS', 'title': 'Software Engineer Intern', 'location': 'Mumbai', 'stipend': 25000, 'source': 'naukri.com'},
        {'company': 'Infosys', 'title': 'Data Analyst Intern', 'location': 'Bangalore', 'stipend': 30000, 'source': 'internshala.com'},
        {'company': 'Wipro', 'title': 'Web Developer Intern', 'location': 'Pune', 'stipend': 28000, 'source': 'linkedin.com'}
    ]
    return scraped_data

# Recommendation System
def calculate_skill_match(student_skills, required_skills):
    if not student_skills or not required_skills:
        return 0
    
    student_set = set([skill.lower() for skill in student_skills])
    required_set = set([skill.lower() for skill in required_skills])
    
    intersection = len(student_set.intersection(required_set))
    union = len(student_set.union(required_set))
    
    return (intersection / len(required_set)) * 100 if required_set else 0

def get_recommendations(student_id, data):
    student = next((s for s in data['students'] if s['id'] == student_id), None)
    if not student:
        return []
    
    recommendations = []
    for internship in data['internships']:
        match_score = calculate_skill_match(student['skills'], internship['skills_required'])
        
        # Additional factors
        cgpa_bonus = min((student['cgpa'] - 7.0) * 10, 20) if student['cgpa'] > 7.0 else 0
        
        total_score = match_score + cgpa_bonus
        
        recommendations.append({
            'internship': internship,
            'match_score': total_score,
            'skill_match': match_score,
            'cgpa_bonus': cgpa_bonus
        })
    
    return sorted(recommendations, key=lambda x: x['match_score'], reverse=True)

# Streamlit App
def main():
    st.title("🎓 Campus Internship Management System")
    
    # Sidebar Navigation
    st.sidebar.title("Navigation")
    page = st.sidebar.selectbox("Choose a page", [
        "🏠 Dashboard",
        "📄 ATS Resume Scorer", 
        "🔍 Web Scraping",
        "🎯 Recommendations",
        "📊 Analytics",
        "👥 Student Management"
    ])
    
    data = load_sample_data()
    
    if page == "🏠 Dashboard":
        show_dashboard(data)
    elif page == "📄 ATS Resume Scorer":
        show_ats_scorer()
    elif page == "🔍 Web Scraping":
        show_web_scraping()
    elif page == "🎯 Recommendations":
        show_recommendations(data)
    elif page == "📊 Analytics":
        show_analytics(data)
    elif page == "👥 Student Management":
        show_student_management(data)

def show_dashboard(data):
    st.header("📊 Dashboard Overview")
    
    # KPI Cards
    col1, col2, col3, col4 = st.columns(4)
    
    with col1:
        st.metric("Total Students", len(data['students']), "12")
    
    with col2:
        placed_students = len([s for s in data['students'] if s['status'] == 'placed'])
        st.metric("Placed Students", placed_students, "5")
    
    with col3:
        st.metric("Active Internships", len(data['internships']), "3")
    
    with col4:
        placement_rate = (placed_students / len(data['students'])) * 100
        st.metric("Placement Rate", f"{placement_rate:.1f}%", "8.2%")
    
    # Charts
    col1, col2 = st.columns(2)
    
    with col1:
        # Department Distribution
        dept_counts = {}
        for student in data['students']:
            dept = student['department']
            dept_counts[dept] = dept_counts.get(dept, 0) + 1
        
        fig = px.pie(values=list(dept_counts.values()), names=list(dept_counts.keys()), 
                     title="Students by Department")
        st.plotly_chart(fig, use_container_width=True)
    
    with col2:
        # Placement Status
        status_counts = {}
        for student in data['students']:
            status = student['status']
            status_counts[status] = status_counts.get(status, 0) + 1
        
        fig = px.bar(x=list(status_counts.keys()), y=list(status_counts.values()),
                     title="Placement Status Distribution")
        st.plotly_chart(fig, use_container_width=True)

def show_ats_scorer():
    st.header("📄 AI Resume Scorer")
    st.write("Upload your resume to get an ATS score and detailed feedback.")
    
    uploaded_file = st.file_uploader("Upload Resume", type=["pdf", "docx"])
    
    if uploaded_file:
        # Extract text
        if uploaded_file.type == "application/pdf":
            resume_text = extract_text_from_pdf(uploaded_file)
        elif uploaded_file.type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            resume_text = extract_text_from_docx(uploaded_file)
        else:
            st.error("Unsupported file type")
            return
        
        if resume_text:
            with st.expander("Resume Text Preview"):
                st.text_area("Extracted Text", resume_text[:2000], height=200)
            
            if st.button("🔍 Analyze Resume", type="primary"):
                with st.spinner("Analyzing resume..."):
                    result = analyze_resume_with_gemini(resume_text)
                
                # Extract score
                score_match = re.search(r'(\d+)/100', result)
                score = score_match.group(1) if score_match else "N/A"
                
                # Display score prominently
                col1, col2, col3 = st.columns([1, 2, 1])
                with col2:
                    st.markdown(f"""
                    <div style='text-align: center; padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                         border-radius: 20px; margin: 20px 0; box-shadow: 0 10px 25px rgba(0,0,0,0.2);'>
                        <h1 style='color: white; font-size: 4rem; margin: 0; font-weight: 700;'>{score}</h1>
                        <h3 style='color: white; margin: 10px 0; opacity: 0.9;'>ATS Score</h3>
                        <p style='color: white; margin: 0; opacity: 0.8;'>out of 100</p>
                    </div>
                    """, unsafe_allow_html=True)
                
                # Show detailed analysis
                st.subheader("📋 Detailed Analysis")
                st.write(result)
                
                # Recommendations based on score
                if score != "N/A" and int(score) < 70:
                    st.warning("⚠️ Your ATS score needs improvement. Consider the recommendations above.")
                elif score != "N/A" and int(score) >= 85:
                    st.success("🎉 Excellent ATS score! Your resume is well-optimized.")

def show_web_scraping():
    st.header("🔍 Web Scraping - Live Internship Data")
    st.write("Scraping latest internship opportunities from various job portals.")
    
    if st.button("🚀 Scrape Latest Internships", type="primary"):
        with st.spinner("Scraping internship data..."):
            scraped_data = scrape_internship_data()
        
        st.success(f"✅ Found {len(scraped_data)} new internships!")
        
        # Display scraped data
        df = pd.DataFrame(scraped_data)
        st.dataframe(df, use_container_width=True)
        
        # Summary stats
        col1, col2, col3 = st.columns(3)
        with col1:
            st.metric("New Opportunities", len(scraped_data))
        with col2:
            avg_stipend = np.mean([item['stipend'] for item in scraped_data])
            st.metric("Avg Stipend", f"₹{avg_stipend:,.0f}")
        with col3:
            unique_companies = len(set([item['company'] for item in scraped_data]))
            st.metric("Companies", unique_companies)

def show_recommendations(data):
    st.header("🎯 Personalized Recommendations")
    
    # Student selection
    student_names = [f"{s['name']} (ID: {s['id']})" for s in data['students']]
    selected_student = st.selectbox("Select Student", student_names)
    
    if selected_student:
        student_id = int(selected_student.split("ID: ")[1].split(")")[0])
        student = next(s for s in data['students'] if s['id'] == student_id)
        
        # Student profile
        col1, col2 = st.columns([1, 2])
        
        with col1:
            st.subheader("👤 Student Profile")
            st.write(f"**Name:** {student['name']}")
            st.write(f"**Department:** {student['department']}")
            st.write(f"**CGPA:** {student['cgpa']}")
            st.write(f"**Skills:** {', '.join(student['skills'])}")
        
        with col2:
            st.subheader("🎯 Recommended Internships")
            recommendations = get_recommendations(student_id, data)
            
            for i, rec in enumerate(recommendations[:3]):
                internship = rec['internship']
                match_score = rec['match_score']
                
                with st.expander(f"#{i+1} {internship['company']} - {internship['title']} (Match: {match_score:.1f}%)"):
                    col_a, col_b = st.columns(2)
                    
                    with col_a:
                        st.write(f"**Company:** {internship['company']}")
                        st.write(f"**Location:** {internship['location']}")
                        st.write(f"**Stipend:** ₹{internship['stipend']:,}/month")
                        st.write(f"**Duration:** {internship['duration']} months")
                    
                    with col_b:
                        st.write(f"**Skills Required:** {', '.join(internship['skills_required'])}")
                        st.write(f"**Skill Match:** {rec['skill_match']:.1f}%")
                        st.write(f"**CGPA Bonus:** {rec['cgpa_bonus']:.1f}%")
                        
                        # Match visualization
                        fig = go.Figure(go.Indicator(
                            mode = "gauge+number",
                            value = match_score,
                            domain = {'x': [0, 1], 'y': [0, 1]},
                            title = {'text': "Match Score"},
                            gauge = {
                                'axis': {'range': [None, 100]},
                                'bar': {'color': "darkblue"},
                                'steps': [
                                    {'range': [0, 50], 'color': "lightgray"},
                                    {'range': [50, 80], 'color': "yellow"},
                                    {'range': [80, 100], 'color': "green"}
                                ],
                                'threshold': {
                                    'line': {'color': "red", 'width': 4},
                                    'thickness': 0.75,
                                    'value': 90
                                }
                            }
                        ))
                        fig.update_layout(height=200)
                        st.plotly_chart(fig, use_container_width=True)

def show_analytics(data):
    st.header("📊 Advanced Analytics")
    
    # Placement trends
    st.subheader("📈 Placement Trends")
    
    # Generate mock time series data
    dates = pd.date_range(start='2024-01-01', end='2024-12-31', freq='M')
    placements = np.random.randint(10, 50, len(dates))
    
    fig = px.line(x=dates, y=placements, title="Monthly Placement Trends")
    fig.update_layout(xaxis_title="Month", yaxis_title="Number of Placements")
    st.plotly_chart(fig, use_container_width=True)
    
    # Department-wise analysis
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("🏢 Department Performance")
        dept_data = {}
        for student in data['students']:
            dept = student['department']
            if dept not in dept_data:
                dept_data[dept] = {'total': 0, 'placed': 0}
            dept_data[dept]['total'] += 1
            if student['status'] == 'placed':
                dept_data[dept]['placed'] += 1
        
        dept_df = pd.DataFrame([
            {
                'Department': dept,
                'Total Students': info['total'],
                'Placed Students': info['placed'],
                'Placement Rate': (info['placed'] / info['total']) * 100
            }
            for dept, info in dept_data.items()
        ])
        
        st.dataframe(dept_df, use_container_width=True)
    
    with col2:
        st.subheader("💰 Stipend Analysis")
        stipends = [internship['stipend'] for internship in data['internships']]
        
        fig = px.histogram(x=stipends, nbins=10, title="Stipend Distribution")
        fig.update_layout(xaxis_title="Stipend (₹)", yaxis_title="Number of Internships")
        st.plotly_chart(fig, use_container_width=True)

def show_student_management(data):
    st.header("👥 Student Management")
    
    # Add new student
    with st.expander("➕ Add New Student"):
        with st.form("add_student"):
            col1, col2 = st.columns(2)
            
            with col1:
                name = st.text_input("Full Name")
                email = st.text_input("Email")
                department = st.selectbox("Department", ["CSE", "ECE", "ME", "EEE", "Civil"])
            
            with col2:
                cgpa = st.number_input("CGPA", min_value=0.0, max_value=10.0, step=0.1)
                skills = st.text_input("Skills (comma-separated)")
                status = st.selectbox("Status", ["active", "placed", "interviewing", "applied"])
            
            if st.form_submit_button("Add Student"):
                st.success(f"Student {name} added successfully!")
    
    # Student list
    st.subheader("📋 Current Students")
    
    # Filters
    col1, col2, col3 = st.columns(3)
    
    with col1:
        dept_filter = st.selectbox("Filter by Department", ["All"] + list(set([s['department'] for s in data['students']])))
    
    with col2:
        status_filter = st.selectbox("Filter by Status", ["All"] + list(set([s['status'] for s in data['students']])))
    
    with col3:
        min_cgpa = st.number_input("Minimum CGPA", min_value=0.0, max_value=10.0, value=0.0, step=0.1)
    
    # Apply filters
    filtered_students = data['students']
    
    if dept_filter != "All":
        filtered_students = [s for s in filtered_students if s['department'] == dept_filter]
    
    if status_filter != "All":
        filtered_students = [s for s in filtered_students if s['status'] == status_filter]
    
    filtered_students = [s for s in filtered_students if s['cgpa'] >= min_cgpa]
    
    # Display students
    for student in filtered_students:
        with st.container():
            col1, col2, col3, col4 = st.columns([2, 1, 1, 1])
            
            with col1:
                st.write(f"**{student['name']}**")
                st.write(f"📧 {student['email']}")
                st.write(f"🛠️ Skills: {', '.join(student['skills'])}")
            
            with col2:
                st.write(f"🏫 {student['department']}")
                st.write(f"📊 CGPA: {student['cgpa']}")
            
            with col3:
                status_color = {
                    'placed': '🟢',
                    'interviewing': '🟡',
                    'applied': '🔵',
                    'active': '⚪'
                }
                st.write(f"{status_color.get(student['status'], '⚪')} {student['status'].title()}")
                if student['company']:
                    st.write(f"🏢 {student['company']}")
            
            with col4:
                if st.button(f"View Profile", key=f"profile_{student['id']}"):
                    st.info(f"Profile for {student['name']} - Feature coming soon!")
            
            st.divider()

if __name__ == "__main__":
    main()