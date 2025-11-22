# CrossCode - Web Game Hosting Setup

An Action-RPG game with puzzles and a futuristic Sci-Fi scenario, ready for web deployment.

## 📋 Project Structure

```
crosscode-game/
├── index.html              # Main game page (entry point)
├── package.json            # Project configuration
├── .gitignore              # Git ignore rules
├── README.md               # This file
├── HOSTING_GUIDE.html      # Visual hosting guide
└── assets/                 # Game engine and libraries
    ├── game.compiled.js    # Main game engine
    ├── game-base.js
    ├── browser.js
    ├── options.js
    ├── stacktrace.js
    ├── style.css
    ├── game-base.css
    ├── cross-code.css
    ├── bootstrap.min.js
    ├── bootstrap.min.css
    ├── jquery-1.11.1.min.js
    ├── jquery-ui-1.10.2.custom.min.js
    ├── aes.js
    └── seedrandom.js
```

## ⚠️ Important: Missing Media Files

**The game will not run without the `media/` folder!**

The game engine (JavaScript, CSS, HTML) is complete, but you need to add game assets:
- Game sprites and graphics
- Level data and maps
- UI graphics
- Sound effects
- Background music

### How to Add Media Files

1. Get the complete CrossCode game files from:
   - Steam: https://store.steampowered.com/app/368340/CrossCode/
   - GOG: https://www.gog.com/game/crosscode
   - Official: https://www.cross-code.com/

2. Extract the game and locate the `media/` folder

3. Copy it to your project:
   ```
   assets/media/
   ├── entity/
   ├── level/
   ├── gui/
   ├── sound/
   └── music/
   ```

## 🚀 Quick Start (Local Testing)

### Option 1: Python (Recommended)
```bash
python -m http.server 8000
# Visit: http://localhost:8000
```

### Option 2: Node.js
```bash
npx http-server
# Visit: http://localhost:8000
```

### Option 3: Live Server (VS Code)
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

## 🌐 Hosting Options

### 1. GitHub Pages (FREE) ⭐ Best for Public Projects
```bash
# 1. Create repository on GitHub
git init
git add .
git commit -m "Add CrossCode game"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/crosscode-game.git
git push -u origin main

# 2. Enable Pages in repository settings
# Your game will be live at: https://yourusername.github.io/crosscode-game/
```

### 2. Netlify (FREE) - Easiest
- Go to https://netlify.com
- Drag & drop your project folder
- Instant deployment!
- Get custom domain for $12/year

### 3. Vercel (FREE) - Best Performance
- Go to https://vercel.com
- Import your repository
- Automatic deployments with global CDN

### 4. Traditional Hosting ($5-15/month)
Upload via FTP to any web hosting provider:
```
/public_html/
├── index.html
├── assets/
└── media/
```

## 📝 Configuration

### Changing Game Settings

Edit the variables in `index.html` (around line 50):

```javascript
var IG_GAME_SCALE = 2;           // Display scale (1, 2, fit, stretch)
var IG_WIDTH = 568;              // Game width in pixels
var IG_HEIGHT = 320;             // Game height in pixels
var IG_HIDE_DEBUG = false;        // Show debug options
var IG_WEB_AUDIO_BGM = false;    // Enable web audio API
var IG_GAME_FPS = 60;            // Target FPS
```

### Asset Path Configuration

The game looks for media files at:
```javascript
var IG_ROOT = "./assets/";
```

This points to the `assets/` folder where `media/` should be located.

## 🔍 Troubleshooting

### Game Shows "Failed to load resource: media/entity/shadow.png"
**Solution:** Add the complete CrossCode media files to `assets/media/`

### Blank Page / Nothing Loads
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab to see which files failed to load
4. Ensure all paths in `index.html` point to `assets/`

### Game Runs but No Graphics
1. Verify `assets/` folder exists
2. Check that CSS files are loading (DevTools → Network tab)
3. Clear browser cache (Ctrl+Shift+Delete)

### Slow Performance
1. Enable graphics optimization in game settings
2. Change `IG_GAME_SCALE` to "fit" or "1" in index.html
3. Use Chrome or Edge for best performance

## 📦 Deployment Checklist

- [x] `index.html` created and optimized
- [x] `assets/` folder organized with all libraries
- [x] `package.json` configured
- [x] `.gitignore` created
- [ ] **Add `media/` folder with game assets** ⚠️ REQUIRED
- [ ] Test game locally with media files
- [ ] Choose hosting platform
- [ ] Deploy to web
- [ ] Share game link

## 🎮 Testing the Game

1. **Locally:** Run `python -m http.server 8000`
2. **Open:** `http://localhost:8000`
3. **Test:** Click "Options" to see game settings
4. **Play:** Start a new game

## 📞 Support

- **Game Issues:** Contact feedback@radicalfishgames.com
- **Hosting Issues:** Check your platform's documentation
- **Setup Help:** Refer to HOSTING_GUIDE.html

## 📄 License

CrossCode © Radical Fish Games. This hosting setup is provided as-is for personal use.

## ✨ Next Steps

1. Add the `media/` folder with CrossCode assets
2. Test locally at `http://localhost:8000`
3. Choose a hosting platform
4. Deploy and share your game!

---

**Your game is ready to go! Just add the media files and deploy.** 🚀
