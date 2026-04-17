// ==================== Configuration ====================

const API_BASE_URL = 'http://localhost:5000/api';
let map;
let currentUser = { id: 1 }; // Default user for demo
let selectedTransportMode = 1;
let userMarkers = {};
let stationMarkers = [];

// ==================== Map Initialization ====================

function initMap() {
    // Default location (San Francisco)
    const defaultLocation = [37.7749, -122.4194];
    
    map = L.map('map').setView(defaultLocation, 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        zoomControl: true,
        className: 'map-tiles'
    }).addTo(map);

    // Add click handler to map
    map.on('click', handleMapClick);
}

function handleMapClick(e) {
    const lat = e.latlng.lat.toFixed(4);
    const lng = e.latlng.lng.toFixed(4);
    
    // Clear previous marker
    if (userMarkers.click) {
        map.removeLayer(userMarkers.click);
    }
    
    // Add new marker
    userMarkers.click = L.marker([lat, lng], {
        icon: L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1086/1086410.png',
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
        })
    }).addTo(map).bindPopup(`Location: ${lat}, ${lng}`);
}

// ==================== Get Current Location ====================

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                document.getElementById('startLocation').value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
                map.setView([lat, lng], 15);
                
                // Add marker for current location
                if (userMarkers.current) {
                    map.removeLayer(userMarkers.current);
                }
                
                userMarkers.current = L.marker([lat, lng], {
                    icon: L.icon({
                        iconUrl: 'https://cdn-icons-png.flaticon.com/512/681/681494.png',
                        iconSize: [32, 32],
                        iconAnchor: [16, 32],
                        popupAnchor: [0, -32]
                    })
                }).addTo(map).bindPopup('Current Location');
                
                loadNearbyStations(lat, lng);
            },
            (error) => {
                console.error('Geolocation error:', error);
                alert('Unable to get your location. Please enable location services.');
            }
        );
    } else {
        alert('Geolocation is not supported by your browser.');
    }
}

// ==================== Load Nearby Stations ====================

async function loadNearbyStations(lat, lng, radius = 5) {
    try {
        const response = await fetch(
            `${API_BASE_URL}/stations/nearby?lat=${lat}&lng=${lng}&radius=${radius}`
        );
        const stations = await response.json();
        
        displayNearbyStations(stations);
        displayStationMarkersOnMap(stations);
    } catch (error) {
        console.error('Error loading nearby stations:', error);
    }
}

function displayNearbyStations(stations) {
    const stationsList = document.getElementById('stationsList');
    
    if (stations.length === 0) {
        stationsList.innerHTML = '<p style="text-align: center; color: var(--secondary-color);">No stations nearby</p>';
        return;
    }
    
    stationsList.innerHTML = stations.map(station => `
        <div class="station-item">
            <div class="station-name">📍 ${station.name}</div>
            <div class="station-type">${station.station_type || 'Unknown Type'}</div>
            <div class="station-distance">Distance: ${station.distance} km</div>
        </div>
    `).join('');
}

function displayStationMarkersOnMap(stations) {
    // Clear previous station markers
    stationMarkers.forEach(marker => map.removeLayer(marker));
    stationMarkers = [];
    
    stations.forEach(station => {
        const icon = getStationIcon(station.station_type);
        const marker = L.marker([station.latitude, station.longitude], {
            icon: icon
        }).addTo(map).bindPopup(`
            <strong>${station.name}</strong><br>
            Type: ${station.station_type}<br>
            Distance: ${station.distance} km
        `);
        
        stationMarkers.push(marker);
    });
}

function getStationIcon(stationType) {
    const iconMap = {
        'bus_stop': 'https://cdn-icons-png.flaticon.com/512/2913/2913181.png',
        'metro': 'https://cdn-icons-png.flaticon.com/512/2549/2549957.png',
        'taxi_stand': 'https://cdn-icons-png.flaticon.com/512/1995/1995481.png',
        'default': 'https://cdn-icons-png.flaticon.com/512/684/684908.png'
    };
    
    const iconUrl = iconMap[stationType] || iconMap['default'];
    return L.icon({
        iconUrl: iconUrl,
        iconSize: [24, 24],
        iconAnchor: [12, 24],
        popupAnchor: [0, -24]
    });
}

// ==================== Route Calculation ====================

async function searchRoute() {
    const startLocation = document.getElementById('startLocation').value;
    const endLocation = document.getElementById('endLocation').value;
    
    if (!startLocation || !endLocation) {
        alert('Please enter both start and end locations');
        return;
    }
    
    try {
        const [startLat, startLng] = startLocation.split(',').map(x => parseFloat(x.trim()));
        const [endLat, endLng] = endLocation.split(',').map(x => parseFloat(x.trim()));
        
        const response = await fetch(`${API_BASE_URL}/routes/calculate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user_id: currentUser.id,
                start_lat: startLat,
                start_lng: startLng,
                end_lat: endLat,
                end_lng: endLng,
                start_location: startLocation,
                end_location: endLocation,
                transport_mode_id: selectedTransportMode
            })
        });
        
        if (!response.ok) {
            throw new Error('Failed to calculate route');
        }
        
        const route = await response.json();
        displayRouteResults(route);
        drawRouteOnMap(route);
    } catch (error) {
        console.error('Error calculating route:', error);
        alert('Error calculating route: ' + error.message);
    }
}

function displayRouteResults(route) {
    const resultsList = document.getElementById('resultsList');
    const routeResults = document.getElementById('routeResults');
    
    resultsList.innerHTML = `
        <div class="route-item">
            <div class="route-item-info">
                <span>${route.start_location} → ${route.end_location}</span>
            </div>
            <div class="route-item-details">
                <div>Distance: ${route.distance} km</div>
                <div>Duration: ${Math.floor(route.estimated_duration / 60)}h ${route.estimated_duration % 60}m</div>
                <div>Cost: $${route.estimated_cost}</div>
                <div>Mode: ${route.transport_mode?.name || 'Unknown'}</div>
            </div>
        </div>
    `;
    
    routeResults.style.display = 'block';
}

function drawRouteOnMap(route) {
    // Remove previous route line
    if (userMarkers.routeLine) {
        map.removeLayer(userMarkers.routeLine);
    }
    
    // Draw route line
    userMarkers.routeLine = L.polyline([
        [route.start_lat, route.start_lng],
        [route.end_lat, route.end_lng]
    ], {
        color: '#2563eb',
        weight: 3,
        opacity: 0.8,
        dashArray: '5, 5'
    }).addTo(map);
    
    // Add start marker
    if (userMarkers.routeStart) {
        map.removeLayer(userMarkers.routeStart);
    }
    userMarkers.routeStart = L.marker([route.start_lat, route.start_lng], {
        icon: L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/709/709612.png',
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
        })
    }).addTo(map).bindPopup('Start');
    
    // Add end marker
    if (userMarkers.routeEnd) {
        map.removeLayer(userMarkers.routeEnd);
    }
    userMarkers.routeEnd = L.marker([route.end_lat, route.end_lng], {
        icon: L.icon({
            iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
        })
    }).addTo(map).bindPopup('End');
    
    // Fit map to route bounds
    const group = new L.featureGroup([userMarkers.routeStart, userMarkers.routeEnd]);
    map.fitBounds(group.getBounds().pad(0.1));
}

// ==================== Compare Routes ====================

async function compareRoutes() {
    const compareStart = document.getElementById('compareStart').value;
    const compareEnd = document.getElementById('compareEnd').value;
    
    if (!compareStart || !compareEnd) {
        alert('Please enter both start and end locations');
        return;
    }
    
    try {
        const [startLat, startLng] = compareStart.split(',').map(x => parseFloat(x.trim()));
        const [endLat, endLng] = compareEnd.split(',').map(x => parseFloat(x.trim()));
        
        const response = await fetch(`${API_BASE_URL}/routes/compare`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                start_lat: startLat,
                start_lng: startLng,
                end_lat: endLat,
                end_lng: endLng
            })
        });
        
        const comparisons = await response.json();
        displayComparison(comparisons);
    } catch (error) {
        console.error('Error comparing routes:', error);
        alert('Error comparing routes: ' + error.message);
    }
}

function displayComparison(comparisons) {
    const resultsDiv = document.getElementById('comparisonResults');
    
    let html = '<table><thead><tr>';
    html += '<th>Transport Mode</th>';
    html += '<th>Distance (km)</th>';
    html += '<th>Duration (min)</th>';
    html += '<th>Cost ($)</th>';
    html += '</tr></thead><tbody>';
    
    comparisons.forEach(comp => {
        html += '<tr>';
        html += `<td>${comp.transport_mode.name}</td>`;
        html += `<td>${comp.distance}</td>`;
        html += `<td>${comp.estimated_duration}</td>`;
        html += `<td>${comp.estimated_cost.toFixed(2)}</td>`;
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    resultsDiv.innerHTML = html;
}

// ==================== Load User Routes ====================

async function loadUserRoutes() {
    try {
        const response = await fetch(`${API_BASE_URL}/routes/user/${currentUser.id}`);
        const routes = await response.json();
        displayUserRoutes(routes);
    } catch (error) {
        console.error('Error loading user routes:', error);
    }
}

function displayUserRoutes(routes) {
    const userRoutesList = document.getElementById('userRoutesList');
    
    if (routes.length === 0) {
        userRoutesList.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">No routes yet. Create your first route!</p>';
        return;
    }
    
    userRoutesList.innerHTML = routes.map(route => `
        <div class="route-card">
            <h3>📍 ${route.start_location} → ${route.end_location}</h3>
            <div class="route-card-info">
                <div class="info-row">
                    <span class="info-label">Transport Mode:</span>
                    <span class="info-value">${route.transport_mode?.name || 'Unknown'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Distance:</span>
                    <span class="info-value">${route.distance} km</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Duration:</span>
                    <span class="info-value">${Math.floor(route.estimated_duration / 60)}h ${route.estimated_duration % 60}m</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Cost:</span>
                    <span class="info-value">$${route.estimated_cost}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Created:</span>
                    <span class="info-value">${new Date(route.created_at).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ==================== Navigation ====================

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked
            link.classList.add('active');
            const sectionId = link.dataset.section;
            document.getElementById(sectionId).classList.add('active');
            
            // Reload data if needed
            if (sectionId === 'routes') {
                loadUserRoutes();
            }
        });
    });
}

// ==================== Transport Mode Selection ====================

function setupTransportModeSelection() {
    const transportBtns = document.querySelectorAll('.transport-btn');
    
    transportBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            transportBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTransportMode = btn.dataset.mode;
        });
    });
}

// ==================== Event Listeners ====================

function setupEventListeners() {
    document.getElementById('currentLocationBtn').addEventListener('click', getCurrentLocation);
    document.getElementById('searchRouteBtn').addEventListener('click', searchRoute);
    document.getElementById('compareBtn').addEventListener('click', compareRoutes);
    
    // Dark mode toggle
    document.getElementById('darkMode').addEventListener('change', (e) => {
        if (e.target.checked) {
            document.body.style.filter = 'invert(1) hue-rotate(180deg)';
        } else {
            document.body.style.filter = 'none';
        }
    });
}

// ==================== Initialize Application ====================

document.addEventListener('DOMContentLoaded', () => {
    initMap();
    setupNavigation();
    setupTransportModeSelection();
    setupEventListeners();
    
    // Load initial data
    getCurrentLocation();
    loadUserRoutes();
});
