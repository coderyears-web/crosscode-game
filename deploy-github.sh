#!/bin/bash
# Deploy CrossCode to GitHub Pages

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: CrossCode game with hosting setup"

# Create main branch
git branch -M main

# Add remote repository
# IMPORTANT: Replace YOUR_USERNAME with your GitHub username
# Replace YOUR_REPO with your repository name (e.g., crosscode-game)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main

echo "✅ Repository pushed to GitHub!"
echo "📝 Next steps:"
echo "1. Go to https://github.com/YOUR_USERNAME/YOUR_REPO/settings/pages"
echo "2. Select 'Deploy from a branch'"
echo "3. Choose 'main' branch"
echo "4. Your game will be live at: https://YOUR_USERNAME.github.io/YOUR_REPO/"
