@echo off
REM Deploy CrossCode to GitHub Pages (Windows PowerShell version)

echo.
echo ========================================
echo   CrossCode - GitHub Pages Setup
echo ========================================
echo.

REM Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Git is not installed or not in PATH
    echo Download from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo ✅ Git found!
echo.

REM Initialize repository
echo 📦 Initializing git repository...
git init

REM Configure git (optional)
REM git config user.name "Your Name"
REM git config user.email "your.email@example.com"

REM Add all files
echo 📝 Adding files...
git add .

REM Create commit
echo 💾 Creating initial commit...
git commit -m "Initial commit: CrossCode game with hosting setup"

REM Create main branch
echo 🔀 Setting up main branch...
git branch -M main

echo.
echo ========================================
echo   Next Steps:
echo ========================================
echo.
echo 1. Go to https://github.com/new
echo 2. Create a new repository named: crosscode-game
echo 3. Copy the repository URL (HTTPS)
echo 4. Run this command:
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git
echo    git push -u origin main
echo.
echo 5. Go to repository Settings > Pages
echo 6. Select 'Deploy from a branch'
echo 7. Choose 'main' branch and save
echo.
echo Your game will be live at:
echo https://YOUR_USERNAME.github.io/crosscode-game/
echo.
echo ========================================
echo.
pause
