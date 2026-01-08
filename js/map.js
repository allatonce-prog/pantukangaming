const MapModule = (() => {
    let map = null;
    let markers = [];

    const locations = [
        {
            id: 1,
            name: 'Pantukan Town Plaza',
            lat: 7.0667,
            lng: 125.9667,
            description: 'The heart of Pantukan with local shops and eateries. Great starting point for exploring the town.',
            visitTime: '30 mins',
            cost: 'Free'
        },
        {
            id: 2,
            name: 'Pantukan Public Market',
            lat: 7.0675,
            lng: 125.9655,
            description: 'Bustling local market with fresh seafood, produce, and local delicacies. Best visited early morning for freshest items.',
            visitTime: '1 hour',
            cost: 'Free entry'
        },
        {
            id: 3,
            name: 'Pantukan Beach',
            lat: 7.0589,
            lng: 125.9745,
            description: 'Beautiful coastal area with golden sand and clear waters. Perfect for swimming and relaxation. Popular sunset spot.',
            visitTime: '2-3 hours',
            cost: 'Free'
        },
        {
            id: 4,
            name: 'Kingking Viewpoint',
            lat: 7.0956,
            lng: 125.9923,
            description: 'Stunning mountain viewpoint overlooking Pantukan and the coast. Accessible by habal-habal. Best for sunrise or sunset.',
            visitTime: '1-2 hours',
            cost: '₱50-100 entrance'
        },
        {
            id: 5,
            name: 'Tibagon Falls',
            lat: 7.1067,
            lng: 125.9989,
            description: 'Hidden waterfall surrounded by lush forest. Refreshing natural pool for swimming. 30-minute trek from road.',
            visitTime: '2-3 hours',
            cost: '₱20 guide fee'
        },
        {
            id: 6,
            name: 'Coastal Sunset Point',
            lat: 7.0523,
            lng: 125.9789,
            description: 'Prime location for watching spectacular sunsets over Davao Gulf. Bring your camera! Local food vendors nearby.',
            visitTime: '1 hour',
            cost: 'Free'
        },
        {
            id: 7,
            name: 'Barangay Magnaga Beach',
            lat: 7.0412,
            lng: 125.9867,
            description: 'Quieter beach area perfect for families. Less crowded than main beach. Good for snorkeling during calm weather.',
            visitTime: '2-4 hours',
            cost: 'Free'
        },
        {
            id: 8,
            name: 'Local Seafood Restaurants',
            lat: 7.0645,
            lng: 125.9698,
            description: 'Fresh seafood dining area near the coast. Try local grilled fish, kinilaw, and other Mindanao specialties.',
            visitTime: '1-2 hours',
            cost: '₱150-300 per meal'
        },
        {
            id: 9,
            name: 'Mt. Diwata Trail Start',
            lat: 7.1145,
            lng: 126.0067,
            description: 'Starting point for mountain hiking adventures. Experienced guides available. Offers challenging trails with rewarding views.',
            visitTime: '4-6 hours',
            cost: '₱500-800 guide fee'
        },
        {
            id: 10,
            name: 'Pantukan Wharf',
            lat: 7.0556,
            lng: 125.9778,
            description: 'Local fishing port and boat terminal. Watch fishermen bring in daily catch. Boats available for island hopping.',
            visitTime: '30 mins',
            cost: 'Free viewing'
        }
    ];

    function init() {
        if (typeof L === 'undefined') {
            console.error('Leaflet library not loaded');
            return;
        }

        initMap();
    }

    function initMap() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        map = L.map('map').setView([7.0667, 125.9667], 14);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);

        addMarkers();

        setTimeout(() => {
            map.invalidateSize();
        }, 100);
    }

    function addMarkers() {
        // Try a simpler approach with just the logo
        const customIcon = L.divIcon({
            html: `<img src="logo/logo.jpg" style="width: 40px; height: 40px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); object-fit: cover;" />`,
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            popupAnchor: [0, -20],
            className: 'custom-marker'
        });

        locations.forEach(location => {
            const marker = L.marker([location.lat, location.lng], { icon: customIcon })
                .addTo(map)
                .bindPopup(`<strong>${location.name}</strong><br>${location.description}`);

            marker.on('click', () => {
                showLocationDetails(location);
            });

            markers.push(marker);
        });
    }

    function showLocationDetails(location) {
        const detailsContainer = document.getElementById('locationDetails');
        const detailsContent = document.getElementById('locationDetailsContent');

        if (!detailsContainer || !detailsContent) return;

        detailsContent.innerHTML = `
            <h3 class="location-name">${location.name}</h3>
            <p class="location-description">${location.description}</p>
            ${location.visitTime ? `<p style="margin-top: 0.75rem; font-size: 0.875rem;"><strong>Visit Time:</strong> ${location.visitTime}</p>` : ''}
            ${location.cost ? `<p style="font-size: 0.875rem;"><strong>Cost:</strong> ${location.cost}</p>` : ''}
        `;

        detailsContainer.style.display = 'block';
    }

    function setupCloseButton() {
        const closeBtn = document.getElementById('closeLocationDetails');
        const detailsContainer = document.getElementById('locationDetails');

        if (closeBtn && detailsContainer) {
            closeBtn.addEventListener('click', () => {
                detailsContainer.style.display = 'none';
            });
        }
    }

    function refreshMap() {
        if (map) {
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        }
    }

    return {
        init,
        refreshMap,
        setupCloseButton
    };
})();
