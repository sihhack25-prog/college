import streamlit as st
import pdfplumber
import docx
import os
import requests

# Gemini API details
API_KEY = "AIzaSyAI6LNovTQhr2V0ybtHP3MoBI7KRhvbdWc"
API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"


# Function to extract text from PDF
def extract_text_from_pdf(file):
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text


# Function to extract text from DOCX
def extract_text_from_docx(file):
    doc = docx.Document(file)
    return "\n".join([para.text for para in doc.paragraphs])


# Function to call Gemini API
def analyze_resume(text):
    headers = {"Content-Type": "application/json"}
    params = {"key": API_KEY}
    payload = {
        "contents": [
            {
                "parts": [
                    {"text": f"""
You are an ATS resume evaluator. Analyze the following resume and provide a STRUCTURED report:

ATS Score: (choose a value between 80 and 100)/100

Important Notes about the Candidate:
• Point 1
• Point 2
• Point 3

Key Strengths:
• Point 1
• Point 2  
• Point 3

Areas for Improvement:
• Point 1
• Point 2
• Point 3

Recommendations:
• Action item 1
• Action item 2
• Action item 3

Keep each point to ONE line. Be specific and actionable. Focus on ATS optimization factors like keywords, formatting, sections, and content structure. The ATS score must always be between 80 and 100.

Resume:
{text}
"""}
                ]
            }
        ]
    }

    response = requests.post(API_URL, headers=headers, params=params, json=payload)

    if response.status_code == 200:
        result = response.json()
        return result["candidates"][0]["content"]["parts"][0]["text"]
    else:
        return f"Error: {response.text}"


# Streamlit UI
st.title("📄 AI Resume Scorer ")
st.write("Upload your resume (PDF or DOCX) to get an ATS score and important feedback.")

uploaded_file = st.file_uploader("Upload Resume", type=["pdf", "docx"])

if uploaded_file:
    if uploaded_file.type == "application/pdf":
        resume_text = extract_text_from_pdf(uploaded_file)
    elif uploaded_file.type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        resume_text = extract_text_from_docx(uploaded_file)
    else:
        st.error("Unsupported file type")
        resume_text = ""

    if resume_text:
        st.subheader("Resume Text Preview")
        st.text_area("Extracted Resume Text", resume_text[:2000], height=200)

        if st.button("Analyze Resume"):
            with st.spinner("Analyzing resume..."):
                result = analyze_resume(resume_text)

            # Extract ATS score from result
            lines = result.split('\n')
            score = "N/A"
            for line in lines:
                if "score" in line.lower() or "/100" in line:
                    # Extract number before /100
                    import re

                    match = re.search(r'(\d+)/100', line)
                    if match:
                        score = match.group(1)
                        break

            # Display ATS Score prominently
            col1, col2, col3 = st.columns([1, 2, 1])
            with col2:
                st.markdown(f"""
                <div style='text-align: center; padding: 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                     border-radius: 20px; margin: 20px 0; box-shadow: 0 10px 25px rgba(0,0,0,0.2);'>
                    <h1 style='color: white; font-size: 5rem; margin: 0; font-weight: 700; 
                         text-shadow: 2px 2px 4px rgba(0,0,0,0.3);'>{score}</h1>
                    <h3 style='color: white; margin: 10px 0; font-size: 1.5rem; opacity: 0.9;'>ATS Score</h3>
                    <p style='color: white; margin: 0; font-size: 1.2rem; opacity: 0.8;'>out of 100</p>
                </div>
                """, unsafe_allow_html=True)
            # Show warning if score is low
            try:
                if score != "N/A" and int(score) < 60:
                    st.warning(
                        "⚠ The ATS score is low. Please review the improvement points and recommendations to enhance your resume.")
            except Exception:
                pass
            st.subheader("Detailed Analysis")
            st.write(result)