"""
Location-Based Multimodal Transport Intelligence System
Backend Flask Application
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os
from dotenv import load_dotenv
import logging

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Database configuration - Use SQLite for demo (no MySQL needed!)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///transport_demo.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
db = SQLAlchemy(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ==================== Database Models ====================

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    routes = db.relationship('Route', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'created_at': self.created_at.isoformat()
        }


class TransportMode(db.Model):
    __tablename__ = 'transport_modes'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)  # bus, metro, taxi, bike, walk
    description = db.Column(db.String(255))
    average_speed = db.Column(db.Float)  # in km/h
    cost_per_km = db.Column(db.Float)
    
    routes = db.relationship('Route', backref='transport_mode', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'average_speed': self.average_speed,
            'cost_per_km': self.cost_per_km
        }


class Station(db.Model):
    __tablename__ = 'stations'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    station_type = db.Column(db.String(50))  # bus_stop, metro, taxi_stand, etc.
    capacity = db.Column(db.Integer)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'station_type': self.station_type,
            'capacity': self.capacity
        }


class Route(db.Model):
    __tablename__ = 'routes'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    transport_mode_id = db.Column(db.Integer, db.ForeignKey('transport_modes.id'), nullable=False)
    start_location = db.Column(db.String(255), nullable=False)
    end_location = db.Column(db.String(255), nullable=False)
    start_lat = db.Column(db.Float, nullable=False)
    start_lng = db.Column(db.Float, nullable=False)
    end_lat = db.Column(db.Float, nullable=False)
    end_lng = db.Column(db.Float, nullable=False)
    distance = db.Column(db.Float)  # in km
    estimated_duration = db.Column(db.Integer)  # in minutes
    estimated_cost = db.Column(db.Float)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'transport_mode': self.transport_mode.to_dict() if self.transport_mode else None,
            'start_location': self.start_location,
            'end_location': self.end_location,
            'start_lat': self.start_lat,
            'start_lng': self.start_lng,
            'end_lat': self.end_lat,
            'end_lng': self.end_lng,
            'distance': self.distance,
            'estimated_duration': self.estimated_duration,
            'estimated_cost': self.estimated_cost,
            'created_at': self.created_at.isoformat()
        }


# ==================== API Routes ====================

# Health check
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()})


# ==================== User Routes ====================

@app.route('/api/users', methods=['POST'])
def create_user():
    """Create a new user"""
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing required fields'}), 400
    
    try:
        user = User(
            username=data['username'],
            email=data['email'],
            password=data['password']  # In production, hash the password
        )
        db.session.add(user)
        db.session.commit()
        return jsonify(user.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400


@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """Get user by ID"""
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify(user.to_dict())


# ==================== Transport Mode Routes ====================

@app.route('/api/transport-modes', methods=['GET'])
def get_transport_modes():
    """Get all available transport modes"""
    modes = TransportMode.query.all()
    return jsonify([mode.to_dict() for mode in modes])


@app.route('/api/transport-modes', methods=['POST'])
def create_transport_mode():
    """Create a new transport mode"""
    data = request.get_json()
    
    try:
        mode = TransportMode(
            name=data['name'],
            description=data.get('description'),
            average_speed=data.get('average_speed'),
            cost_per_km=data.get('cost_per_km')
        )
        db.session.add(mode)
        db.session.commit()
        return jsonify(mode.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400


# ==================== Station Routes ====================

@app.route('/api/stations', methods=['GET'])
def get_stations():
    """Get all stations with optional filtering"""
    station_type = request.args.get('type')
    
    if station_type:
        stations = Station.query.filter_by(station_type=station_type).all()
    else:
        stations = Station.query.all()
    
    return jsonify([station.to_dict() for station in stations])


@app.route('/api/stations/nearby', methods=['GET'])
def get_nearby_stations():
    """Get stations nearby a location"""
    lat = request.args.get('lat', type=float)
    lng = request.args.get('lng', type=float)
    radius = request.args.get('radius', 5, type=float)  # in km
    
    if not lat or not lng:
        return jsonify({'error': 'Latitude and longitude required'}), 400
    
    # Simple distance calculation (Haversine formula simplified)
    from math import radians, sin, cos, sqrt, atan2
    
    stations = Station.query.all()
    nearby = []
    
    for station in stations:
        # Haversine formula
        lat1, lon1 = radians(lat), radians(lng)
        lat2, lon2 = radians(station.latitude), radians(station.longitude)
        
        dlat = lat2 - lat1
        dlon = lon2 - lon1
        a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
        c = 2 * atan2(sqrt(a), sqrt(1-a))
        distance = 6371 * c  # Earth radius in km
        
        if distance <= radius:
            station_data = station.to_dict()
            station_data['distance'] = round(distance, 2)
            nearby.append(station_data)
    
    return jsonify(nearby)


@app.route('/api/stations', methods=['POST'])
def create_station():
    """Create a new station"""
    data = request.get_json()
    
    try:
        station = Station(
            name=data['name'],
            latitude=data['latitude'],
            longitude=data['longitude'],
            station_type=data.get('station_type'),
            capacity=data.get('capacity')
        )
        db.session.add(station)
        db.session.commit()
        return jsonify(station.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400


# ==================== Route Optimization Routes ====================

@app.route('/api/routes/calculate', methods=['POST'])
def calculate_route():
    """Calculate optimal route with selected transport mode"""
    data = request.get_json()
    
    required_fields = ['user_id', 'start_lat', 'start_lng', 'end_lat', 'end_lng', 'transport_mode_id']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    try:
        # Calculate distance using Haversine formula
        from math import radians, sin, cos, sqrt, atan2
        
        lat1, lon1 = radians(data['start_lat']), radians(data['start_lng'])
        lat2, lon2 = radians(data['end_lat']), radians(data['end_lng'])
        
        dlat = lat2 - lat1
        dlon = lon2 - lon1
        a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
        c = 2 * atan2(sqrt(a), sqrt(1-a))
        distance = 6371 * c  # km
        
        transport_mode = TransportMode.query.get(data['transport_mode_id'])
        if not transport_mode:
            return jsonify({'error': 'Transport mode not found'}), 404
        
        # Calculate time and cost
        estimated_duration = int((distance / transport_mode.average_speed) * 60) if transport_mode.average_speed else 30
        estimated_cost = distance * transport_mode.cost_per_km if transport_mode.cost_per_km else 0
        
        route = Route(
            user_id=data['user_id'],
            transport_mode_id=data['transport_mode_id'],
            start_location=data.get('start_location', 'Start'),
            end_location=data.get('end_location', 'End'),
            start_lat=data['start_lat'],
            start_lng=data['start_lng'],
            end_lat=data['end_lat'],
            end_lng=data['end_lng'],
            distance=round(distance, 2),
            estimated_duration=estimated_duration,
            estimated_cost=round(estimated_cost, 2)
        )
        
        db.session.add(route)
        db.session.commit()
        
        return jsonify(route.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 400


@app.route('/api/routes/user/<int:user_id>', methods=['GET'])
def get_user_routes(user_id):
    """Get all routes for a user"""
    routes = Route.query.filter_by(user_id=user_id).all()
    return jsonify([route.to_dict() for route in routes])


@app.route('/api/routes/compare', methods=['POST'])
def compare_routes():
    """Compare different transport modes for the same route"""
    data = request.get_json()
    
    required_fields = ['start_lat', 'start_lng', 'end_lat', 'end_lng']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    try:
        from math import radians, sin, cos, sqrt, atan2
        
        lat1, lon1 = radians(data['start_lat']), radians(data['start_lng'])
        lat2, lon2 = radians(data['end_lat']), radians(data['end_lng'])
        
        dlat = lat2 - lat1
        dlon = lon2 - lon1
        a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
        c = 2 * atan2(sqrt(a), sqrt(1-a))
        distance = 6371 * c
        
        transport_modes = TransportMode.query.all()
        comparisons = []
        
        for mode in transport_modes:
            duration = int((distance / mode.average_speed) * 60) if mode.average_speed else 30
            cost = distance * mode.cost_per_km if mode.cost_per_km else 0
            
            comparisons.append({
                'transport_mode': mode.to_dict(),
                'distance': round(distance, 2),
                'estimated_duration': duration,
                'estimated_cost': round(cost, 2)
            })
        
        return jsonify(comparisons)
    except Exception as e:
        return jsonify({'error': str(e)}), 400


# ==================== Error Handlers ====================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404


@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
