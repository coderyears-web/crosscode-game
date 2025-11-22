# GitHub Deployment - Copy & Paste Ready

## ⚡ Ultra-Quick Setup

### For Windows PowerShell - Just Copy & Paste:

```powershell
# Step 1: Navigate to game folder
cd "C:\Users\User\Game02"

# Step 2: Initialize git
git init

# Step 3: Add all files
git add .

# Step 4: Create first commit
git commit -m "Initial commit: CrossCode game"

# Step 5: Set main branch
git branch -M main

# Step 6: Connect to GitHub (EDIT THIS LINE - replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git

# Step 7: Push everything
git push -u origin main
```

---

## ✏️ What to Edit

In the line:
```
git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git
```

Replace `YOUR_USERNAME` with your GitHub username.

**Examples:**
- If your GitHub is @john-doe → `https://github.com/john-doe/crosscode-game.git`
- If your GitHub is @jane-smith → `https://github.com/jane-smith/crosscode-game.git`

---

## 🎯 Then Enable Pages

1. Go to: `https://github.com/YOUR_USERNAME/crosscode-game/settings/pages`
2. Select "Deploy from a branch"
3. Choose "main"
4. Save

**Done!** Your game lives at: `https://YOUR_USERNAME.github.io/crosscode-game/`

---

## ⚠️ Before You Deploy

Make sure you have:
- ✅ Git installed: `git --version`
- ✅ GitHub account created
- ✅ Empty repository on GitHub (named `crosscode-game`)

---

## 🔄 After Deployment - Updating

To update your game later:

```powershell
cd "C:\Users\User\Game02"
git add .
git commit -m "Update: describe your changes"
git push
```

That's it! GitHub auto-deploys in 1-5 minutes.

---

## 🆘 If Something Goes Wrong

### Error: "repository not found"
- Check YOUR_USERNAME spelling
- Make sure repo exists on GitHub

### Error: "authentication failed"
- Go to: github.com/settings/tokens
- Create new token
- Use: `https://YOUR_TOKEN@github.com/YOUR_USERNAME/crosscode-game.git`

### Files don't show up
- Wait 5 minutes
- Hard refresh browser: Ctrl+Shift+R
- Check repository on GitHub

---

**Just paste the commands, edit the username, and you're done! 🚀**
