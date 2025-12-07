const mongoose = require('mongoose');

const featureToggleSchema = new mongoose.Schema({
  // ============================================
  // CUSTOMER APP FEATURES
  // ============================================
  customerFeatures: {
    ordering: {
      scheduleOrders: { type: Boolean, default: true },
      reorder: { type: Boolean, default: true },
      groupOrdering: { type: Boolean, default: true },
      tableBooking: { type: Boolean, default: true },
      curbsidePickup: { type: Boolean, default: false }
    },
    tracking: {
      liveOrderTracking: { type: Boolean, default: true },
      gpsTracking: { type: Boolean, default: true },
      etaUpdates: { type: Boolean, default: true }
    },
    social: {
      saveFavorites: { type: Boolean, default: true },
      rateAndReview: { type: Boolean, default: true },
      uploadFoodImages: { type: Boolean, default: true },
      shareOrders: { type: Boolean, default: false }
    },
    wallet: {
      platformWallet: { type: Boolean, default: true },
      loyaltyPoints: { type: Boolean, default: true },
      referralProgram: { type: Boolean, default: true },
      cashback: { type: Boolean, default: true }
    },
    communication: {
      chatWithRestaurant: { type: Boolean, default: true },
      chatWithPartner: { type: Boolean, default: true },
      callSupport: { type: Boolean, default: true },
      videoSupport: { type: Boolean, default: false }
    },
    special: {
      alcoholDelivery: { type: Boolean, default: false },
      prescriptionRequired: { type: Boolean, default: false },
      giftCards: { type: Boolean, default: false },
      subscriptions: { type: Boolean, default: false }
    }
  },

  // ============================================
  // RESTAURANT APP FEATURES
  // ============================================
  restaurantFeatures: {
    orderManagement: {
      acceptRejectOrders: { type: Boolean, default: true },
      autoAcceptOrders: { type: Boolean, default: false },
      pauseOnlineOrders: { type: Boolean, default: true },
      bulkOrderActions: { type: Boolean, default: true }
    },
    menuManagement: {
      updateMenuRealtime: { type: Boolean, default: true },
      markItemsOutOfStock: { type: Boolean, default: true },
      scheduledMenuChanges: { type: Boolean, default: true },
      bulkMenuUpload: { type: Boolean, default: true },
      menuVariants: { type: Boolean, default: true }
    },
    marketing: {
      offerManagement: { type: Boolean, default: true },
      happyHours: { type: Boolean, default: true },
      flashSales: { type: Boolean, default: true },
      pushNotifications: { type: Boolean, default: true }
    },
    analytics: {
      viewDashboard: { type: Boolean, default: true },
      salesReports: { type: Boolean, default: true },
      customerInsights: { type: Boolean, default: true },
      revenueForecasting: { type: Boolean, default: false }
    },
    financial: {
      viewEarnings: { type: Boolean, default: true },
      requestEarlyPayout: { type: Boolean, default: true },
      downloadInvoices: { type: Boolean, default: true },
      taxReports: { type: Boolean, default: true }
    },
    communication: {
      chatWithCustomers: { type: Boolean, default: true },
      broadcastMessages: { type: Boolean, default: false }
    }
  },

  // ============================================
  // DELIVERY PARTNER APP FEATURES
  // ============================================
  partnerFeatures: {
    deliveryManagement: {
      acceptRejectRequests: { type: Boolean, default: true },
      autoAcceptDeliveries: { type: Boolean, default: false },
      batchDelivery: { type: Boolean, default: true },
      priorityDeliveries: { type: Boolean, default: true }
    },
    navigation: {
      liveNavigation: { type: Boolean, default: true },
      multipleWaypoints: { type: Boolean, default: true },
      trafficUpdates: { type: Boolean, default: true },
      alternativeRoutes: { type: Boolean, default: true }
    },
    earnings: {
      viewEarningsDashboard: { type: Boolean, default: true },
      dailyEarnings: { type: Boolean, default: true },
      weeklyEarnings: { type: Boolean, default: true },
      bonusTracking: { type: Boolean, default: true },
      requestPayout: { type: Boolean, default: true },
      instantPayout: { type: Boolean, default: true }
    },
    attendance: {
      markAttendance: { type: Boolean, default: true },
      shiftManagement: { type: Boolean, default: true },
      breakTimers: { type: Boolean, default: true },
      leaveRequests: { type: Boolean, default: true }
    },
    proof: {
      uploadDeliveryProof: { type: Boolean, default: true },
      customerSignature: { type: Boolean, default: false },
      photoVerification: { type: Boolean, default: true }
    },
    communication: {
      chatWithCustomer: { type: Boolean, default: true },
      chatWithRestaurant: { type: Boolean, default: true },
      callSupport: { type: Boolean, default: true }
    }
  },

  // ============================================
  // PLATFORM FEATURES
  // ============================================
  platformFeatures: {
    search: {
      smartSearch: { type: Boolean, default: true },
      voiceSearch: { type: Boolean, default: true },
      imageSearch: { type: Boolean, default: false },
      filterAndSort: { type: Boolean, default: true },
      savedSearches: { type: Boolean, default: true }
    },
    recommendations: {
      aiRecommendations: { type: Boolean, default: true },
      personalizedFeed: { type: Boolean, default: true },
      trendingDishes: { type: Boolean, default: true },
      nearbyRestaurants: { type: Boolean, default: true }
    },
    ui: {
      multiLanguageSupport: { type: Boolean, default: true },
      darkMode: { type: Boolean, default: true },
      accessibility: { type: Boolean, default: true },
      animations: { type: Boolean, default: true }
    },
    advanced: {
      arMenuPreview: { type: Boolean, default: false },
      vrExperience: { type: Boolean, default: false },
      aiChatbot: { type: Boolean, default: false },
      voiceOrdering: { type: Boolean, default: false }
    }
  },

  // ============================================
  // NOTIFICATION FEATURES
  // ============================================
  notificationFeatures: {
    channels: {
      pushNotifications: { type: Boolean, default: true },
      emailNotifications: { type: Boolean, default: true },
      smsNotifications: { type: Boolean, default: true },
      whatsappNotifications: { type: Boolean, default: false },
      inAppNotifications: { type: Boolean, default: true }
    },
    types: {
      orderUpdates: { type: Boolean, default: true },
      promotional: { type: Boolean, default: true },
      systemAlerts: { type: Boolean, default: true },
      paymentAlerts: { type: Boolean, default: true }
    }
  },

  // ============================================
  // MARKETING FEATURES
  // ============================================
  marketingFeatures: {
    discounts: {
      promoCodes: { type: Boolean, default: true },
      flashSales: { type: Boolean, default: true },
      happyHours: { type: Boolean, default: true },
      firstOrderDiscount: { type: Boolean, default: true },
      bulkOrderDiscount: { type: Boolean, default: false }
    },
    loyalty: {
      loyaltyProgram: { type: Boolean, default: true },
      referralBonus: { type: Boolean, default: true },
      birthdayOffers: { type: Boolean, default: true },
      anniversaryOffers: { type: Boolean, default: false },
      tierBasedRewards: { type: Boolean, default: true }
    },
    campaigns: {
      emailCampaigns: { type: Boolean, default: true },
      smsCampaigns: { type: Boolean, default: true },
      pushCampaigns: { type: Boolean, default: true },
      socialMediaIntegration: { type: Boolean, default: false }
    }
  },

  // ============================================
  // PAYMENT FEATURES
  // ============================================
  paymentFeatures: {
    methods: {
      creditDebitCards: { type: Boolean, default: true },
      upi: { type: Boolean, default: true },
      wallets: { type: Boolean, default: true },
      netBanking: { type: Boolean, default: true },
      cod: { type: Boolean, default: true },
      emi: { type: Boolean, default: false },
      bnpl: { type: Boolean, default: false }
    },
    advanced: {
      splitPayment: { type: Boolean, default: false },
      recurringPayments: { type: Boolean, default: false },
      autoRecharge: { type: Boolean, default: false },
      tipPartner: { type: Boolean, default: true }
    }
  },

  // ============================================
  // SECURITY FEATURES
  // ============================================
  securityFeatures: {
    authentication: {
      twoFactorAuth: { type: Boolean, default: false },
      biometricLogin: { type: Boolean, default: true },
      socialLogin: { type: Boolean, default: true },
      otpVerification: { type: Boolean, default: true }
    },
    privacy: {
      dataEncryption: { type: Boolean, default: true },
      anonymousOrdering: { type: Boolean, default: false },
      gdprCompliance: { type: Boolean, default: true },
      locationMasking: { type: Boolean, default: false }
    }
  },

  // ============================================
  // INTEGRATION FEATURES
  // ============================================
  integrationFeatures: {
    thirdParty: {
      googleMaps: { type: Boolean, default: true },
      socialMediaSharing: { type: Boolean, default: true },
      calendarIntegration: { type: Boolean, default: false },
      posIntegration: { type: Boolean, default: false }
    },
    api: {
      publicApi: { type: Boolean, default: false },
      webhooks: { type: Boolean, default: true },
      customIntegrations: { type: Boolean, default: false }
    }
  },

  // ============================================
  // EXPERIMENTAL FEATURES (BETA)
  // ============================================
  experimentalFeatures: {
    beta: {
      droneDelivery: { 
        enabled: { type: Boolean, default: false },
        betaUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
      },
      robotDelivery: { 
        enabled: { type: Boolean, default: false },
        betaUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
      },
      cryptoPayments: { 
        enabled: { type: Boolean, default: false },
        betaUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
      },
      nftLoyalty: { 
        enabled: { type: Boolean, default: false },
        betaUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
      }
    }
  },

  // ============================================
  // FEATURE FLAGS (FOR A/B TESTING)
  // ============================================
  featureFlags: [{
    flagName: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String,
      default: null
    },
    isEnabled: {
      type: Boolean,
      default: false
    },
    rolloutPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    targetUserGroups: [{
      type: String,
      enum: ['All', 'New Users', 'Premium Users', 'Beta Testers', 'Specific Users']
    }],
    targetUserIds: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    startDate: {
      type: Date,
      default: null
    },
    endDate: {
      type: Date,
      default: null
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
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
featureToggleSchema.index({ 'featureFlags.flagName': 1 });
featureToggleSchema.index({ 'featureFlags.isEnabled': 1 });

// ============================================
// METHODS
// ============================================

// Check if feature is enabled
featureToggleSchema.methods.isFeatureEnabled = function(featurePath) {
  // featurePath example: "customerFeatures.ordering.scheduleOrders"
  const keys = featurePath.split('.');
  let current = this;
  
  for (const key of keys) {
    if (current[key] === undefined) return false;
    current = current[key];
  }
  
  return current === true;
};

// Enable feature
featureToggleSchema.methods.enableFeature = async function(featurePath, adminId) {
  const keys = featurePath.split('.');
  let current = this;
  
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) return false;
    current = current[keys[i]];
  }
  
  const lastKey = keys[keys.length - 1];
  current[lastKey] = true;
  this.lastUpdatedBy = adminId;
  await this.save();
  return true;
};

// Disable feature
featureToggleSchema.methods.disableFeature = async function(featurePath, adminId) {
  const keys = featurePath.split('.');
  let current = this;
  
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) return false;
    current = current[keys[i]];
  }
  
  const lastKey = keys[keys.length - 1];
  current[lastKey] = false;
  this.lastUpdatedBy = adminId;
  await this.save();
  return true;
};

// Get feature flag by name
featureToggleSchema.methods.getFeatureFlag = function(flagName) {
  return this.featureFlags.find(flag => flag.flagName === flagName);
};

// Check if user has access to feature flag
featureToggleSchema.methods.hasAccessToFeatureFlag = function(flagName, userId) {
  const flag = this.getFeatureFlag(flagName);
  if (!flag || !flag.isEnabled) return false;
  
  // Check date range
  const now = new Date();
  if (flag.startDate && now < flag.startDate) return false;
  if (flag.endDate && now > flag.endDate) return false;
  
  // Check rollout percentage (simple random)
  if (flag.rolloutPercentage < 100) {
    const userHash = userId.toString().split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    if (Math.abs(userHash % 100) >= flag.rolloutPercentage) {
      return false;
    }
  }
  
  // Check specific user access
  if (flag.targetUserIds && flag.targetUserIds.length > 0) {
    return flag.targetUserIds.some(id => id.equals(userId));
  }
  
  return true;
};

// Add feature flag
featureToggleSchema.methods.addFeatureFlag = async function(flagData, adminId) {
  flagData.createdBy = adminId;
  this.featureFlags.push(flagData);
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Update feature flag
featureToggleSchema.methods.updateFeatureFlag = async function(flagName, updates, adminId) {
  const flagIndex = this.featureFlags.findIndex(f => f.flagName === flagName);
  
  if (flagIndex >= 0) {
    this.featureFlags[flagIndex] = { 
      ...this.featureFlags[flagIndex].toObject(), 
      ...updates 
    };
    this.lastUpdatedBy = adminId;
    await this.save();
  }
  
  return this;
};

// Remove feature flag
featureToggleSchema.methods.removeFeatureFlag = async function(flagName, adminId) {
  this.featureFlags = this.featureFlags.filter(f => f.flagName !== flagName);
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Get all enabled features for a user type
featureToggleSchema.methods.getEnabledFeatures = function(userType) {
  // userType: 'customer', 'restaurant', 'partner', 'platform'
  const featureKey = `${userType}Features`;
  const features = this[featureKey];
  
  if (!features) return {};
  
  const enabled = {};
  for (const category in features) {
    enabled[category] = {};
    for (const feature in features[category]) {
      if (features[category][feature] === true) {
        enabled[category][feature] = true;
      }
    }
  }
  
  return enabled;
};

// Bulk enable/disable features
featureToggleSchema.methods.bulkUpdateFeatures = async function(updates, adminId) {
  // updates = { 'customerFeatures.ordering.scheduleOrders': true, ... }
  for (const [path, value] of Object.entries(updates)) {
    if (value) {
      await this.enableFeature(path, adminId);
    } else {
      await this.disableFeature(path, adminId);
    }
  }
  return this;
};

// ============================================
// STATICS
// ============================================

// Get feature toggles (singleton)
featureToggleSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Check if feature is enabled (static)
featureToggleSchema.statics.isEnabled = async function(featurePath) {
  const settings = await this.getSettings();
  return settings.isFeatureEnabled(featurePath);
};

const FeatureToggle = mongoose.model('FeatureToggle', featureToggleSchema);
module.exports = FeatureToggle;