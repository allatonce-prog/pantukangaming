# Pantukan Travel Guide PWA

A modern, mobile-first Progressive Web App for exploring Pantukan, Davao de Oro, Philippines. Works fully offline for areas with poor internet connectivity.

## Features

- **Pantukan Itineraries**: 4 pre-planned trips covering coastal areas, waterfalls, and mountain trails
- **Budget Planner**: Track expenses in Philippine Peso with visual progress indicators
- **Local Transportation**: Tricycle, habal-habal, jeepney, and boat routes with local fares
- **Offline Map**: Interactive map centered on Pantukan with 10 tourist locations
- **Full Offline Support**: Designed for areas with poor internet connectivity

## Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: ES6+ modular code
- **Leaflet.js**: Interactive maps
- **Service Workers**: Offline functionality and caching
- **LocalStorage**: Data persistence

## Installation

1. Open the project folder in a web server
2. Navigate to `index.html` in your browser
3. Click the "Install" button to add to home screen

## Running Locally

You can use any local web server. Examples:

### Python
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Node.js (http-server)
```bash
npx http-server -p 8000
```

### PHP
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
TOURISM/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── css/
│   └── styles.css          # All styles
├── js/
│   ├── app.js              # Main app logic
│   ├── storage.js          # LocalStorage wrapper
│   ├── itineraries.js      # Itinerary management
│   ├── budget.js           # Budget tracking
│   ├── transport.js        # Transport guide
│   └── map.js              # Map functionality
├── icons/
│   ├── icon-192.png        # App icon 192x192
│   └── icon-512.png        # App icon 512x512
└── README.md               # This file
```

## Features in Detail

### Pantukan Itineraries
- 4 pre-planned trips: Coastal Day Trip, Nature Adventure, Weekend Explorer, Beach Hopping
- Realistic schedules based on local travel times
- Includes Pantukan Beach, Tibagon Falls, Kingking Viewpoint, Mt. Diwata trails
- Costs in Philippine Peso (₱500-2,500 range)

### Budget Planner
- Set total budget and number of travelers
- Track expenses by category (Food, Transport, Entrance, Misc)
- Visual progress bar with color-coded warnings
- Calculate per-person costs
- Automatic budget alerts at 85% usage

### Local Transportation
- Filter by type: Tricycle, Habal-habal (motorcycle), Jeepney, Boat, Walking
- 12 routes covering Pantukan town and surrounding areas
- Local fares in Philippine Peso (₱15-200 range)
- Practical tips for negotiating fares and best travel times

### Offline Map
- Centered on Pantukan (7.5167°N, 126.0667°E) at zoom level 14
- 10 locations: beaches, waterfalls, viewpoints, market, wharf, restaurants
- Each location includes visit time and cost estimates
- Map tiles cached for offline use (zoom levels 11-16)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## PWA Features

- ✅ Installable on mobile and desktop
- ✅ Works offline
- ✅ Fast loading with Service Worker caching
- ✅ Responsive design (mobile-first)
- ✅ App-like experience
- ✅ Data persistence with LocalStorage

## Location-Specific Details

**Pantukan, Davao de Oro Coordinates**: 7.5167°N, 126.0667°E

**Featured Locations**:
- Pantukan Beach & Barangay Magnaga Beach
- Tibagon Falls & Mt. Diwata Trail
- Kingking Viewpoint & Coastal Sunset Point
- Town Plaza, Public Market & Wharf
- Local seafood restaurants

**Transportation**:
- Tricycles: ₱15-80 within town
- Habal-habal: ₱80-200 to mountain areas
- Jeepneys: ₱30-50 to neighboring towns
- Boat rentals: ₱500-1,000 for island hopping

## Notes

- Map tiles for Pantukan area (zoom 11-16) are cached for offline use
- All costs displayed in Philippine Peso (₱)
- Designed for areas with unstable internet connectivity
- All user data is stored locally in the browser

## License

MIT License - Feel free to use and modify for your projects.
