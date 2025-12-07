const mongoose = require('mongoose');

const mapSettingsSchema = new mongoose.Schema({
  // ============================================
  // MAP SERVICE PROVIDER
  // ============================================
  provider: {
    type: String,
    enum: ['Google Maps', 'Mapbox', 'OpenStreetMap', 'Here Maps'],
    default: 'Google Maps'
  },

  // ============================================
  // GOOGLE MAPS CONFIGURATION
  // ============================================
  googleMaps: {
    apiKey: {
      type: String,
      default: null
    },
    enabledApis: {
      mapsJavascript: { type: Boolean, default: true },
      geocoding: { type: Boolean, default: true },
      places: { type: Boolean, default: true },
      directions: { type: Boolean, default: true },
      distanceMatrix: { type: Boolean, default: true },
      geolocation: { type: Boolean, default: true },
      staticMaps: { type: Boolean, default: false }
    },
    restrictions: {
      country: { type: String, default: 'IN' }, // Restrict to India
      region: { type: String, default: null }
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    },
    usage: {
      requestsToday: { type: Number, default: 0 },
      dailyLimit: { type: Number, default: 25000 },
      estimatedCostToday: { type: Number, default: 0 },
      monthlyBudget: { type: Number, default: 150 }
    },
    lastResetDate: {
      type: Date,
      default: Date.now
    }
  },

  // ============================================
  // MAPBOX CONFIGURATION
  // ============================================
  mapbox: {
    accessToken: {
      type: String,
      default: null
    },
    styleUrl: {
      type: String,
      default: 'mapbox://styles/mapbox/streets-v11'
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    }
  },

  // ============================================
  // DEFAULT LOCATION (PLATFORM CENTER)
  // ============================================
  defaultLocation: {
    city: {
      type: String,
      default: 'Hyderabad',
      required: true
    },
    state: {
      type: String,
      default: 'Telangana',
      required: true
    },
    country: {
      type: String,
      default: 'India',
      required: true
    },
    coordinates: {
      latitude: {
        type: Number,
        default: 17.4326,
        required: true,
        min: -90,
        max: 90
      },
      longitude: {
        type: Number,
        default: 78.4071,
        required: true,
        min: -180,
        max: 180
      }
    },
    zoomLevel: {
      type: Number,
      default: 12,
      min: 1,
      max: 20
    }
  },

  // ============================================
  // SERVICE AREAS
  // ============================================
  serviceAreas: {
    restrictToAreas: {
      type: Boolean,
      default: true
    },
    areas: [{
      areaName: {
        type: String,
        required: true,
        trim: true
      },
      pincode: {
        type: String,
        required: true
      },
      center: {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true }
      },
      radiusKm: {
        type: Number,
        default: 5,
        min: 1,
        max: 20
      },
      polygon: {
        type: {
          type: String,
          enum: ['Polygon'],
          default: 'Polygon'
        },
        coordinates: [[[ Number ]]]
      },
      isActive: {
        type: Boolean,
        default: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }]
  },

  // ============================================
  // LOCATION ACCURACY SETTINGS
  // ============================================
  locationAccuracy: {
    minimumGpsAccuracy: {
      type: Number,
      default: 50, // meters
      min: 10,
      max: 1000
    },
    autoDetectLocation: {
      type: Boolean,
      default: true
    },
    fallbackBehavior: {
      type: String,
      enum: ['Use Default Center', 'Use IP-based Location', 'Ask User'],
      default: 'Use Default Center'
    },
    enableHighAccuracy: {
      type: Boolean,
      default: true
    },
    timeout: {
      type: Number,
      default: 10000, // milliseconds
      min: 1000
    },
    maximumAge: {
      type: Number,
      default: 0 // milliseconds
    }
  },

  // ============================================
  // MAP DISPLAY SETTINGS
  // ============================================
  display: {
    theme: {
      type: String,
      enum: ['Default', 'Dark', 'Light', 'Satellite', 'Terrain'],
      default: 'Default'
    },
    showTraffic: {
      type: Boolean,
      default: true
    },
    showTransit: {
      type: Boolean,
      default: false
    },
    showRestaurantMarkers: {
      type: Boolean,
      default: true
    },
    markerIcon: {
      restaurant: { type: String, default: '/icons/restaurant-marker.png' },
      deliveryPartner: { type: String, default: '/icons/partner-marker.png' },
      customer: { type: String, default: '/icons/customer-marker.png' }
    },
    clusterMarkers: {
      enabled: { type: Boolean, default: true },
      minimumClusterSize: { type: Number, default: 2 }
    }
  },

  // ============================================
  // ROUTING SETTINGS
  // ============================================
  routing: {
    routingMode: {
      type: String,
      enum: ['Driving', 'Two-Wheeler', 'Walking', 'Bicycle'],
      default: 'Two-Wheeler'
    },
    avoidTolls: {
      type: Boolean,
      default: false
    },
    avoidHighways: {
      type: Boolean,
      default: false
    },
    avoidFerries: {
      type: Boolean,
      default: true
    },
    optimizeRoute: {
      type: Boolean,
      default: true
    },
    alternativeRoutes: {
      type: Boolean,
      default: true
    }
  },

  // ============================================
  // DISTANCE CALCULATION
  // ============================================
  distanceCalculation: {
    method: {
      type: String,
      enum: ['Straight Line', 'Road Distance', 'Driving Time'],
      default: 'Road Distance'
    },
    unit: {
      type: String,
      enum: ['km', 'miles'],
      default: 'km'
    },
    roundTo: {
      type: Number,
      default: 1, // Round to 1 decimal place
      min: 0,
      max: 2
    }
  },

  // ============================================
  // GEOCODING SETTINGS
  // ============================================
  geocoding: {
    enableReverseGeocoding: {
      type: Boolean,
      default: true
    },
    enableAutocomplete: {
      type: Boolean,
      default: true
    },
    autocompleteMinChars: {
      type: Number,
      default: 3,
      min: 1
    },
    preferredLanguage: {
      type: String,
      default: 'en'
    },
    cacheResults: {
      type: Boolean,
      default: true
    },
    cacheDuration: {
      type: Number,
      default: 86400 // 24 hours in seconds
    }
  },

  // ============================================
  // GEOFENCING
  // ============================================
  geofencing: {
    enabled: {
      type: Boolean,
      default: false
    },
    zones: [{
      zoneName: { type: String, required: true },
      center: {
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true }
      },
      radiusMeters: { type: Number, default: 1000 },
      type: {
        type: String,
        enum: ['Delivery Zone', 'Restricted Zone', 'High Demand Zone', 'Surge Zone'],
        default: 'Delivery Zone'
      },
      isActive: { type: Boolean, default: true }
    }]
  },

  // ============================================
  // TRACKING SETTINGS
  // ============================================
  tracking: {
    enableLiveTracking: {
      type: Boolean,
      default: true
    },
    updateIntervalSeconds: {
      type: Number,
      default: 10,
      min: 5,
      max: 60
    },
    showPartnerLocation: {
      type: Boolean,
      default: true
    },
    showEstimatedPath: {
      type: Boolean,
      default: true
    },
    showETAUpdates: {
      type: Boolean,
      default: true
    },
    trackingAccuracy: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'High'
    }
  },

  // ============================================
  // PRIVACY & SECURITY
  // ============================================
  privacy: {
    maskExactLocation: {
      type: Boolean,
      default: false
    },
    showApproximateLocation: {
      type: Boolean,
      default: false
    },
    approximationRadius: {
      type: Number,
      default: 50 // meters
    },
    storeLocationHistory: {
      type: Boolean,
      default: true
    },
    locationHistoryDays: {
      type: Number,
      default: 90
    }
  },

  // ============================================
  // COST TRACKING
  // ============================================
  costTracking: {
    trackApiCosts: {
      type: Boolean,
      default: true
    },
    costs: {
      mapsLoad: { type: Number, default: 0.007 }, // $0.007 per load
      geocoding: { type: Number, default: 0.005 },
      directions: { type: Number, default: 0.005 },
      distanceMatrix: { type: Number, default: 0.005 },
      places: { type: Number, default: 0.017 }
    }
  },

  // ============================================
  // METADATA
  // ============================================
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  }

}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
mapSettingsSchema.index({ 'serviceAreas.areas.pincode': 1 });
mapSettingsSchema.index({ 'serviceAreas.areas.isActive': 1 });
mapSettingsSchema.index({ 'geofencing.zones.isActive': 1 });

// ============================================
// METHODS
// ============================================

// Calculate distance between two coordinates
mapSettingsSchema.methods.calculateDistance = function(lat1, lon1, lat2, lon2) {
  const R = this.distanceCalculation.unit === 'km' ? 6371 : 3959; // Earth radius
  const dLat = this.toRad(lat2 - lat1);
  const dLon = this.toRad(lon2 - lon1);
  
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return parseFloat(distance.toFixed(this.distanceCalculation.roundTo));
};

// Helper: Convert degrees to radians
mapSettingsSchema.methods.toRad = function(degrees) {
  return degrees * (Math.PI / 180);
};

// Check if location is within service area
mapSettingsSchema.methods.isLocationInServiceArea = function(lat, lon) {
  if (!this.serviceAreas.restrictToAreas) return true;
  
  for (const area of this.serviceAreas.areas) {
    if (!area.isActive) continue;
    
    const distance = this.calculateDistance(
      lat, lon,
      area.center.latitude,
      area.center.longitude
    );
    
    if (distance <= area.radiusKm) {
      return { inArea: true, area: area };
    }
  }
  
  return { inArea: false, area: null };
};

// Get service area by pincode
mapSettingsSchema.methods.getAreaByPincode = function(pincode) {
  return this.serviceAreas.areas.find(
    area => area.isActive && area.pincode === pincode
  );
};

// Add service area
mapSettingsSchema.methods.addServiceArea = async function(areaData, adminId) {
  this.serviceAreas.areas.push(areaData);
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Remove service area
mapSettingsSchema.methods.removeServiceArea = async function(areaId, adminId) {
  this.serviceAreas.areas = this.serviceAreas.areas.filter(
    area => area._id.toString() !== areaId.toString()
  );
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Check and reset daily usage
mapSettingsSchema.methods.checkAndResetDailyUsage = function() {
  const now = new Date();
  const lastReset = new Date(this.googleMaps.lastResetDate);
  
  if (now.getDate() !== lastReset.getDate() || 
      now.getMonth() !== lastReset.getMonth() || 
      now.getFullYear() !== lastReset.getFullYear()) {
    
    this.googleMaps.usage.requestsToday = 0;
    this.googleMaps.usage.estimatedCostToday = 0;
    this.googleMaps.lastResetDate = now;
  }
};

// Track API usage
mapSettingsSchema.methods.trackApiUsage = async function(apiType) {
  if (!this.costTracking.trackApiCosts) return;
  
  this.checkAndResetDailyUsage();
  
  this.googleMaps.usage.requestsToday += 1;
  
  const cost = this.costTracking.costs[apiType] || 0;
  this.googleMaps.usage.estimatedCostToday += cost;
  
  await this.save();
};

// Test map connection
mapSettingsSchema.methods.testConnection = async function(adminId) {
  try {
    // Mock test - In real implementation, call actual API
    if (this.provider === 'Google Maps') {
      this.googleMaps.isConnected = true;
      this.googleMaps.lastTested = new Date();
    } else if (this.provider === 'Mapbox') {
      this.mapbox.isConnected = true;
      this.mapbox.lastTested = new Date();
    }
    
    this.lastUpdatedBy = adminId;
    await this.save();
    
    return { success: true, message: `${this.provider} connection successful` };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// STATICS
// ============================================

// Get map settings (singleton)
mapSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Find nearest service area
mapSettingsSchema.statics.findNearestArea = async function(lat, lon) {
  const settings = await this.getSettings();
  let nearestArea = null;
  let minDistance = Infinity;
  
  for (const area of settings.serviceAreas.areas) {
    if (!area.isActive) continue;
    
    const distance = settings.calculateDistance(
      lat, lon,
      area.center.latitude,
      area.center.longitude
    );
    
    if (distance < minDistance) {
      minDistance = distance;
      nearestArea = area;
    }
  }
  
  return { area: nearestArea, distance: minDistance };
};

const MapSettings = mongoose.model('MapSettings', mapSettingsSchema);
module.exports = MapSettings;