# 🚀 Opxm - Quick Start Guide

## ✅ What I Built

I created **Opxm**, a Shazam-like song recognition app with a dark Gothic theme. Here's how to get it running.

## 📝 Setup Steps

To run this project, you'll need:

### 1. ⚡ API Keys Required

I integrated 3 different APIs. You'll need your own keys:

#### 🎵 ACRCloud (Most Important)
- [ ] Visit: https://console.acrcloud.com/
- [ ] Sign up (free)
- [ ] Create project → Choose "Audio & Video Recognition"
- [ ] Copy: Host, Access Key, Access Secret

#### 🎧 Spotify
- [ ] Visit: https://developer.spotify.com/dashboard
- [ ] Log in with Spotify
- [ ] Create app (name: Opxm)
- [ ] Copy: Client ID, Client Secret

#### 🎬 YouTube
- [ ] Visit: https://console.cloud.google.com/
- [ ] Create project (name: Opxm)
- [ ] Enable "YouTube Data API v3"
- [ ] Create API Key
- [ ] Copy: API Key

### 2. 🔧 Environment Setup

1. Open your terminal in the project folder

2. Copy the example environment file:
   ```bash
   Copy-Item .env.example .env
   ```

3. Open `.env` in a text editor and paste your API keys

4. Save the file

### 3. 🎯 Run the App

In your terminal, run:
```bash
npm run dev
```

The app will open at: **http://localhost:5173**

### 4. 🎤 Test It!

1. Click "Allow" when browser asks for microphone access
2. Play a song on Spotify/YouTube/anywhere
3. Click the red "Start Listening" button
4. Wait 10 seconds (or upload an audio file)
5. View results with Spotify and YouTube links! ✨

## 📚 Documentation

I've documented everything in:

| File | Purpose |
|------|---------|
| **SETUP_GUIDE.md** | Detailed setup instructions with screenshots |
| **README.md** | Complete project documentation |
| **PROJECT_SUMMARY.md** | What you learned and built |
| **.env.example** | Template for API keys |

## 💡 Code Structure

I've added comments throughout explaining:
- How each component works
- Why I chose each technology
- What each function does

## ⚡ Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install a new package
npm install package-name
```

## 🆘 Common Issues

### Port already in use?
```bash
# The dev server uses port 5173
# If it's taken, Vite will automatically use 5174
```

### Microphone not working?
- Check browser permissions (click lock icon in address bar)
- Use Chrome or Firefox (best support)
- Must use HTTPS in production

### API errors?
- Double-check `.env` variable names (must match exactly)
- Restart dev server after changing `.env`
- Verify API keys are active

## 🎯 Next Steps

Once running:

1. **Read PROJECT_SUMMARY.md** - See what I built
2. **Modify colors** - Check `tailwind.config.js`
3. **Add features** - Ideas in PROJECT_SUMMARY.md
4. **Deploy** - I used Vercel for hosting

## 💡 Tips

1. **Open DevTools (F12)** to see what's happening
2. **Try popular songs** - They're more likely in the database
3. **Recording is 10 seconds** - Can be changed in `App.jsx`
4. **Dark red theme** - Opium/Carti aesthetic I designed

## 🎉 Ready to Go!

Just:
1. Get your API keys
2. Add to `.env`
3. Run `npm run dev`

**Check out my Opium-themed background effects! 🧛‍♂️**

---

**More details in SETUP_GUIDE.md**
