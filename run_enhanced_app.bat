@echo off
echo ========================================
echo  Campus Internship Management System
echo  Enhanced Version with AI Features
echo ========================================
echo.

echo Installing required packages...
pip install -r requirements.txt

echo.
echo Starting the enhanced application...
echo.
echo The application will open in your default browser.
echo Use Ctrl+C to stop the application.
echo.

streamlit run enhanced_app.py

pause