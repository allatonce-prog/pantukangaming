# Quick Start Guide

## 🚀 Running the App

### Option 1: Python (Recommended)
```bash
cd e:\TOURISM
python -m http.server 8000
```
Then open: `http://localhost:8000`

### Option 2: Node.js
```bash
cd e:\TOURISM
npx http-server -p 8000
```
Then open: `http://localhost:8000`

### Option 3: PHP
```bash
cd e:\TOURISM
php -S localhost:8000
```
Then open: `http://localhost:8000`

## 📱 Installing as PWA

1. Open the app in Chrome, Edge, or Safari
2. Look for the "Install" button in the header
3. Click to install on your device
4. The app will work offline after installation

## 🎨 Creating App Icons

1. Open `create-icons.html` in your browser
2. Click the download buttons to generate icon files
3. Save the downloaded PNG files to the `/icons/` folder
4. Replace the existing placeholder files

## ✅ Features Checklist

- ✅ **Home**: Overview with feature cards
- ✅ **Itineraries**: 4 pre-made trips (1-day and 2-day options)
- ✅ **Budget**: Track expenses with visual progress
- ✅ **Transport**: 10 transport routes with tips
- ✅ **Map**: Interactive map with 10 tourist locations
- ✅ **Offline**: Full offline support via Service Worker
- ✅ **Mobile-First**: Responsive design for all devices
- ✅ **PWA**: Installable on mobile and desktop

## 🧪 Testing Offline Mode

1. Open the app in your browser
2. Open DevTools (F12)
3. Go to Application > Service Workers
4. Check "Offline" checkbox
5. Refresh the page - app should still work!

## 📂 Project Structure

```
TOURISM/
├── index.html           # Main app
├── manifest.json        # PWA config
├── sw.js               # Service Worker
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── app.js          # Main logic
│   ├── storage.js      # Data persistence
│   ├── itineraries.js  # Trip planning
│   ├── budget.js       # Budget tracking
│   ├── transport.js    # Transport guide
│   └── map.js          # Map functionality
└── icons/
    ├── icon-192.png    # App icon (small)
    └── icon-512.png    # App icon (large)
```

## 🎯 Key Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling (Grid, Flexbox, Animations)
- **Vanilla JavaScript** - ES6+ modular code
- **Leaflet.js** - Interactive maps
- **Service Workers** - Offline functionality
- **LocalStorage** - Data persistence
- **Web App Manifest** - PWA installation

## 💡 Tips

- All data is saved locally in your browser
- Itineraries can be saved for offline access
- Budget data persists across sessions
- Map tiles are cached after first load
- Works on mobile, tablet, and desktop

## 🐛 Troubleshooting

**Service Worker not registering?**
- Make sure you're running on a web server (not file://)
- Check browser console for errors
- Try clearing cache and reloading

**Map not loading?**
- Check internet connection for first load
- Leaflet.js CDN must be accessible
- Map tiles cache after initial load

**Install button not showing?**
- PWA install requires HTTPS (or localhost)
- Some browsers don't support PWA installation
- Check if already installed

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers

Enjoy your Travel Companion PWA! 🗺️✨
