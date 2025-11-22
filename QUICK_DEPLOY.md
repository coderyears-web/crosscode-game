# 🚀 Quick GitHub Deployment Commands

## Windows PowerShell (Copy & Paste)

```powershell
# 1. Navigate to your game folder
cd "C:\Users\User\Game02"

# 2. Initialize git
git init

# 3. Add all files
git add .

# 4. Create commit
git commit -m "Initial commit: CrossCode game"

# 5. Create main branch
git branch -M main

# 6. Add remote (REPLACE YOUR_USERNAME AND YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 7. Push to GitHub
git push -u origin main
```

## Windows Command Prompt

```batch
cd C:\Users\User\Game02
git init
git add .
git commit -m "Initial commit: CrossCode game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Mac / Linux

```bash
cd ~/path/to/crosscode-game
git init
git add .
git commit -m "Initial commit: CrossCode game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## What You Need to Replace

### YOUR_USERNAME
Your GitHub username (the one you see in your profile URL)
- Example: `https://github.com/john-doe`
- Your USERNAME: `john-doe`

### YOUR_REPO_NAME
The repository name you created on GitHub
- Example: `crosscode-game` or `my-awesome-game`

---

## Example (Real Names)

If your GitHub username is `jane-smith` and repo is `crosscode-game`:

```powershell
git remote add origin https://github.com/jane-smith/crosscode-game.git
git push -u origin main
```

Your game will be at: `https://jane-smith.github.io/crosscode-game/`

---

## After First Setup - Updating Your Game

Anytime you make changes:

```powershell
git add .
git commit -m "Update: describe what changed"
git push
```

That's it! GitHub automatically redeploys.

---

## Troubleshooting

### If `git remote add` fails:
```powershell
# Check what remote is set
git remote -v

# Remove old remote
git remote remove origin

# Add correct remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### If authentication fails:
```powershell
# Try using https with token (get from GitHub Settings > Developer settings)
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## Final Step - Enable GitHub Pages

1. Go to: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME/settings/pages`
2. Select "Deploy from a branch"
3. Choose "main" branch
4. Click Save

Done! Your game is live in 1-5 minutes.

---

**Your game URL will be:** `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`
