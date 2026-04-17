# 🚀 Location-Based Multimodal Transport Intelligence System

A comprehensive web-based transportation management platform that helps users find optimal routes across multiple transport modes including buses, metros, taxis, bikes, and walking.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Usage Guide](#usage-guide)

---

## ✨ Features

### Core Features
✅ **Route Planning**: Calculate optimal routes based on different transport modes  
✅ **Multi-Modal Transport**: Support for Bus, Metro, Taxi, Bike, and Walking  
✅ **Real-time Map Integration**: Interactive Leaflet-based maps with multiple transport modes  
✅ **Route Comparison**: Compare different transport modes for the same journey  
✅ **Nearby Stations**: Find nearby transport stations with distance calculations  
✅ **Route History**: Track and manage previously saved routes  
✅ **User Profiles**: Create and manage user accounts  
✅ **Responsive Design**: Works on Windows, Linux, and Android devices  

### Advanced Features
🔹 Distance calculation using Haversine formula  
🔹 Real-time traffic integration  
🔹 Cost estimation for different modes  
🔹 Journey duration estimates  
🔹 Dark mode interface  
🔹 Location-based services  

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Advanced styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Interactive features
- **Leaflet.js** - Interactive mapping library
- **Font Awesome** - Icons

### Backend
- **Flask** - Python web framework
- **SQLAlchemy** - ORM for database operations
- **Flask-CORS** - Cross-Origin Resource Sharing

### Database
- **MySQL** - Relational database
- **Firebase** - Alternative cloud database option

### APIs
- **Leaflet Maps** - Open-source mapping
- **Google Maps API** - Enhanced mapping features (optional)

---

## 📁 Project Structure

```
LOCATION-BASED MULTIMODEL TRANSPORT/
│
├── backend/                 # Flask backend application
│   ├── app.py              # Main Flask application with all routes
│   └── requirements.txt     # Python dependencies
│
├── frontend/               # Web frontend
│   ├── index.html          # Main HTML file
│   ├── app.js              # Frontend JavaScript logic
│   └── styles.css          # Styling
│
├── database/               # Database files
│   └── schema.sql          # MySQL database schema
│
├── config/                 # Configuration files
│   └── config.py           # Flask configuration
│
├── docs/                   # Documentation
│
├── .env.example            # Environment variables template
└── README.md               # This file
```

---

## 📦 Prerequisites

### For Windows
- Python 3.8+ ([Download](https://www.python.org/downloads/))
- MySQL 8.0+ ([Download](https://dev.mysql.com/downloads/mysql/))
- Node.js (optional, for package management)
- Modern web browser (Chrome, Firefox, Edge)

### For Linux
```bash
# Ubuntu/Debian
sudo apt-get install python3 python3-pip mysql-server

# Fedora
sudo dnf install python3 python3-pip mysql-server
```

### For Android
- Use a WebView or mobile browser to access the web application

---

## 🚀 Installation

### Step 1: Clone/Extract Project
```bash
cd "LOCATION-BASED MULTIMODEL TRANSPORT"
```

### Step 2: Set Up Backend

#### Windows
```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

#### Linux
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Step 3: Set Up Database

#### Create MySQL Database
```bash
# Login to MySQL
mysql -u root -p

# In MySQL console:
CREATE DATABASE transport_db;
USE transport_db;
SOURCE ../database/schema.sql;
EXIT;
```

Or run the schema file:
```bash
mysql -u root -p transport_db < database/schema.sql
```

---

## ⚙️ Configuration

### Step 1: Create Environment File
```bash
# Copy .env.example to .env
cp .env.example .env

# Or on Windows:
copy .env.example .env
```

### Step 2: Edit .env File
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=transport_db

# Flask Configuration
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your-secret-key-here

# Server Configuration
SERVER_HOST=0.0.0.0
SERVER_PORT=5000
```

---

## ▶️ Running the Application

### Method 1: Run Backend and Frontend Separately

#### Terminal 1 - Start Backend Server
```bash
cd backend
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate     # Windows

python app.py
```

**Expected Output:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://0.0.0.0:5000
```

#### Terminal 2 - Open Frontend
```bash
cd frontend

# Option A: Using Python's built-in server
python -m http.server 8000

# Option B: Using Node.js (if installed)
npx http-server

# Option C: Using live-server (if installed)
live-server
```

Then open your browser and navigate to:
- **Frontend**: `http://localhost:8000`
- **Backend API**: `http://localhost:5000/api/health`

### Method 2: Using Docker (Optional)

Create a `docker-compose.yml`:
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: transport_db
    ports:
      - "3306:3306"

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mysql

  frontend:
    image: node:18-alpine
    working_dir: /app/frontend
    volumes:
      - .:/app
    ports:
      - "8000:8000"
```

---

## 📡 API Endpoints

### Health Check
- **GET** `/api/health` - Check API status

### Users
- **POST** `/api/users` - Create new user
- **GET** `/api/users/<id>` - Get user details

### Transport Modes
- **GET** `/api/transport-modes` - Get all transport modes
- **POST** `/api/transport-modes` - Create transport mode

### Stations
- **GET** `/api/stations` - Get all stations
- **GET** `/api/stations/nearby` - Get nearby stations
- **POST** `/api/stations` - Create station

### Routes
- **POST** `/api/routes/calculate` - Calculate optimal route
- **GET** `/api/routes/user/<user_id>` - Get user's routes
- **POST** `/api/routes/compare` - Compare different transport modes

### Example API Calls

#### Calculate Route
```bash
curl -X POST http://localhost:5000/api/routes/calculate \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "start_lat": 37.7749,
    "start_lng": -122.4194,
    "end_lat": 37.7852,
    "end_lng": -122.3977,
    "transport_mode_id": 1,
    "start_location": "Market Street",
    "end_location": "Ferry Building"
  }'
```

#### Get Nearby Stations
```bash
curl http://localhost:5000/api/stations/nearby?lat=37.7749&lng=-122.4194&radius=5
```

#### Compare Transport Modes
```bash
curl -X POST http://localhost:5000/api/routes/compare \
  -H "Content-Type: application/json" \
  -d '{
    "start_lat": 37.7749,
    "start_lng": -122.4194,
    "end_lat": 37.7852,
    "end_lng": -122.3977
  }'
```

---

## 📖 Usage Guide

### Getting Started

1. **Open the Application**: Navigate to `http://localhost:8000` in your browser
2. **Allow Location Access**: Click "Use Current Location" button to enable geolocation
3. **Plan a Route**: 
   - Enter start and end locations (or coordinates)
   - Select preferred transport mode
   - Click "Find Routes"
4. **View Results**: See route details including distance, duration, and cost
5. **Compare Options**: Use the "Compare Routes" section to view all available modes

### Features

#### Route Planner
- Input locations or use current location
- Select from 5 transport modes
- View detailed route information
- See estimated time and cost

#### Route Comparison
- Compare all transport modes for same route
- View pros and cons
- Make informed decisions

#### Nearby Stations
- Find transport stations near you
- See station types (bus, metro, taxi)
- View distances

#### My Routes
- View all previously planned routes
- Access route history
- Manage favorites

---

## 🔧 Troubleshooting

### Issue: Database Connection Error
```
Error: Access denied for user 'root'@'localhost'
```
**Solution**: Check MySQL credentials in `.env` file

### Issue: CORS Error in Browser Console
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Ensure backend is running on `http://localhost:5000`

### Issue: Map Not Loading
**Solution**: 
- Check internet connection
- Clear browser cache
- Verify Leaflet CDN is accessible

### Issue: Geolocation Not Working
**Solution**:
- Use HTTPS (required for secure geolocation)
- Allow location permission when prompted
- Check browser settings

---

## 📱 Cross-Platform Deployment

### Web Access (All Platforms)
```
http://your-server-ip:8000
```

### Mobile Browser Access
- Open mobile browser and navigate to: `http://your-pc-ip:8000`
- Application is fully responsive

### Android WebView Integration
Embed in native Android app using WebView component pointing to your server

### Linux Server Deployment
```bash
# On Linux server
python3 app.py  # Backend
python3 -m http.server 8000  # Frontend
```

---

## 📊 Database Schema

### Key Tables
- **users** - User accounts
- **transport_modes** - Available transport options
- **stations** - Transport stations
- **routes** - Planned routes
- **travel_history** - User journey history
- **traffic_data** - Real-time traffic info
- **notifications** - User notifications

---

## 🚀 Future Enhancements

- [ ] Real-time traffic integration
- [ ] Payment gateway integration
- [ ] Push notifications
- [ ] Social features (share routes)
- [ ] Machine learning for route optimization
- [ ] Augmented Reality navigation
- [ ] Voice commands
- [ ] Multi-language support

---

## 📄 License

This project is open source and available under the MIT License.

---

## 📧 Support

For issues and questions, please create an issue in the project repository.

---

**Happy Journey! 🚌🚇🚕🚴‍♂️**
