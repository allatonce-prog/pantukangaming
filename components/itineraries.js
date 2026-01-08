const ItinerariesModule = (() => {
    const STORAGE_KEY = 'selectedItinerary';

    const itinerariesData = [
        {
            id: 1,
            title: 'Pantukan Coastal Day Trip',
            duration: '1 Day',
            cost: '₱500-800',
            days: [
                {
                    day: 'Day 1',
                    places: [
                        { time: 'Morning', name: 'Pantukan Beach - Swimming & Relaxation', duration: '2.5 hours' },
                        { time: 'Morning', name: 'Coastal Breakfast at Local Eatery', duration: '45 mins' },
                        { time: 'Afternoon', name: 'Pantukan Town Plaza & Market Visit', duration: '1.5 hours' },
                        { time: 'Afternoon', name: 'Lunch at Seafood Restaurant (Kinilaw & Grilled Fish)', duration: '1 hour' },
                        { time: 'Evening', name: 'Coastal Sunset Point', duration: '1 hour' },
                        { time: 'Evening', name: 'Pantukan Wharf - Watch Fishing Boats Return', duration: '30 mins' }
                    ]
                }
            ]
        },
        {
            id: 2,
            title: 'Pantukan Nature Adventure',
            duration: '1 Day',
            cost: '₱800-1,200',
            days: [
                {
                    day: 'Day 1',
                    places: [
                        { time: 'Morning', name: 'Habal-habal Ride to Kingking Viewpoint', duration: '45 mins' },
                        { time: 'Morning', name: 'Kingking Viewpoint - Sunrise & Photos', duration: '1.5 hours' },
                        { time: 'Afternoon', name: 'Trek to Tibagon Falls', duration: '2.5 hours' },
                        { time: 'Afternoon', name: 'Swimming at Tibagon Falls', duration: '1.5 hours' },
                        { time: 'Evening', name: 'Return to Town & Local Dinner', duration: '2 hours' }
                    ]
                }
            ]
        },
        {
            id: 3,
            title: 'Pantukan Weekend Explorer',
            duration: '2 Days',
            cost: '₱1,500-2,500',
            days: [
                {
                    day: 'Day 1',
                    places: [
                        { time: 'Morning', name: 'Pantukan Public Market - Fresh Produce & Local Snacks', duration: '1 hour' },
                        { time: 'Morning', name: 'Pantukan Beach - Morning Swim', duration: '2 hours' },
                        { time: 'Afternoon', name: 'Lunch at Local Seafood Restaurant', duration: '1 hour' },
                        { time: 'Afternoon', name: 'Barangay Magnaga Beach - Snorkeling', duration: '3 hours' },
                        { time: 'Evening', name: 'Coastal Sunset Point', duration: '1 hour' },
                        { time: 'Evening', name: 'Dinner at Town Center', duration: '1.5 hours' }
                    ]
                },
                {
                    day: 'Day 2',
                    places: [
                        { time: 'Morning', name: 'Habal-habal to Mt. Diwata Trail Start', duration: '1 hour' },
                        { time: 'Morning', name: 'Mountain Hiking with Local Guide', duration: '3 hours' },
                        { time: 'Afternoon', name: 'Packed Lunch at Mountain Rest Stop', duration: '45 mins' },
                        { time: 'Afternoon', name: 'Trek to Tibagon Falls', duration: '1.5 hours' },
                        { time: 'Evening', name: 'Return to Town & Rest', duration: '1.5 hours' }
                    ]
                }
            ]
        },
        {
            id: 4,
            title: 'Pantukan Beach Hopping Weekend',
            duration: '2 Days',
            cost: '₱1,200-2,000',
            days: [
                {
                    day: 'Day 1',
                    places: [
                        { time: 'Morning', name: 'Pantukan Beach - Swimming & Beach Games', duration: '3 hours' },
                        { time: 'Afternoon', name: 'Beachside Lunch (Fresh Seafood)', duration: '1 hour' },
                        { time: 'Afternoon', name: 'Tricycle to Barangay Magnaga Beach', duration: '30 mins' },
                        { time: 'Afternoon', name: 'Magnaga Beach - Snorkeling & Relaxation', duration: '3 hours' },
                        { time: 'Evening', name: 'Sunset Watching at Coastal Sunset Point', duration: '1 hour' }
                    ]
                },
                {
                    day: 'Day 2',
                    places: [
                        { time: 'Morning', name: 'Pantukan Wharf - Boat Rental for Island Hopping', duration: '30 mins' },
                        { time: 'Morning', name: 'Nearby Island Exploration & Swimming', duration: '3 hours' },
                        { time: 'Afternoon', name: 'Island Picnic Lunch', duration: '1 hour' },
                        { time: 'Afternoon', name: 'Return to Pantukan & Town Walk', duration: '1.5 hours' },
                        { time: 'Evening', name: 'Farewell Dinner at Local Restaurant', duration: '1.5 hours' }
                    ]
                }
            ]
        }
    ];

    function init() {
        renderItineraries();
        loadSelectedItinerary();
    }

    function renderItineraries() {
        const container = document.getElementById('itinerariesContainer');
        if (!container) return;

        container.innerHTML = itinerariesData.map(itinerary => `
            <div class="itinerary-card" data-id="${itinerary.id}">
                <div class="itinerary-header">
                    <h3 class="itinerary-title">${itinerary.title}</h3>
                    <span class="itinerary-duration">${itinerary.duration}</span>
                </div>
                ${itinerary.days.map(day => `
                    <div class="itinerary-day">
                        <h4 class="day-title">${day.day}</h4>
                        <ul class="itinerary-places">
                            ${day.places.map(place => `
                                <li>
                                    <span class="place-time">${place.time}:</span>
                                    ${place.name} <span style="color: var(--text-light);">(${place.duration})</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                `).join('')}
                <div class="itinerary-footer">
                    <span class="itinerary-cost">${itinerary.cost}</span>
                    <button class="btn btn-primary select-itinerary-btn" data-id="${itinerary.id}">
                        Select Trip
                    </button>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.select-itinerary-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                selectItinerary(id);
            });
        });
    }

    function selectItinerary(id) {
        const itinerary = itinerariesData.find(item => item.id === id);
        if (!itinerary) return;

        Storage.set(STORAGE_KEY, itinerary);
        displaySelectedItinerary(itinerary);
        showToast('Itinerary saved! Available offline.');
    }

    function loadSelectedItinerary() {
        const saved = Storage.get(STORAGE_KEY);
        if (saved) {
            displaySelectedItinerary(saved);
        }
    }

    function displaySelectedItinerary(itinerary) {
        const container = document.getElementById('selectedItinerary');
        const content = document.getElementById('selectedItineraryContent');
        
        if (!container || !content) return;

        content.innerHTML = `
            <div class="itinerary-card">
                <div class="itinerary-header">
                    <h3 class="itinerary-title">${itinerary.title}</h3>
                    <span class="itinerary-duration">${itinerary.duration}</span>
                </div>
                ${itinerary.days.map(day => `
                    <div class="itinerary-day">
                        <h4 class="day-title">${day.day}</h4>
                        <ul class="itinerary-places">
                            ${day.places.map(place => `
                                <li>
                                    <span class="place-time">${place.time}:</span>
                                    ${place.name} <span style="color: var(--text-light);">(${place.duration})</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                `).join('')}
                <div class="itinerary-footer">
                    <span class="itinerary-cost">Estimated Cost: ${itinerary.cost}</span>
                </div>
            </div>
        `;

        container.style.display = 'block';
    }

    return {
        init
    };
})();
