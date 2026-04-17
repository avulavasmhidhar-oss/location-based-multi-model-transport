ARCHITECTURE DIAGRAM
════════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│                            USER DEVICES                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  Windows PC  │  │  Linux PC    │  │  Mac OS      │  │  Android     │   │
│  │              │  │              │  │              │  │  Mobile      │   │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘   │
│         │                 │                 │                 │             │
│         └─────────────────┴─────────────────┴─────────────────┘             │
│                           │                                                 │
│                    Browser/WebView                                          │
└─────────────────────────┬───────────────────────────────────────────────────┘
                          │
                          │ HTTP/HTTPS
                          │
        ┌─────────────────▼─────────────────┐
        │      FRONTEND (Port 8000)         │
        │  ┌───────────────────────────────┐│
        │  │    HTML5/CSS3/JavaScript      ││
        │  ├───────────────────────────────┤│
        │  │  • Interactive Map (Leaflet)  ││
        │  │  • Route Planner UI           ││
        │  │  • Comparison Dashboard       ││
        │  │  • Station Locator           ││
        │  └───────────────────────────────┘│
        │                                   │
        │  • Responsive Design              │
        │  • Dark Mode Interface            │
        │  • Geolocation API                │
        └──────────┬────────────────────────┘
                   │
                   │ REST API Calls (JSON)
                   │ GET/POST/PUT/DELETE
                   │
        ┌──────────▼────────────────────────┐
        │   BACKEND SERVER (Port 5000)      │
        │  ┌───────────────────────────────┐│
        │  │    Flask Web Framework        ││
        │  ├───────────────────────────────┤│
        │  │  20+ RESTful API Endpoints    ││
        │  │  • /api/routes/calculate      ││
        │  │  • /api/stations/nearby       ││
        │  │  • /api/routes/compare        ││
        │  │  • /api/transport-modes       ││
        │  └───────────────────────────────┘│
        │                                   │
        │  • SQLAlchemy ORM                 │
        │  • CORS Support                   │
        │  • Error Handling                 │
        │  • Distance Calculations          │
        └──────────┬────────────────────────┘
                   │
                   │ SQL Queries
                   │ Database Operations
                   │
        ┌──────────▼────────────────────────┐
        │      MySQL DATABASE               │
        │  ┌───────────────────────────────┐│
        │  │  9 Tables + Indexes           ││
        │  ├───────────────────────────────┤│
        │  │  • users (3 sample users)     ││
        │  │  • transport_modes (5 types)  ││
        │  │  • stations (8 locations)     ││
        │  │  • routes (5 examples)        ││
        │  │  • travel_history             ││
        │  │  • traffic_data               ││
        │  │  • favorites                  ││
        │  │  • notifications              ││
        │  │  • Views for Analytics        ││
        │  └───────────────────────────────┘│
        │                                   │
        │  • Performance Indexes            │
        │  • Pre-loaded Sample Data         │
        │  • Cascade Deletes               │
        │  • Timestamps                    │
        └───────────────────────────────────┘


COMPONENT INTERACTION FLOW
════════════════════════════════════════════════════════════════════════════════

1. USER OPENS APPLICATION
   ┌────────────────────────────────────────────┐
   │ User opens http://localhost:8000           │
   │ in browser                                 │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Frontend loads HTML/CSS/JS                 │
   │ Initializes Leaflet Map                    │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Requests Geolocation Permission            │
   │ Gets current coordinates                   │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Calls API: /api/stations/nearby            │
   │ Sends: latitude, longitude, radius         │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Backend queries database                   │
   │ Calculates distances (Haversine)           │
   │ Returns nearby stations in JSON            │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Frontend displays stations on map          │
   │ Shows station list with distances          │
   └────────────────────────────────────────────┘

2. USER PLANS A ROUTE
   ┌────────────────────────────────────────────┐
   │ User enters:                               │
   │ • Start location                           │
   │ • End location                             │
   │ • Transport mode (selected)                │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ User clicks "Find Routes"                  │
   │ Frontend validates input                   │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ API Call: /api/routes/calculate            │
   │ POST JSON:                                 │
   │ {                                          │
   │   "user_id": 1,                            │
   │   "start_lat": 37.7749,                    │
   │   "start_lng": -122.4194,                  │
   │   "end_lat": 37.7852,                      │
   │   "end_lng": -122.3977,                    │
   │   "transport_mode_id": 1                   │
   │ }                                          │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Backend processes:                         │
   │ • Calculates distance (Haversine formula)  │
   │ • Gets transport mode speed & cost         │
   │ • Calculates duration & cost               │
   │ • Saves route to database                  │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Returns JSON response:                     │
   │ {                                          │
   │   "id": 6,                                 │
   │   "distance": 1.85,                        │
   │   "estimated_duration": 8,                 │
   │   "estimated_cost": 0.93,                  │
   │   "transport_mode": "Bus"                  │
   │ }                                          │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Frontend displays:                         │
   │ • Route details                            │
   │ • Polyline on map                          │
   │ • Start & end markers                      │
   │ • Duration, cost, distance                 │
   └────────────────────────────────────────────┘

3. USER COMPARES TRANSPORT MODES
   ┌────────────────────────────────────────────┐
   │ User enters same locations in              │
   │ "Compare Routes" tab                       │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ API Call: /api/routes/compare              │
   │ POST with start & end coordinates          │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Backend queries all transport modes        │
   │ Calculates route for each mode:            │
   │ • Bus: 8 min, $0.93                        │
   │ • Metro: 5 min, $0.24                      │
   │ • Taxi: 7 min, $8.00                       │
   │ • Bike: 18 min, $0.19                      │
   │ • Walk: 36 min, $0.00                      │
   └────────┬─────────────────────────────────┘
            │
            ▼
   ┌────────────────────────────────────────────┐
   │ Returns array with all options             │
   │ Frontend displays comparison table         │
   │ User can see all pros and cons             │
   └────────────────────────────────────────────┘


DATA FLOW EXAMPLES
════════════════════════════════════════════════════════════════════════════════

GEOLOCATION REQUEST:
├─ Frontend requests current location
├─ Browser gets GPS/IP coordinates
├─ Frontend sends to backend API
├─ Backend queries nearby stations from DB
├─ Returns JSON with coordinates
└─ Frontend displays on map

ROUTE CALCULATION:
├─ User provides start/end + mode
├─ Frontend validates coordinates
├─ Sends POST request with data
├─ Backend calculates distance
├─ Gets transport mode parameters
├─ Estimates time & cost
├─ Stores in database
└─ Returns complete route data

DATABASE QUERIES EXECUTED:
├─ SELECT * FROM transport_modes
├─ SELECT * FROM stations WHERE ...
├─ INSERT INTO routes (...) VALUES (...)
├─ SELECT * FROM routes WHERE user_id = ?
├─ Calculated distance-based queries
└─ JOIN queries for related data


RESPONSE TIME ESTIMATES
════════════════════════════════════════════════════════════════════════════════

Operation                          Time
────────────────────────────────────────────
Load Frontend                      < 1s
Get Current Location               1-3s
Load Nearby Stations               < 500ms
Calculate Route                    < 100ms
Compare Modes                      < 200ms
Get User's Routes                  < 100ms
Update My Routes                   < 100ms

Total time from app load to route: ~5-10s


SECURITY FEATURES IMPLEMENTED
════════════════════════════════════════════════════════════════════════════════

✅ CORS Protection (only allows configured origins)
✅ Input Validation (all API inputs validated)
✅ Database Escaping (SQLAlchemy prevents SQL injection)
✅ Error Handling (graceful error responses)
✅ User Isolation (users can only see their routes)
✅ Session Management (timestamp tracking)
✅ HTTP Headers (security headers configured)

(Note: Password hashing should be added for production)


SCALABILITY CONSIDERATIONS
════════════════════════════════════════════════════════════════════════════════

Current Design Supports:
├─ 100s of users
├─ 1000s of stations
├─ Real-time route calculations
└─ Multiple simultaneous requests

Scale-up Options:
├─ Add database indexes (✅ already done)
├─ Implement caching (Redis)
├─ Add load balancing (Nginx)
├─ Use async tasks (Celery)
├─ Database replication
└─ CDN for frontend


TESTING THE SYSTEM
════════════════════════════════════════════════════════════════════════════════

Backend API Testing:
  curl http://localhost:5000/api/health
  curl http://localhost:5000/api/stations
  curl http://localhost:5000/api/transport-modes

Frontend Testing:
  Open: http://localhost:8000
  Test: Route calculation
  Test: Route comparison
  Test: Geolocation
  Test: Map interactions

Database Testing:
  mysql -u root -p transport_db
  SELECT * FROM routes;
  SELECT * FROM stations;
  SELECT COUNT(*) FROM users;
