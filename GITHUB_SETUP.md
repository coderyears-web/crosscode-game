# 🚀 GitHub Pages Deployment Guide

## Step 1: Create GitHub Account (if you don't have one)
1. Go to https://github.com/signup
2. Create account and verify email

## Step 2: Install Git
- **Windows:** https://git-scm.com/download/win
- **Mac:** `brew install git`
- **Linux:** `sudo apt-get install git`

Verify installation:
```bash
git --version
```

## Step 3: Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 4: Create GitHub Repository
1. Go to https://github.com/new
2. Fill in details:
   - **Repository name:** `crosscode-game`
   - **Description:** "CrossCode - RPG Adventure Game"
   - **Visibility:** Public (required for free Pages)
   - **Initialize:** Leave unchecked (we have files already)
3. Click "Create repository"

## Step 5: Deploy Using Git (Windows)

### Option A: Using PowerShell (Recommended)
```powershell
# Navigate to your game directory
cd "C:\Users\User\Game02"

# Initialize repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: CrossCode game"

# Set up main branch
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git

# Push to GitHub
git push -u origin main
```

### Option B: Using Command Prompt
```batch
cd C:\Users\User\Game02
git init
git add .
git commit -m "Initial commit: CrossCode game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git
git push -u origin main
```

### Option C: Using GUI
- Download GitHub Desktop: https://desktop.github.com
- Open your folder
- Click "Publish repository"
- Choose public repo
- Publish

## Step 6: Enable GitHub Pages
1. Go to your repository: `https://github.com/YOUR_USERNAME/crosscode-game`
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under "Build and deployment":
   - **Source:** Select "Deploy from a branch"
   - **Branch:** Select "main" and "/root"
   - Click **Save**

## Step 7: Wait for Deployment
- GitHub will automatically build and deploy
- Takes 1-5 minutes
- You'll see a check mark when complete

## Step 8: Access Your Game
Your game is now live at:
```
https://YOUR_USERNAME.github.io/crosscode-game/
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## ✅ Verification Checklist

- [ ] GitHub account created
- [ ] Git installed and configured
- [ ] Repository created on GitHub
- [ ] Files pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] Deployment complete (green checkmark)
- [ ] Game loads at https://YOUR_USERNAME.github.io/crosscode-game/

---

## 🔧 Troubleshooting

### Authentication Failed / Permission Denied
**Solution 1: Use Personal Access Token**
```bash
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/crosscode-game.git
git push -u origin main
```

**Solution 2: Use SSH**
1. Generate SSH key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
2. Add to GitHub: Settings > SSH and GPG keys
3. Update remote: `git remote set-url origin git@github.com:YOUR_USERNAME/crosscode-game.git`

### Repository Not Found
- Check spelling of repository name
- Verify repository is public
- Confirm you're logged in to correct GitHub account

### Pages Not Deploying
1. Go to Settings > Pages
2. Check that source is set to "main" branch
3. Wait 5 minutes for deployment
4. Check Actions tab for build logs

### Game Loads but Media Files Missing
- Add CrossCode `media/` folder to `assets/media/`
- Commit and push changes:
  ```bash
  git add .
  git commit -m "Add game media files"
  git push
  ```

---

## 📝 Future Updates

After initial setup, to update your game:

```bash
# Make changes to files
# Then:
git add .
git commit -m "Update: describe your changes"
git push
```

GitHub will automatically redeploy within 1-5 minutes.

---

## 🎮 Share Your Game

Share this link with friends:
```
https://YOUR_USERNAME.github.io/crosscode-game/
```

You can also create a custom domain (paid) or use a URL shortener.

---

## 💡 Pro Tips

1. **Custom Domain** - Set up in Settings > Pages for $12/year
2. **Branch Protection** - Add in Settings > Branches to prevent accidental pushes
3. **GitHub Actions** - Automatically deploy on every push (already configured in `.github/workflows/deploy.yml`)
4. **Auto-Updates** - Anytime you push, the game updates automatically

---

**Your game is ready to go! Follow these steps and it'll be live in minutes.** 🚀
