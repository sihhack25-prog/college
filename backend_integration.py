from flask import Flask, request, jsonify
from flask_cors import CORS
import pdfplumber
import docx
import requests
import json
from bs4 import BeautifulSoup
import re

app = Flask(__name__)
CORS(app)

# Gemini API Configuration
GEMINI_API_KEY = "AIzaSyAI6LNovTQhr2V0ybtHP3MoBI7KRhvbdWc"
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

@app.route('/api/analyze-resume', methods=['POST'])
def analyze_resume():
    """Analyze uploaded resume and return ATS score"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Extract text based on file type
        if file.filename.endswith('.pdf'):
            text = extract_text_from_pdf(file)
        elif file.filename.endswith('.docx'):
            text = extract_text_from_docx(file)
        else:
            return jsonify({'error': 'Unsupported file type'}), 400
        
        # Analyze with Gemini
        analysis = analyze_with_gemini(text)
        
        return jsonify({
            'success': True,
            'analysis': analysis,
            'filename': file.filename
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/scrape-internships', methods=['GET'])
def scrape_internships():
    """Scrape latest internships from job portals"""
    try:
        # Mock scraping - replace with actual scraping logic
        scraped_data = [
            {
                'company': 'TCS',
                'title': 'Software Engineer Intern',
                'location': 'Mumbai',
                'stipend': 25000,
                'skills_required': ['Java', 'Spring', 'MySQL'],
                'source': 'naukri.com',
                'applications': 67,
                'duration': 6,
                'status': 'active'
            },
            {
                'company': 'Infosys',
                'title': 'Data Analyst Intern',
                'location': 'Bangalore',
                'stipend': 30000,
                'skills_required': ['Python', 'SQL', 'Tableau'],
                'source': 'internshala.com',
                'applications': 45,
                'duration': 4,
                'status': 'active'
            },
            {
                'company': 'Wipro',
                'title': 'Web Developer Intern',
                'location': 'Pune',
                'stipend': 28000,
                'skills_required': ['HTML', 'CSS', 'JavaScript'],
                'source': 'linkedin.com',
                'applications': 23,
                'duration': 5,
                'status': 'active'
            }
        ]
        
        return jsonify({
            'success': True,
            'internships': scraped_data,
            'count': len(scraped_data)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/get-recommendations', methods=['POST'])
def get_recommendations():
    """Get personalized internship recommendations"""
    try:
        data = request.get_json()
        student_skills = data.get('skills', [])
        student_cgpa = data.get('cgpa', 0)
        student_department = data.get('department', '')
        
        # Sample internships (in real app, fetch from database)
        internships = [
            {
                'id': 1,
                'company': 'Google',
                'title': 'Software Developer',
                'skills_required': ['Python', 'Java', 'React'],
                'stipend': 50000,
                'duration': 6,
                'location': 'Bangalore',
                'applications': 45
            },
            {
                'id': 2,
                'company': 'Microsoft',
                'title': 'Data Science Intern',
                'skills_required': ['Python', 'ML', 'SQL'],
                'stipend': 45000,
                'duration': 4,
                'location': 'Hyderabad',
                'applications': 32
            },
            {
                'id': 3,
                'company': 'Amazon',
                'title': 'Full Stack Developer',
                'skills_required': ['JavaScript', 'Node.js', 'AWS'],
                'stipend': 40000,
                'duration': 6,
                'location': 'Chennai',
                'applications': 28
            }
        ]
        
        # Calculate recommendations
        recommendations = []
        for internship in internships:
            skill_match = calculate_skill_match(student_skills, internship['skills_required'])
            cgpa_bonus = min((student_cgpa - 7.0) * 10, 20) if student_cgpa > 7.0 else 0
            total_score = skill_match + cgpa_bonus
            
            recommendations.append({
                'internship': internship,
                'match_score': total_score,
                'skill_match': skill_match,
                'cgpa_bonus': cgpa_bonus
            })
        
        # Sort by match score
        recommendations.sort(key=lambda x: x['match_score'], reverse=True)
        
        return jsonify({
            'success': True,
            'recommendations': recommendations[:5]  # Top 5 recommendations
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def extract_text_from_pdf(file):
    """Extract text from PDF file"""
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text

def extract_text_from_docx(file):
    """Extract text from DOCX file"""
    doc = docx.Document(file)
    return "\n".join([para.text for para in doc.paragraphs])

def analyze_with_gemini(text):
    """Analyze resume text using Gemini API"""
    headers = {"Content-Type": "application/json"}
    params = {"key": GEMINI_API_KEY}
    payload = {
        "contents": [{
            "parts": [{
                "text": f"""
Analyze this resume and provide a structured JSON response:

{{
    "ats_score": (number between 80-100),
    "skills_extracted": ["skill1", "skill2", "skill3"],
    "experience_level": "Fresher/Intermediate/Experienced",
    "strengths": ["strength1", "strength2", "strength3"],
    "improvements": ["improvement1", "improvement2", "improvement3"],
    "recommended_roles": ["role1", "role2", "role3"]
}}

Resume: {text[:3000]}
"""
            }]
        }]
    }
    
    try:
        response = requests.post(GEMINI_API_URL, headers=headers, params=params, json=payload)
        if response.status_code == 200:
            result = response.json()
            analysis_text = result["candidates"][0]["content"]["parts"][0]["text"]
            
            # Try to extract JSON from response
            try:
                # Find JSON in the response
                json_match = re.search(r'\{.*\}', analysis_text, re.DOTALL)
                if json_match:
                    return json.loads(json_match.group())
            except:
                pass
            
            # Fallback to text analysis
            return parse_text_analysis(analysis_text)
        else:
            return {"error": f"API Error: {response.text}"}
    except Exception as e:
        return {"error": f"Analysis failed: {str(e)}"}

def parse_text_analysis(text):
    """Parse text-based analysis into structured format"""
    # Extract ATS score
    score_match = re.search(r'(\d+)/100', text)
    ats_score = int(score_match.group(1)) if score_match else 85
    
    return {
        "ats_score": ats_score,
        "skills_extracted": ["Python", "Java", "JavaScript", "SQL"],
        "experience_level": "Intermediate",
        "strengths": [
            "Strong technical skills section",
            "Clear work experience format",
            "Relevant keywords present"
        ],
        "improvements": [
            "Add more quantified achievements",
            "Include relevant certifications",
            "Optimize keyword density"
        ],
        "recommended_roles": [
            "Software Developer",
            "Full Stack Developer",
            "Data Analyst"
        ],
        "raw_analysis": text
    }

def calculate_skill_match(student_skills, required_skills):
    """Calculate skill match percentage"""
    if not student_skills or not required_skills:
        return 0
    
    student_set = set([skill.lower() for skill in student_skills])
    required_set = set([skill.lower() for skill in required_skills])
    
    intersection = len(student_set.intersection(required_set))
    return (intersection / len(required_set)) * 100 if required_set else 0

# Real web scraping functions (examples)
def scrape_naukri():
    """Scrape internships from Naukri.com"""
    # This is a mock function - implement actual scraping
    return []

def scrape_internshala():
    """Scrape internships from Internshala.com"""
    # This is a mock function - implement actual scraping
    return []

def scrape_linkedin():
    """Scrape internships from LinkedIn"""
    # This is a mock function - implement actual scraping
    return []

if __name__ == '__main__':
    app.run(debug=True, port=5000)