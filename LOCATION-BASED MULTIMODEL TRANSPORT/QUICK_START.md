# 🎯 Quick Setup Guide - Location-Based Transport System

## ⚡ Ultra-Quick Start (5 Minutes)

### For Windows Users

#### Step 1: Prepare MySQL Database (Do this first!)
```bash
# Open Command Prompt and connect to MySQL
mysql -u root -p

# In MySQL console, run these commands:
CREATE DATABASE transport_db;
USE transport_db;
SOURCE path\to\database\schema.sql;
EXIT;
```

#### Step 2: Run the Application
```bash
# Simply double-click:
start-windows.bat
```

The script will:
- ✅ Create Python virtual environment
- ✅ Install all dependencies
- ✅ Start Flask backend on port 5000

#### Step 3: Start Frontend (In new terminal)
```bash
cd frontend
python -m http.server 8000
```

#### Step 4: Open Browser
Visit: **http://localhost:8000**

---

### For Linux/Mac Users

#### Step 1: Prepare MySQL Database
```bash
mysql -u root -p
CREATE DATABASE transport_db;
USE transport_db;
SOURCE database/schema.sql;
EXIT;
```

#### Step 2: Make Script Executable
```bash
chmod +x start-linux.sh
```

#### Step 3: Run the Application
```bash
./start-linux.sh
```

#### Step 4: Start Frontend (In new terminal)
```bash
cd frontend
python3 -m http.server 8000
```

#### Step 5: Open Browser
Visit: **http://localhost:8000**

---

## 📋 Manual Installation (If scripts don't work)

### Windows

#### 1. Install Python (if not already installed)
- Download from: https://www.python.org/downloads/
- ✅ Check "Add Python to PATH"
- Install

#### 2. Install MySQL (if not already installed)
- Download from: https://dev.mysql.com/downloads/mysql/
- Run installer and follow setup wizard
- Remember your password!

#### 3. Create Database
```bash
mysql -u root -p
CREATE DATABASE transport_db;
USE transport_db;
SOURCE ..\database\schema.sql;
EXIT;
```

#### 4. Setup Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

#### 5. Setup Frontend (New Terminal)
```bash
cd frontend
python -m http.server 8000
```

#### 6. Open in Browser
```
http://localhost:8000
```

---

## 🧪 Testing the Application

### Test 1: Check Backend API
```bash
# In browser or command line:
http://localhost:5000/api/health

# Expected Response:
{"status": "healthy", "timestamp": "2026-04-16T..."}
```

### Test 2: Get All Transport Modes
```bash
curl http://localhost:5000/api/transport-modes

# Should return JSON array of modes:
[
  {"id": 1, "name": "Bus", "average_speed": 25, ...},
  {"id": 2, "name": "Metro", "average_speed": 40, ...},
  ...
]
```

### Test 3: Get All Stations
```bash
curl http://localhost:5000/api/stations

# Should return JSON array of stations with coordinates
```

### Test 4: Use Frontend
1. Open http://localhost:8000
2. Click "Use Current Location" (allow location access)
3. Enter a destination
4. Click "Find Routes"
5. See the interactive map

---

## 🐛 Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'flask'"
**Fix**: You didn't activate virtual environment
```bash
cd backend
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
```

### Issue: "Access denied for user 'root'@'localhost'"
**Fix**: MySQL password incorrect. Update in `.env`:
```env
DB_USER=root
DB_PASSWORD=your_actual_password
```

### Issue: "port 5000 already in use"
**Fix**: Change port in backend
```bash
# In backend/app.py, change last line:
app.run(debug=True, host='0.0.0.0', port=5001)  # Changed from 5000 to 5001
```

### Issue: "Cannot GET / " when opening frontend
**Fix**: Make sure you're in frontend folder and HTTP server is running
```bash
cd frontend
python -m http.server 8000
```

### Issue: Map not showing or geolocation not working
**Fix**: 
- Check browser console (F12) for errors
- Geolocation requires HTTPS on production
- Allow location access when prompted

---

## 📱 Test Data Available

The database comes pre-populated with:
- ✅ 5 Transport Modes (Bus, Metro, Taxi, Bike, Walk)
- ✅ 3 Sample Users
- ✅ 8 Transport Stations in San Francisco area
- ✅ 5 Sample Routes

You can immediately test route calculation and comparisons!

---

## 🎮 Interactive Demo

### Try These Steps:

#### 1. **View Available Transport Modes**
- Backend running? Check: http://localhost:5000/api/transport-modes
- Should show Bus, Metro, Taxi, Bike, Walk with speeds and costs

#### 2. **See Sample Stations**
- Check: http://localhost:5000/api/stations
- 8 stations in San Francisco area are pre-loaded

#### 3. **Calculate a Route**
- Open Frontend: http://localhost:8000
- Use Current Location or enter coordinates
- Choose transport mode
- Click Find Routes
- See detailed info: distance, time, cost

#### 4. **Compare Transport Modes**
- Go to "Compare Routes" tab
- Enter start and end coordinates
- See all modes compared in a table

#### 5. **View Your Routes**
- Go to "My Routes" tab
- See all previously calculated routes

---

## 📊 Monitor API Calls

### Windows - Open Developer Tools
1. Open Frontend in Chrome/Firefox
2. Press **F12** to open Developer Tools
3. Go to **Network** tab
4. Try to plan a route
5. See all API calls being made

### Check Backend Logs
Terminal where backend is running will show:
```
127.0.0.1 - - [16/Apr/2026 10:30:45] "POST /api/routes/calculate HTTP/1.1" 201 -
```

---

## 🚀 Next Steps

After everything is running:

1. **Explore the Interface**
   - Try all navigation tabs
   - Test different transport modes
   - Compare different routes

2. **Experiment with Coordinates**
   - San Francisco sample data uses coordinates around 37.77°N, -122.41°W
   - You can input any global coordinates

3. **Check Database**
   - Query data directly from MySQL:
   ```bash
   mysql -u root -p transport_db
   SELECT * FROM routes;
   ```

4. **Modify Settings**
   - Enable Dark Mode in Settings tab
   - Toggle notifications and traffic

5. **Scale Up**
   - Add more stations to database
   - Create more users
   - Add custom transport modes

---

## 📞 Need Help?

### Common Tasks

**Reset Database:**
```bash
mysql -u root -p
DROP DATABASE transport_db;
CREATE DATABASE transport_db;
SOURCE ..\database\schema.sql;
```

**Stop Services:**
- Backend: Press `Ctrl+C` in backend terminal
- Frontend: Press `Ctrl+C` in frontend terminal

**Restart Everything:**
- Close both terminals
- Rerun start scripts
- Refresh browser

---

✅ **You're all set! Enjoy your Transport Intelligence System!** 🚌🚇🚕
