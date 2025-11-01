# 🚀 Opxm Setup Guide

I built Opxm as a song recognition app with a Gothic/Carti aesthetic. Here's how to set it up.

## ✅ What's Included

This project has:
- ✅ React + Vite + Tailwind CSS
- ✅ Custom components (Logo, AudioVisualizer, FileUpload)
- ✅ Aceternity UI components (BackgroundBeams, HoverBorderGradient, Cards)
- ✅ 3 API integrations (ACRCloud, Spotify, YouTube)
- ✅ Dark Gothic theme with interactive background
- ✅ Audio recording + file upload support

## 📋 Setup Steps

### Step 1: Get API Credentials

You need API keys from 3 services (all free):

#### 1️⃣ ACRCloud (Audio Recognition)
- Visit: https://console.acrcloud.com/
- Click "Sign Up" and create a free account
- Create a new project:
  - Click "Create Project"
  - Choose "Audio & Video Recognition"
  - Give it a name (e.g., "Opxm")
- Copy these from your project:
  - Host (e.g., identify-us-west-2.acrcloud.com)
  - Access Key
  - Access Secret

#### 2️⃣ Spotify API
- Visit: https://developer.spotify.com/dashboard
- Log in with your Spotify account (or create one)
- Click "Create App"
  - App name: "Opxm"
  - App description: "Song recognition app"
  - Redirect URI: http://localhost:5173
  - Check "Web API"
- Click "Settings" and copy:
  - Client ID
  - Client Secret

#### 3️⃣ YouTube Data API
- Visit: https://console.cloud.google.com/
- Create a new project:
  - Click "Select a project" → "New Project"
  - Name it "Opxm"
- Enable YouTube Data API v3:
  - Search for "YouTube Data API v3" in the search bar
  - Click "Enable"
- Create API Key:
  - Go to "Credentials" in the sidebar
  - Click "Create Credentials" → "API Key"
  - Copy the API key

### Step 2: Configure Environment Variables

1. Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and paste your credentials:
   ```env
   VITE_ACRCLOUD_HOST=identify-us-west-2.acrcloud.com
   VITE_ACRCLOUD_ACCESS_KEY=your_actual_access_key
   VITE_ACRCLOUD_ACCESS_SECRET=your_actual_secret
   
   VITE_SPOTIFY_CLIENT_ID=your_actual_client_id
   VITE_SPOTIFY_CLIENT_SECRET=your_actual_client_secret
   
   VITE_YOUTUBE_API_KEY=your_actual_api_key
   ```

### Step 3: Run the App

```bash
npm run dev
```

The app will open at: http://localhost:5173

## 🎯 How to Use

1. **Allow mic access** when prompted
2. **Click "Start Listening"** - Records for 10 seconds
3. **OR drag & drop audio file** - Supports MP3, WAV, M4A, FLAC, OGG
4. **View results** - Shows song with Spotify/YouTube links

## 🛠️ Tech Stack I Used

### **React**
- UI library for building components
- State management with `useState` and `useEffect`
- Component-based architecture

### **Vite**
- Fast development server
- Hot Module Replacement (instant updates)
- Optimized production builds

### **Tailwind CSS**
- Utility-first CSS framework
- Custom theme with dark red colors
- Responsive design built-in

### **Framer Motion**
- Smooth animations throughout the app
- Used for transitions and interactive effects
- Mouse-tracking animations in background

### **Web Audio API**
- Microphone access and recording
- Real-time frequency analysis for visualizer
- 10-second audio capture

### **ACRCloud**
- Audio recognition API I integrated
- Identifies songs from audio fingerprints
- Returns song metadata with confidence score

### **Aceternity UI**
- Premium UI components I integrated
- BackgroundBeams for blood drip effects
- HoverBorderGradient for animated buttons
- Card components for song results

## 📁 Project Structure

```
src/
├── components/           # UI components I built
│   ├── Logo              # Gothic logo with sound bars
│   ├── AudioVisualizer   # Frequency visualization
│   ├── FileUpload        # Drag & drop file upload
│   ├── OpiumBackground   # Interactive Gothic background
│   └── Aceternity components (BackgroundBeams, Cards, etc.)
├── services/             # API integrations
│   ├── recognitionService  # ACRCloud
│   ├── spotifyService      # Spotify
│   └── youtubeService      # YouTube
├── utils/                # Helper utilities
│   └── audioRecorder     # Microphone recording
└── App.jsx               # Main app component
```

## 🛠️ Customization

### Change Colors
Edit `tailwind.config.js` - I used dark red theme:
```js
colors: {
  primary: '#1DB954',  // Spotify green (legacy)
  accent: '#FF006E',   // Pink accent (legacy)
}
```
Most UI now uses dark red (`red-600`, `red-800`, `red-900`).

### Change Recording Duration
Edit `App.jsx` line 59:
```js
setTimeout(() => {
  stopListening();
}, 10000); // Change to desired milliseconds (currently 10 seconds)
```

### Feature Ideas
- Song history
- Favorites list
- Share results
- More background themes

## 🐛 Troubleshooting

### "Microphone access denied"
- **Fix:** Click the lock icon in your browser's address bar
- Allow microphone access
- Refresh the page

### "ACRCloud credentials not configured"
- **Fix:** Make sure `.env` file exists
- Check that variable names match exactly
- Restart dev server after changing `.env`

### Tailwind classes not working
- **Fix:** Make sure `index.css` imports Tailwind
- Check that `tailwind.config.js` exists
- Restart dev server

### "No song found"
- **Reason:** Song might not be in ACRCloud database
- Try popular songs first
- Make sure audio is clear and loud enough

## 📚 Resources to Learn More

- **React:** https://react.dev/learn
- **Tailwind:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/
- **Web Audio API:** https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **Vite:** https://vitejs.dev/guide/

## 🎉 Ready!

The app is ready to run. Check out the Gothic theme and interactive background I designed.

**Tip:** Open DevTools (F12) to see console logs.

Enjoy! 🧛‍♂️🎵
