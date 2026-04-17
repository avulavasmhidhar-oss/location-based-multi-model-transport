-- ==================== Database Setup ====================
-- Location-Based Multimodal Transport Intelligence System
-- Database: transport_db

-- Create database
CREATE DATABASE IF NOT EXISTS transport_db;
USE transport_db;

-- ==================== Users Table ====================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(80) NOT NULL UNIQUE,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- ==================== Transport Modes Table ====================
CREATE TABLE IF NOT EXISTS transport_modes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    average_speed FLOAT,
    cost_per_km FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_name (name)
);

-- ==================== Stations Table ====================
CREATE TABLE IF NOT EXISTS stations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    station_type VARCHAR(50),
    capacity INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_location (latitude, longitude),
    INDEX idx_station_type (station_type)
);

-- ==================== Routes Table ====================
CREATE TABLE IF NOT EXISTS routes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    transport_mode_id INT NOT NULL,
    start_location VARCHAR(255) NOT NULL,
    end_location VARCHAR(255) NOT NULL,
    start_lat FLOAT NOT NULL,
    start_lng FLOAT NOT NULL,
    end_lat FLOAT NOT NULL,
    end_lng FLOAT NOT NULL,
    distance FLOAT,
    estimated_duration INT,
    estimated_cost FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (transport_mode_id) REFERENCES transport_modes(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_transport_mode_id (transport_mode_id),
    INDEX idx_created_at (created_at)
);

-- ==================== Travel History Table ====================
CREATE TABLE IF NOT EXISTS travel_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    route_id INT NOT NULL,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    actual_duration INT,
    actual_cost FLOAT,
    feedback ENUM('good', 'okay', 'bad'),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_start_time (start_time)
);

-- ==================== Real-Time Traffic Table ====================
CREATE TABLE IF NOT EXISTS traffic_data (
    id INT PRIMARY KEY AUTO_INCREMENT,
    station_id INT NOT NULL,
    transport_mode_id INT NOT NULL,
    crowding_level ENUM('low', 'medium', 'high', 'full') DEFAULT 'medium',
    average_wait_time INT,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE CASCADE,
    FOREIGN KEY (transport_mode_id) REFERENCES transport_modes(id) ON DELETE CASCADE,
    INDEX idx_station_transport (station_id, transport_mode_id)
);

-- ==================== Favorites Table ====================
CREATE TABLE IF NOT EXISTS favorites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    route_id INT NOT NULL,
    is_favorite BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_route (user_id, route_id),
    INDEX idx_user_id (user_id)
);

-- ==================== Notifications Table ====================
CREATE TABLE IF NOT EXISTS notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    notification_type ENUM('delay', 'crowding', 'alert', 'info') DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read)
);

-- ==================== Insert Sample Data ====================

-- Sample Transport Modes
INSERT INTO transport_modes (name, description, average_speed, cost_per_km) VALUES
('Bus', 'Public bus transportation', 25, 0.5),
('Metro', 'Underground metro/subway system', 40, 0.3),
('Taxi', 'Taxi cab service', 35, 2.5),
('Bike', 'Bicycle sharing service', 20, 0.1),
('Walk', 'Walking', 5, 0);

-- Sample Users
INSERT INTO users (username, email, password) VALUES
('john_doe', 'john@example.com', 'hashed_password_1'),
('jane_smith', 'jane@example.com', 'hashed_password_2'),
('mike_wilson', 'mike@example.com', 'hashed_password_3');

-- Sample Stations (San Francisco area)
INSERT INTO stations (name, latitude, longitude, station_type, capacity) VALUES
('Market Street Bus Stop', 37.7749, -122.4194, 'bus_stop', 50),
('Powell Street Station', 37.7843, -122.4086, 'metro', 200),
('Ferry Building Station', 37.7852, -122.3977, 'bus_stop', 75),
('Civic Center Station', 37.7794, -122.4158, 'metro', 250),
('Union Square Taxi Stand', 37.7879, -122.4075, 'taxi_stand', 30),
('Golden Gate Park Entrance', 37.7694, -122.4862, 'bike', 100),
('Embarcadero Station', 37.7927, -122.3968, 'metro', 300),
('Montgomery Street Station', 37.7898, -122.4001, 'metro', 220);

-- Sample Routes
INSERT INTO routes (user_id, transport_mode_id, start_location, end_location, start_lat, start_lng, end_lat, end_lng, distance, estimated_duration, estimated_cost) VALUES
(1, 1, 'Market Street', 'Ferry Building', 37.7749, -122.4194, 37.7852, -122.3977, 1.85, 8, 0.93),
(1, 2, 'Powell Street', 'Civic Center', 37.7843, -122.4086, 37.7794, -122.4158, 0.8, 5, 0.24),
(2, 3, 'Union Square', 'Golden Gate Park', 37.7879, -122.4075, 37.7694, -122.4862, 3.2, 15, 8.0),
(2, 4, 'Ferry Building', 'Market Street', 37.7852, -122.3977, 37.7749, -122.4194, 1.85, 18, 0.19),
(3, 1, 'Civic Center', 'Embarcadero', 37.7794, -122.4158, 37.7927, -122.3968, 2.1, 10, 1.05);

-- ==================== Create Views for Analytics ====================

-- Most Popular Routes
CREATE VIEW IF NOT EXISTS popular_routes AS
SELECT 
    r.id,
    r.start_location,
    r.end_location,
    tm.name as transport_mode,
    COUNT(*) as usage_count,
    AVG(r.estimated_duration) as avg_duration,
    AVG(r.estimated_cost) as avg_cost
FROM routes r
JOIN transport_modes tm ON r.transport_mode_id = tm.id
GROUP BY r.id, r.start_location, r.end_location, tm.name
ORDER BY usage_count DESC;

-- User Statistics
CREATE VIEW IF NOT EXISTS user_statistics AS
SELECT 
    u.id,
    u.username,
    COUNT(r.id) as total_routes,
    SUM(r.estimated_cost) as total_cost,
    AVG(r.distance) as avg_distance
FROM users u
LEFT JOIN routes r ON u.id = r.user_id
GROUP BY u.id, u.username;

-- ==================== Create Indexes for Performance ====================

-- Performance indexes
CREATE INDEX idx_routes_user_date ON routes(user_id, created_at DESC);
CREATE INDEX idx_travel_history_user_date ON travel_history(user_id, start_time DESC);
CREATE INDEX idx_stations_type_location ON stations(station_type, latitude, longitude);
