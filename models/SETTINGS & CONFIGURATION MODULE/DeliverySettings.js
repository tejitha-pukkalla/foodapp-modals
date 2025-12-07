const mongoose = require('mongoose');

const deliverySettingsSchema = new mongoose.Schema({
  // ============================================
  // DELIVERY DISTANCE & RADIUS
  // ============================================
  distance: {
    maxDeliveryDistance: {
      type: Number,
      required: true,
      default: 10, // km
      min: 1,
      max: 50
    },
    minDeliveryDistance: {
      type: Number,
      default: 0.5, // km
      min: 0
    },
    distanceUnit: {
      type: String,
      enum: ['km', 'miles'],
      default: 'km'
    }
  },

  // ============================================
  // DELIVERY FEE STRUCTURE
  // ============================================
  deliveryFee: {
    calculationMethod: {
      type: String,
      enum: ['Distance-based', 'Fixed', 'Hybrid'],
      default: 'Distance-based'
    },
    baseFee: {
      type: Number,
      required: true,
      default: 30, // ₹30 for 0-3km
      min: 0
    },
    baseDistanceKm: {
      type: Number,
      default: 3, // Base fee applies up to 3km
      min: 0
    },
    additionalFeePerKm: {
      type: Number,
      default: 5, // ₹5 per km beyond base distance
      min: 0
    },
    freeDeliveryThreshold: {
      type: Number,
      default: 300, // Free delivery for orders above ₹300
      min: 0
    },
    minimumDeliveryFee: {
      type: Number,
      default: 20,
      min: 0
    },
    maximumDeliveryFee: {
      type: Number,
      default: 100,
      min: 0
    }
  },

  // ============================================
  // DELIVERY FEE SPLIT
  // ============================================
  feeSplit: {
    platformShare: {
      type: Number,
      required: true,
      default: 5, // ₹5
      min: 0
    },
    platformSharePercentage: {
      type: Number,
      default: 12.5, // 12.5%
      min: 0,
      max: 100
    }
    // partnerShare is auto-calculated: deliveryFee - platformShare
  },

  // ============================================
  // SURGE PRICING
  // ============================================
  surgePricing: {
    enabled: {
      type: Boolean,
      default: true
    },
    multiplier: {
      type: Number,
      default: 1.5,
      min: 1,
      max: 5
    },
    autoTriggers: {
      highOrderVolume: {
        enabled: { type: Boolean, default: true },
        threshold: { type: Number, default: 50 } // orders per hour
      },
      lowPartnerAvailability: {
        enabled: { type: Boolean, default: true },
        threshold: { type: Number, default: 5 } // available partners
      },
      highWaitTime: {
        enabled: { type: Boolean, default: true },
        threshold: { type: Number, default: 30 } // minutes
      }
    },
    manualSurgeAreas: [{
      areaName: { type: String, required: true },
      pincode: { type: String },
      isActive: { type: Boolean, default: true },
      activatedAt: { type: Date, default: Date.now },
      activatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
      }
    }]
  },

  // ============================================
  // PARTNER ASSIGNMENT RULES
  // ============================================
  partnerAssignment: {
    algorithm: {
      type: String,
      enum: ['Smart Matching', 'Nearest First', 'Highest Rated', 'Round Robin'],
      default: 'Smart Matching'
    },
    matchingRadius: {
      type: Number,
      default: 5, // km from restaurant
      min: 1
    },
    requestTimeout: {
      type: Number,
      default: 60, // seconds
      min: 30,
      max: 300
    },
    maxRequestAttempts: {
      type: Number,
      default: 3, // Send to top 3 simultaneously
      min: 1,
      max: 10
    },
    autoAssign: {
      type: Boolean,
      default: false // If true, auto-assign to nearest partner
    },
    batchDelivery: {
      enabled: { type: Boolean, default: true },
      maxOrdersPerBatch: { type: Number, default: 3 },
      maxDeviationKm: { type: Number, default: 2 }
    }
  },

  // ============================================
  // DELIVERY TIME ESTIMATION
  // ============================================
  timeEstimation: {
    averagePrepTime: {
      type: Number,
      default: 20, // minutes
      min: 5
    },
    averageDeliverySpeed: {
      type: Number,
      default: 20, // km/hr
      min: 10
    },
    bufferTime: {
      type: Number,
      default: 10, // minutes (safety buffer)
      min: 0
    }
  },

  // ============================================
  // PARTNER INCENTIVES
  // ============================================
  partnerIncentives: {
    peakHourBonus: {
      enabled: { type: Boolean, default: true },
      amount: { type: Number, default: 10 }, // ₹10 extra per delivery
      hours: [{
        startTime: { type: String }, // "12:00"
        endTime: { type: String }    // "14:00"
      }]
    },
    longDistanceBonus: {
      enabled: { type: Boolean, default: true },
      threshold: { type: Number, default: 7 }, // km
      bonusPerKm: { type: Number, default: 3 } // ₹3 per km beyond threshold
    },
    nightShiftBonus: {
      enabled: { type: Boolean, default: true },
      amount: { type: Number, default: 20 },
      startTime: { type: String, default: "22:00" },
      endTime: { type: String, default: "06:00" }
    }
  },

  // ============================================
  // DELIVERY ZONES
  // ============================================
  deliveryZones: [{
    zoneName: {
      type: String,
      required: true,
      trim: true
    },
    pincodes: [{
      type: String
    }],
    polygon: {
      type: {
        type: String,
        enum: ['Polygon'],
        default: 'Polygon'
      },
      coordinates: [[[ Number ]]] // GeoJSON format
    },
    isActive: {
      type: Boolean,
      default: true
    },
    customDeliveryFee: {
      type: Number,
      default: null
    },
    customMaxDistance: {
      type: Number,
      default: null
    }
  }],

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
deliverySettingsSchema.index({ 'deliveryZones.pincodes': 1 });
deliverySettingsSchema.index({ 'surgePricing.manualSurgeAreas.pincode': 1 });

// ============================================
// METHODS
// ============================================

// Calculate delivery fee based on distance and order value
deliverySettingsSchema.methods.calculateDeliveryFee = function(distance, orderValue) {
  const { calculationMethod, baseFee, baseDistanceKm, additionalFeePerKm, 
          freeDeliveryThreshold, minimumDeliveryFee, maximumDeliveryFee } = this.deliveryFee;

  // Check free delivery threshold
  if (orderValue >= freeDeliveryThreshold) {
    return 0;
  }

  let fee = 0;

  if (calculationMethod === 'Fixed') {
    fee = baseFee;
  } else if (calculationMethod === 'Distance-based') {
    if (distance <= baseDistanceKm) {
      fee = baseFee;
    } else {
      const extraDistance = distance - baseDistanceKm;
      fee = baseFee + (extraDistance * additionalFeePerKm);
    }
  } else if (calculationMethod === 'Hybrid') {
    // Custom hybrid logic
    fee = baseFee + (distance * additionalFeePerKm * 0.5);
  }

  // Apply min/max limits
  if (fee < minimumDeliveryFee) fee = minimumDeliveryFee;
  if (fee > maximumDeliveryFee) fee = maximumDeliveryFee;

  return Math.round(fee);
};

// Check if surge is active in area
deliverySettingsSchema.methods.isSurgeActive = function(pincode) {
  if (!this.surgePricing.enabled) return false;
  
  return this.surgePricing.manualSurgeAreas.some(
    area => area.isActive && area.pincode === pincode
  );
};

// Activate surge in area
deliverySettingsSchema.methods.activateSurge = async function(areaData, adminId) {
  areaData.activatedBy = adminId;
  areaData.activatedAt = new Date();
  this.surgePricing.manualSurgeAreas.push(areaData);
  await this.save();
  return this;
};

// Deactivate surge in area
deliverySettingsSchema.methods.deactivateSurge = async function(pincode) {
  const area = this.surgePricing.manualSurgeAreas.find(a => a.pincode === pincode);
  if (area) {
    area.isActive = false;
  }
  await this.save();
  return this;
};

// Estimate delivery time
deliverySettingsSchema.methods.estimateDeliveryTime = function(distance) {
  const { averagePrepTime, averageDeliverySpeed, bufferTime } = this.timeEstimation;
  
  const travelTime = (distance / averageDeliverySpeed) * 60; // Convert to minutes
  const totalTime = averagePrepTime + travelTime + bufferTime;
  
  return Math.round(totalTime);
};

// ============================================
// STATICS
// ============================================

// Get delivery settings (singleton)
deliverySettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Find zone by pincode
deliverySettingsSchema.statics.findZoneByPincode = async function(pincode) {
  const settings = await this.getSettings();
  return settings.deliveryZones.find(
    zone => zone.isActive && zone.pincodes.includes(pincode)
  );
};

const DeliverySettings = mongoose.model('DeliverySettings', deliverySettingsSchema);
module.exports = DeliverySettings;