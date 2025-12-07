const mongoose = require('mongoose');

const commissionSettingsSchema = new mongoose.Schema({
  // ============================================
  // DEFAULT COMMISSION
  // ============================================
  default: {
    type: {
      type: String,
      enum: ['Percentage', 'Fixed'],
      default: 'Percentage'
    },
    value: {
      type: Number,
      required: true,
      min: 0,
      default: 8 // 8%
    },
    minAmount: {
      type: Number,
      default: null, // Min ₹10
      min: 0
    },
    maxAmount: {
      type: Number,
      default: null, // Max ₹500
      min: 0
    }
  },

  // ============================================
  // CATEGORY-BASED COMMISSION
  // ============================================
  categoryRates: [{
    categoryName: {
      type: String,
      required: true,
      trim: true
    },
    type: {
      type: String,
      enum: ['Percentage', 'Fixed'],
      default: 'Percentage'
    },
    value: {
      type: Number,
      required: true,
      min: 0
    },
    minAmount: {
      type: Number,
      default: null,
      min: 0
    },
    maxAmount: {
      type: Number,
      default: null,
      min: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],

  // ============================================
  // TIME-BASED COMMISSION (PEAK HOURS)
  // ============================================
  timeBased: {
    enabled: {
      type: Boolean,
      default: false
    },
    peakHourMultiplier: {
      type: Number,
      default: 1.5,
      min: 1,
      max: 3
    },
    peakHours: {
      weekdays: [{
        startTime: { type: String, required: true }, // "12:00"
        endTime: { type: String, required: true }    // "14:00"
      }],
      weekends: [{
        startTime: { type: String, required: true },
        endTime: { type: String, required: true }
      }]
    }
  },

  // ============================================
  // SPECIAL RATES
  // ============================================
  specialRates: {
    premiumRestaurants: {
      enabled: { type: Boolean, default: false },
      value: { type: Number, default: 5, min: 0 }
    },
    newRestaurants: {
      enabled: { type: Boolean, default: false },
      value: { type: Number, default: 4, min: 0 },
      durationDays: { type: Number, default: 30 }
    },
    highVolumeRestaurants: {
      enabled: { type: Boolean, default: false },
      minOrdersPerMonth: { type: Number, default: 1000 },
      value: { type: Number, default: 6, min: 0 }
    }
  },

  // ============================================
  // CUSTOM RESTAURANT RATES
  // ============================================
  customRestaurantRates: [{
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true
    },
    type: {
      type: String,
      enum: ['Percentage', 'Fixed'],
      default: 'Percentage'
    },
    value: {
      type: Number,
      required: true,
      min: 0
    },
    reason: {
      type: String,
      default: null
    },
    validFrom: {
      type: Date,
      default: Date.now
    },
    validUntil: {
      type: Date,
      default: null
    },
    isActive: {
      type: Boolean,
      default: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true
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
commissionSettingsSchema.index({ 'customRestaurantRates.restaurantId': 1 });

// ============================================
// METHODS
// ============================================

// Calculate commission for an order
commissionSettingsSchema.methods.calculateCommission = function(orderData) {
  const { restaurantId, categoryName, orderValue, orderTime } = orderData;
  
  let commissionRate = this.default.value;
  let commissionType = this.default.type;

  // 1. Check if restaurant has custom rate
  const customRate = this.customRestaurantRates.find(
    r => r.restaurantId.equals(restaurantId) && r.isActive &&
    (!r.validUntil || r.validUntil >= new Date())
  );
  
  if (customRate) {
    commissionRate = customRate.value;
    commissionType = customRate.type;
  }
  // 2. Check category-based rate
  else if (categoryName) {
    const categoryRate = this.categoryRates.find(
      c => c.categoryName === categoryName && c.isActive
    );
    if (categoryRate) {
      commissionRate = categoryRate.value;
      commissionType = categoryRate.type;
    }
  }

  // 3. Calculate base commission
  let commission = commissionType === 'Percentage' 
    ? (orderValue * commissionRate / 100)
    : commissionRate;

  // 4. Apply peak hour multiplier if enabled
  if (this.timeBased.enabled && orderTime) {
    const isPeakHour = this.isPeakHour(orderTime);
    if (isPeakHour) {
      commission *= this.timeBased.peakHourMultiplier;
    }
  }

  // 5. Apply min/max limits
  if (this.default.minAmount && commission < this.default.minAmount) {
    commission = this.default.minAmount;
  }
  if (this.default.maxAmount && commission > this.default.maxAmount) {
    commission = this.default.maxAmount;
  }

  return Math.round(commission * 100) / 100; // Round to 2 decimals
};

// Check if time is peak hour
commissionSettingsSchema.methods.isPeakHour = function(orderTime) {
  const date = new Date(orderTime);
  const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;

  const peakHours = isWeekend 
    ? this.timeBased.peakHours.weekends 
    : this.timeBased.peakHours.weekdays;

  return peakHours.some(slot => {
    return timeString >= slot.startTime && timeString <= slot.endTime;
  });
};

// Add category rate
commissionSettingsSchema.methods.addCategoryRate = function(categoryData) {
  this.categoryRates.push(categoryData);
  return this;
};

// Add custom restaurant rate
commissionSettingsSchema.methods.addCustomRate = function(rateData, adminId) {
  rateData.createdBy = adminId;
  this.customRestaurantRates.push(rateData);
  return this;
};

// ============================================
// STATICS
// ============================================

// Get commission settings (singleton)
commissionSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const CommissionSettings = mongoose.model('CommissionSettings', commissionSettingsSchema);
module.exports = CommissionSettings;