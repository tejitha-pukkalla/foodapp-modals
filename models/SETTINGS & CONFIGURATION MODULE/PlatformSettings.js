const mongoose = require('mongoose');

const platformSettingsSchema = new mongoose.Schema({
  // ============================================
  // GENERAL SETTINGS
  // ============================================
  general: {
    platformName: {
      type: String,
      required: [true, 'Platform name is required'],
      trim: true,
      maxlength: 100,
      default: 'FoodExpress'
    },
    platformDescription: {
      type: String,
      maxlength: 500,
      default: 'Your favorite food delivery platform'
    },
    platformLogo: {
      type: String,
      default: null
    },
    platformFavicon: {
      type: String,
      default: null
    },
    supportEmail: {
      type: String,
      required: [true, 'Support email is required'],
      lowercase: true,
      trim: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
    },
    supportPhone: {
      type: String,
      required: [true, 'Support phone is required'],
      match: [/^[+]?[0-9\s-()]+$/, 'Please enter a valid phone number']
    },
    supportWhatsApp: {
      type: String,
      default: null
    },
    websiteUrl: {
      type: String,
      default: null
    },
    socialMedia: {
      facebook: { type: String, default: null },
      twitter: { type: String, default: null },
      instagram: { type: String, default: null },
      linkedin: { type: String, default: null },
      youtube: { type: String, default: null }
    }
  },

  // ============================================
  // REGIONAL SETTINGS
  // ============================================
  regional: {
    defaultCountry: {
      type: String,
      default: 'India',
      required: true
    },
    defaultCurrency: {
      code: {
        type: String,
        default: 'INR',
        required: true
      },
      symbol: {
        type: String,
        default: '₹',
        required: true
      }
    },
    supportedLanguages: [{
      code: {
        type: String,
        required: true,
        enum: ['en', 'hi', 'te', 'ta', 'kn', 'ml', 'bn', 'mr']
      },
      name: {
        type: String,
        required: true
      },
      isDefault: {
        type: Boolean,
        default: false
      }
    }],
    timeZone: {
      type: String,
      default: 'Asia/Kolkata',
      required: true
    },
    dateFormat: {
      type: String,
      enum: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
      default: 'DD/MM/YYYY'
    },
    timeFormat: {
      type: String,
      enum: ['12-hour', '24-hour'],
      default: '12-hour'
    }
  },

  // ============================================
  // OPERATING HOURS
  // ============================================
  operatingHours: {
    is24x7: {
      type: Boolean,
      default: true
    },
    customHours: {
      monday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      tuesday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      wednesday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      thursday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      friday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      saturday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      },
      sunday: { 
        isOpen: { type: Boolean, default: true },
        openTime: { type: String, default: '00:00' },
        closeTime: { type: String, default: '23:59' }
      }
    }
  },

  // ============================================
  // PLATFORM STATUS
  // ============================================
  platformStatus: {
    status: {
      type: String,
      enum: ['Active', 'Maintenance', 'Coming Soon'],
      default: 'Active'
    },
    maintenanceMessage: {
      type: String,
      maxlength: 500,
      default: 'We are currently under maintenance. We\'ll be back soon!'
    },
    maintenanceStartTime: {
      type: Date,
      default: null
    },
    maintenanceEndTime: {
      type: Date,
      default: null
    },
    whitelistedIPs: [{
      type: String
    }]
  },

  // ============================================
  // SEO SETTINGS
  // ============================================
  seo: {
    metaTitle: {
      type: String,
      maxlength: 60,
      default: 'FoodExpress - Food Delivery'
    },
    metaDescription: {
      type: String,
      maxlength: 160,
      default: 'Order food online from your favorite restaurants'
    },
    metaKeywords: [{
      type: String
    }],
    ogImage: {
      type: String,
      default: null
    }
  },

  // ============================================
  // APP SETTINGS
  // ============================================
  app: {
    android: {
      minVersion: { type: String, default: '1.0.0' },
      latestVersion: { type: String, default: '1.0.0' },
      forceUpdate: { type: Boolean, default: false },
      playStoreUrl: { type: String, default: null }
    },
    ios: {
      minVersion: { type: String, default: '1.0.0' },
      latestVersion: { type: String, default: '1.0.0' },
      forceUpdate: { type: Boolean, default: false },
      appStoreUrl: { type: String, default: null }
    }
  },

  // ============================================
  // METADATA
  // ============================================
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  lastUpdatedAt: {
    type: Date,
    default: Date.now
  }

}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
platformSettingsSchema.index({ 'platformStatus.status': 1 });

// ============================================
// METHODS
// ============================================

// Enable maintenance mode
platformSettingsSchema.methods.enableMaintenance = async function(message, startTime, endTime, adminId) {
  this.platformStatus.status = 'Maintenance';
  this.platformStatus.maintenanceMessage = message;
  this.platformStatus.maintenanceStartTime = startTime;
  this.platformStatus.maintenanceEndTime = endTime;
  this.lastUpdatedBy = adminId;
  this.lastUpdatedAt = new Date();
  await this.save();
  return this;
};

// Disable maintenance mode
platformSettingsSchema.methods.disableMaintenance = async function(adminId) {
  this.platformStatus.status = 'Active';
  this.platformStatus.maintenanceMessage = null;
  this.platformStatus.maintenanceStartTime = null;
  this.platformStatus.maintenanceEndTime = null;
  this.lastUpdatedBy = adminId;
  this.lastUpdatedAt = new Date();
  await this.save();
  return this;
};

// Check if platform is in maintenance
platformSettingsSchema.methods.isInMaintenance = function() {
  return this.platformStatus.status === 'Maintenance';
};

// Check if IP is whitelisted
platformSettingsSchema.methods.isIPWhitelisted = function(ip) {
  return this.platformStatus.whitelistedIPs.includes(ip);
};

// ============================================
// STATICS
// ============================================

// Get platform settings (singleton)
platformSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const PlatformSettings = mongoose.model('PlatformSettings', platformSettingsSchema);
module.exports = PlatformSettings;