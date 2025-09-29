import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ATSScorer = ({ showNotification }) => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileUpload = (event) => {
    const uploadedFile = event.target.files[0];
    if (uploadedFile) {
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(uploadedFile.type)) {
        showNotification('Please upload a PDF or DOCX file', 'error');
        return;
      }
      setFile(uploadedFile);
      setResults(null);
    }
  };

  const analyzeResume = async () => {
    if (!file) return;
    
    setAnalyzing(true);
    showNotification('Analyzing resume...', 'info');
    
    // Simulate API call
    setTimeout(() => {
      const mockScore = Math.floor(Math.random() * 20) + 80;
      const mockResults = {
        score: mockScore,
        filename: file.name,
        skills: ['Python', 'JavaScript', 'React', 'Node.js'],
        strengths: [
          'Strong technical skills section',
          'Clear work experience format',
          'Relevant keywords present'
        ],
        improvements: [
          'Add more quantified achievements',
          'Include relevant certifications',
          'Optimize keyword density'
        ],
        recommendations: [
          'Add action verbs to descriptions',
          'Include project outcomes with metrics',
          'Tailor skills to job requirements'
        ]
      };
      
      setResults(mockResults);
      setAnalyzing(false);
      showNotification(`Analysis complete! Score: ${mockScore}/100`, 'success');
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="welcome-header">
        <h2>📄 ATS Resume Scorer</h2>
        <p>Get AI-powered feedback on your resume's ATS compatibility</p>
      </div>

      <div className="card premium-card">
        {!file ? (
          <div 
            className="upload-area"
            style={{
              border: '3px dashed #667eea',
              borderRadius: '15px',
              padding: '60px 30px',
              textAlign: 'center',
              cursor: 'pointer',
              background: '#f8f9ff',
              transition: 'all 0.3s'
            }}
            onClick={() => document.getElementById('resume-upload').click()}
          >
            <i className="fas fa-cloud-upload-alt" style={{ fontSize: '48px', color: '#667eea', marginBottom: '20px' }}></i>
            <h3 style={{ marginBottom: '10px' }}>Upload Your Resume</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Supports PDF and DOCX files</p>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '10px' }}>
              <i className="fas fa-file-alt" style={{ fontSize: '24px', color: '#667eea' }}></i>
              <div style={{ flex: 1 }}>
                <h4>{file.name}</h4>
                <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button 
                onClick={() => setFile(null)}
                style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <motion.button
              className="btn btn-primary"
              onClick={analyzeResume}
              disabled={analyzing}
              whileHover={{ scale: analyzing ? 1 : 1.02 }}
              whileTap={{ scale: analyzing ? 1 : 0.98 }}
              style={{ width: '100%', marginBottom: '20px' }}
            >
              {analyzing ? (
                <>
                  <i className="fas fa-spinner fa-spin" style={{ marginRight: '10px' }}></i>
                  Analyzing...
                </>
              ) : (
                <>
                  <i className="fas fa-search" style={{ marginRight: '10px' }}></i>
                  Analyze Resume
                </>
              )}
            </motion.button>
          </div>
        )}

        {results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: '30px' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '30px', alignItems: 'start' }}>
              <div 
                className="score-display"
                style={{
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '40px 20px',
                  borderRadius: '20px',
                  boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)'
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  style={{ fontSize: '4rem', fontWeight: '700', marginBottom: '15px' }}
                >
                  {results.score}
                  <small style={{ fontSize: '1.5rem', opacity: 0.8 }}>/100</small>
                </motion.div>
                <h3>ATS Score</h3>
              </div>

              <div className="analysis-details" style={{ background: '#f8f9fa', padding: '25px', borderRadius: '15px' }}>
                <h4 style={{ color: '#333', marginBottom: '15px' }}>
                  <i className="fas fa-file-alt" style={{ marginRight: '10px', color: '#667eea' }}></i>
                  {results.filename}
                </h4>

                <div style={{ marginBottom: '20px' }}>
                  <h5 style={{ color: '#28a745', marginBottom: '10px' }}>✅ Key Strengths:</h5>
                  <ul style={{ marginLeft: '20px', color: '#666' }}>
                    {results.strengths.map((strength, index) => (
                      <li key={index} style={{ marginBottom: '5px' }}>{strength}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h5 style={{ color: '#ffc107', marginBottom: '10px' }}>⚠️ Areas for Improvement:</h5>
                  <ul style={{ marginLeft: '20px', color: '#666' }}>
                    {results.improvements.map((improvement, index) => (
                      <li key={index} style={{ marginBottom: '5px' }}>{improvement}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h5 style={{ color: '#667eea', marginBottom: '10px' }}>🎯 Recommendations:</h5>
                  <ul style={{ marginLeft: '20px', color: '#666' }}>
                    {results.recommendations.map((rec, index) => (
                      <li key={index} style={{ marginBottom: '5px' }}>{rec}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 style={{ color: '#6f42c1', marginBottom: '10px' }}>🛠️ Skills Detected:</h5>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {results.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ATSScorer;