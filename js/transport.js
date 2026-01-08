const TransportModule = (() => {
    const transportData = [
        {
            id: 1,
            type: 'tricycle',
            route: 'Town Plaza → Pantukan Beach',
            fare: '₱20-30',
            duration: '10 mins',
            tips: 'Most common transport in town. Agree on fare before boarding. Tricycles available near the plaza all day.'
        },
        {
            id: 2,
            type: 'tricycle',
            route: 'Public Market → Town Plaza',
            fare: '₱15-20',
            duration: '5 mins',
            tips: 'Very short ride, some prefer to walk. Tricycles wait near market entrance. Can accommodate 2-3 passengers.'
        },
        {
            id: 3,
            type: 'tricycle',
            route: 'Town Center → Barangay Magnaga Beach',
            fare: '₱50-80',
            duration: '20 mins',
            tips: 'Negotiate fare beforehand. Road can be rough during rainy season. Driver can wait for return trip for extra fee.'
        },
        {
            id: 4,
            type: 'habal-habal',
            route: 'Town Plaza → Kingking Viewpoint',
            fare: '₱100-150',
            duration: '30-40 mins',
            tips: 'Motorcycle ride up mountain roads. Wear helmet (provided). Best early morning for sunrise. Experienced drivers know the route well.'
        },
        {
            id: 5,
            type: 'habal-habal',
            route: 'Town Center → Mt. Diwata Trail Start',
            fare: '₱150-200',
            duration: '45 mins',
            tips: 'Longer mountain ride. Bring jacket as it gets cooler. Arrange return pickup time with driver. Roads can be challenging.'
        },
        {
            id: 6,
            type: 'habal-habal',
            route: 'Main Road → Tibagon Falls Trailhead',
            fare: '₱80-120',
            duration: '25 mins',
            tips: 'Drop-off point for waterfall trek. Driver can wait or pick you up later. Bring contact number. Best to go in groups.'
        },
        {
            id: 7,
            type: 'jeepney',
            route: 'Pantukan → Mabini (neighboring town)',
            fare: '₱30-40',
            duration: '45 mins',
            tips: 'Jeepneys depart when full. More frequent in morning and afternoon. Tell driver your stop. Keep small bills for fare.'
        },
        {
            id: 8,
            type: 'jeepney',
            route: 'Pantukan → Maco (via national highway)',
            fare: '₱40-50',
            duration: '1 hour',
            tips: 'Main route to nearby municipality. Runs regularly during daytime. Can get crowded during rush hours. Safe and reliable.'
        },
        {
            id: 9,
            type: 'walking',
            route: 'Town Plaza → Public Market',
            fare: 'Free',
            duration: '10 mins',
            tips: 'Easy walk through town center. Pass by local shops and eateries. Best done early morning when it\'s cooler. Safe route.'
        },
        {
            id: 10,
            type: 'walking',
            route: 'Pantukan Beach → Coastal Sunset Point',
            fare: 'Free',
            duration: '15 mins',
            tips: 'Scenic coastal walk. Perfect for sunset viewing. Bring water and wear comfortable shoes. Local vendors along the way.'
        },
        {
            id: 11,
            type: 'walking',
            route: 'Town Plaza → Pantukan Wharf',
            fare: 'Free',
            duration: '12 mins',
            tips: 'Pleasant walk to the wharf. Watch fishing boats and local activity. Best in late afternoon when boats return. Bring camera!'
        },
        {
            id: 12,
            type: 'boat',
            route: 'Pantukan Wharf → Nearby Islands',
            fare: '₱500-1,000 (boat rental)',
            duration: '30-60 mins',
            tips: 'Rent boat for island hopping. Price negotiable based on group size and destinations. Check weather before going. Life jackets provided.'
        }
    ];

    let currentFilter = 'all';

    function init() {
        renderTransportOptions();
        setupFilters();
    }

    function setupFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.dataset.filter;
                renderTransportOptions();
            });
        });
    }

    function renderTransportOptions() {
        const container = document.getElementById('transportContainer');
        if (!container) return;

        const filtered = currentFilter === 'all' 
            ? transportData 
            : transportData.filter(item => item.type === currentFilter);

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <h3>No routes found</h3>
                    <p>Try selecting a different transport type</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(transport => `
            <div class="transport-card" data-type="${transport.type}">
                <div class="transport-header">
                    <div class="transport-icon">${getTransportIcon(transport.type)}</div>
                    <div>
                        <div class="transport-type">${capitalizeFirst(transport.type)}</div>
                    </div>
                </div>
                <div class="transport-route">
                    <strong>${transport.route.split('→')[0].trim()}</strong>
                    <span class="route-arrow">→</span>
                    <strong>${transport.route.split('→')[1].trim()}</strong>
                </div>
                <div class="transport-details">
                    <div class="detail-item">
                        <span class="detail-label">Fare</span>
                        <span class="detail-value">${transport.fare}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Duration</span>
                        <span class="detail-value">${transport.duration}</span>
                    </div>
                </div>
                <div class="transport-tips">
                    <strong>Tips:</strong> ${transport.tips}
                </div>
            </div>
        `).join('');
    }

    function getTransportIcon(type) {
        const icons = {
            jeepney: 'JEEP',
            tricycle: 'TRYC',
            'habal-habal': 'HABAL',
            boat: 'BOAT',
            walking: 'WALK'
        };
        return icons[type] || 'CAR';
    }

    function capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    return {
        init
    };
})();
