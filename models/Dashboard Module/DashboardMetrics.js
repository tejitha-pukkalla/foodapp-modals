const mongoose = require('mongoose');

const dashboardMetricsSchema = new mongoose.Schema({
  // ============================================
  // METRIC IDENTIFIER
  // ============================================
  metricDate: {
    type: Date,
    required: true,
    index: true,
    default: function() {
      // Set to start of current day
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }
  },

  metricType: {
    type: String,
    enum: ['Daily', 'Hourly', 'Real-time'],
    default: 'Daily',
    index: true
  },

  // For hourly metrics
  hour: {
    type: Number,
    min: 0,
    max: 23,
    default: null
  },

  // ============================================
  // ORDER METRICS
  // ============================================
  orders: {
    total: {
      type: Number,
      default: 0,
      min: 0
    },
    
    pending: {
      type: Number,
      default: 0,
      min: 0
    },
    
    confirmed: {
      type: Number,
      default: 0,
      min: 0
    },
    
    preparing: {
      type: Number,
      default: 0,
      min: 0
    },
    
    ready: {
      type: Number,
      default: 0,
      min: 0
    },
    
    outForDelivery: {
      type: Number,
      default: 0,
      min: 0
    },
    
    delivered: {
      type: Number,
      default: 0,
      min: 0
    },
    
    cancelled: {
      type: Number,
      default: 0,
      min: 0
    },
    
    failed: {
      type: Number,
      default: 0,
      min: 0
    },

    // Cancellation breakdown
    cancelledByCustomer: {
      type: Number,
      default: 0,
      min: 0
    },

    cancelledByRestaurant: {
      type: Number,
      default: 0,
      min: 0
    },

    cancelledBySystem: {
      type: Number,
      default: 0,
      min: 0
    },

    // Rates
    cancellationRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    completionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },

  // ============================================
  // REVENUE METRICS
  // ============================================
  revenue: {
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    commission: {
      type: Number,
      default: 0,
      min: 0
    },

    deliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },

    platformFee: {
      type: Number,
      default: 0,
      min: 0
    },

    tips: {
      type: Number,
      default: 0,
      min: 0
    },

    // Restaurant earnings
    restaurantEarnings: {
      type: Number,
      default: 0,
      min: 0
    },

    // Partner earnings
    partnerEarnings: {
      type: Number,
      default: 0,
      min: 0
    },

    // Refunds
    refunded: {
      type: Number,
      default: 0,
      min: 0
    },

    // Average values
    averageOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },

    averageCommissionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },

  // ============================================
  // CUSTOMER METRICS
  // ============================================
  customers: {
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    active: {
      type: Number,
      default: 0,
      min: 0
    },

    new: {
      type: Number,
      default: 0,
      min: 0
    },

    returning: {
      type: Number,
      default: 0,
      min: 0
    },

    vip: {
      type: Number,
      default: 0,
      min: 0
    },

    blocked: {
      type: Number,
      default: 0,
      min: 0
    },

    // Session metrics
    activeNow: {
      type: Number,
      default: 0,
      min: 0
    },

    averageSessionDuration: {
      type: Number,
      default: 0 // in minutes
    }
  },

  // ============================================
  // RESTAURANT METRICS
  // ============================================
  restaurants: {
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    active: {
      type: Number,
      default: 0,
      min: 0
    },

    online: {
      type: Number,
      default: 0,
      min: 0
    },

    offline: {
      type: Number,
      default: 0,
      min: 0
    },

    busy: {
      type: Number,
      default: 0,
      min: 0
    },

    suspended: {
      type: Number,
      default: 0,
      min: 0
    },

    pendingApproval: {
      type: Number,
      default: 0,
      min: 0
    },

    newThisWeek: {
      type: Number,
      default: 0,
      min: 0
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    averagePreparationTime: {
      type: Number,
      default: 0 // in minutes
    }
  },

  // ============================================
  // DELIVERY PARTNER METRICS
  // ============================================
  partners: {
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    active: {
      type: Number,
      default: 0,
      min: 0
    },

    online: {
      type: Number,
      default: 0,
      min: 0
    },

    offline: {
      type: Number,
      default: 0,
      min: 0
    },

    onDelivery: {
      type: Number,
      default: 0,
      min: 0
    },

    available: {
      type: Number,
      default: 0,
      min: 0
    },

    pendingApproval: {
      type: Number,
      default: 0,
      min: 0
    },

    suspended: {
      type: Number,
      default: 0,
      min: 0
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    averageDeliveryTime: {
      type: Number,
      default: 0 // in minutes
    },

    onTimeDeliveryRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },

  // ============================================
  // DELIVERY METRICS
  // ============================================
  delivery: {
    averageTime: {
      type: Number,
      default: 0 // in minutes
    },

    averagePickupTime: {
      type: Number,
      default: 0 // in minutes
    },

    averageDropTime: {
      type: Number,
      default: 0 // in minutes
    },

    onTimeRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    delayedDeliveries: {
      type: Number,
      default: 0,
      min: 0
    },

    averageDistance: {
      type: Number,
      default: 0 // in km
    }
  },

  // ============================================
  // RATING & REVIEW METRICS
  // ============================================
  ratings: {
    platformAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    totalReviews: {
      type: Number,
      default: 0,
      min: 0
    },

    fiveStarCount: {
      type: Number,
      default: 0,
      min: 0
    },

    fourStarCount: {
      type: Number,
      default: 0,
      min: 0
    },

    threeStarCount: {
      type: Number,
      default: 0,
      min: 0
    },

    twoStarCount: {
      type: Number,
      default: 0,
      min: 0
    },

    oneStarCount: {
      type: Number,
      default: 0,
      min: 0
    },

    lowRatingAlerts: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PAYMENT METRICS
  // ============================================
  payments: {
    totalTransactions: {
      type: Number,
      default: 0,
      min: 0
    },

    successfulPayments: {
      type: Number,
      default: 0,
      min: 0
    },

    failedPayments: {
      type: Number,
      default: 0,
      min: 0
    },

    pendingPayments: {
      type: Number,
      default: 0,
      min: 0
    },

    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    // Payment methods
    cod: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 },
      percentage: { type: Number, default: 0, min: 0, max: 100 }
    },

    online: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 },
      percentage: { type: Number, default: 0, min: 0, max: 100 }
    },

    wallet: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 },
      percentage: { type: Number, default: 0, min: 0, max: 100 }
    },

    upi: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 },
      percentage: { type: Number, default: 0, min: 0, max: 100 }
    },

    totalRefunds: {
      type: Number,
      default: 0,
      min: 0
    },

    refundAmount: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PAYOUT METRICS
  // ============================================
  payouts: {
    pendingRestaurant: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 }
    },

    pendingPartner: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 }
    },

    processedToday: {
      count: { type: Number, default: 0, min: 0 },
      amount: { type: Number, default: 0, min: 0 }
    }
  },

  // ============================================
  // SUPPORT METRICS
  // ============================================
  support: {
    totalTickets: {
      type: Number,
      default: 0,
      min: 0
    },

    openTickets: {
      type: Number,
      default: 0,
      min: 0
    },

    resolvedTickets: {
      type: Number,
      default: 0,
      min: 0
    },

    averageResolutionTime: {
      type: Number,
      default: 0 // in minutes
    },

    complaints: {
      type: Number,
      default: 0,
      min: 0
    },

    disputes: {
      type: Number,
      default: 0,
      min: 0
    },

    urgentCases: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PROMOTIONAL METRICS
  // ============================================
  promotions: {
    activeCoupons: {
      type: Number,
      default: 0,
      min: 0
    },

    couponUsage: {
      type: Number,
      default: 0,
      min: 0
    },

    totalDiscount: {
      type: Number,
      default: 0,
      min: 0
    },

    ordersWithPromo: {
      type: Number,
      default: 0,
      min: 0
    },

    promoConversionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },

  // ============================================
  // COMPARISON METRICS (vs Previous Period)
  // ============================================
  comparison: {
    ordersChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    revenueChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    customersChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    avgOrderValueChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    deliveryTimeChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    ratingChange: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    }
  },

  // ============================================
  // PEAK HOURS DATA
  // ============================================
  peakHours: [{
    hour: {
      type: Number,
      min: 0,
      max: 23
    },
    orderCount: {
      type: Number,
      default: 0,
      min: 0
    },
    revenue: {
      type: Number,
      default: 0,
      min: 0
    }
  }],

  // ============================================
  // TOP PERFORMERS
  // ============================================
  topPerformers: {
    restaurants: [{
      restaurantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant'
      },
      name: String,
      orders: { type: Number, default: 0 },
      revenue: { type: Number, default: 0 },
      rating: { type: Number, default: 0 }
    }],

    partners: [{
      partnerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'DeliveryPartner'
      },
      name: String,
      deliveries: { type: Number, default: 0 },
      earnings: { type: Number, default: 0 },
      rating: { type: Number, default: 0 }
    }],

    cuisines: [{
      cuisine: String,
      orders: { type: Number, default: 0 },
      revenue: { type: Number, default: 0 }
    }]
  },

  // ============================================
  // METADATA
  // ============================================
  lastUpdated: {
    type: Date,
    default: Date.now
  },

  nextUpdateDue: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 60 * 1000); // 1 minute
    }
  },

  isStale: {
    type: Boolean,
    default: false
  },

  calculationDuration: {
    type: Number,
    default: 0 // in milliseconds
  }
}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
dashboardMetricsSchema.index({ metricDate: -1, metricType: 1 });
dashboardMetricsSchema.index({ metricDate: 1, hour: 1 });
dashboardMetricsSchema.index({ lastUpdated: 1 });
dashboardMetricsSchema.index({ isStale: 1 });

// Compound index for quick lookups
dashboardMetricsSchema.index({ 
  metricDate: -1, 
  metricType: 1, 
  hour: 1 
}, { unique: true, sparse: true });

// ============================================
// VIRTUALS
// ============================================

// Total platform revenue
dashboardMetricsSchema.virtual('totalPlatformRevenue').get(function() {
  return this.revenue.commission + this.revenue.deliveryFee + this.revenue.platformFee;
});

// Average revenue per order
dashboardMetricsSchema.virtual('revenuePerOrder').get(function() {
  if (this.orders.total === 0) return 0;
  return this.revenue.total / this.orders.total;
});

// Active users ratio
dashboardMetricsSchema.virtual('activeUsersRatio').get(function() {
  if (this.customers.total === 0) return 0;
  return (this.customers.active / this.customers.total) * 100;
});

// Restaurant utilization rate
dashboardMetricsSchema.virtual('restaurantUtilization').get(function() {
  if (this.restaurants.active === 0) return 0;
  return (this.restaurants.online / this.restaurants.active) * 100;
});

// Partner availability ratio
dashboardMetricsSchema.virtual('partnerAvailability').get(function() {
  if (this.partners.active === 0) return 0;
  return (this.partners.available / this.partners.active) * 100;
});

// ============================================
// METHODS
// ============================================

// Mark as stale (needs recalculation)
dashboardMetricsSchema.methods.markAsStale = function() {
  this.isStale = true;
  return this;
};

// Mark as updated
dashboardMetricsSchema.methods.markAsUpdated = function() {
  this.lastUpdated = new Date();
  this.isStale = false;
  this.nextUpdateDue = new Date(Date.now() + 60 * 1000); // Next minute
  return this;
};

// Calculate comparison with previous period
dashboardMetricsSchema.methods.calculateComparison = async function(previousMetrics) {
  if (!previousMetrics) return this;

  // Orders change
  this.comparison.ordersChange.absolute = this.orders.total - previousMetrics.orders.total;
  this.comparison.ordersChange.percentage = previousMetrics.orders.total > 0
    ? ((this.orders.total - previousMetrics.orders.total) / previousMetrics.orders.total) * 100
    : 0;

  // Revenue change
  this.comparison.revenueChange.absolute = this.revenue.total - previousMetrics.revenue.total;
  this.comparison.revenueChange.percentage = previousMetrics.revenue.total > 0
    ? ((this.revenue.total - previousMetrics.revenue.total) / previousMetrics.revenue.total) * 100
    : 0;

  // Customers change
  this.comparison.customersChange.absolute = this.customers.new - (previousMetrics.customers.new || 0);
  this.comparison.customersChange.percentage = previousMetrics.customers.new > 0
    ? ((this.customers.new - previousMetrics.customers.new) / previousMetrics.customers.new) * 100
    : 0;

  // AOV change
  this.comparison.avgOrderValueChange.absolute = this.revenue.averageOrderValue - previousMetrics.revenue.averageOrderValue;
  this.comparison.avgOrderValueChange.percentage = previousMetrics.revenue.averageOrderValue > 0
    ? ((this.revenue.averageOrderValue - previousMetrics.revenue.averageOrderValue) / previousMetrics.revenue.averageOrderValue) * 100
    : 0;

  // Delivery time change
  this.comparison.deliveryTimeChange.absolute = this.delivery.averageTime - previousMetrics.delivery.averageTime;
  this.comparison.deliveryTimeChange.percentage = previousMetrics.delivery.averageTime > 0
    ? ((this.delivery.averageTime - previousMetrics.delivery.averageTime) / previousMetrics.delivery.averageTime) * 100
    : 0;

  // Rating change
  this.comparison.ratingChange.absolute = this.ratings.platformAverage - previousMetrics.ratings.platformAverage;
  this.comparison.ratingChange.percentage = previousMetrics.ratings.platformAverage > 0
    ? ((this.ratings.platformAverage - previousMetrics.ratings.platformAverage) / previousMetrics.ratings.platformAverage) * 100
    : 0;

  return this;
};

// ============================================
// STATICS
// ============================================

// Get today's metrics
dashboardMetricsSchema.statics.getTodayMetrics = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return this.findOne({
    metricDate: today,
    metricType: 'Daily'
  });
};

// Get current hour metrics
dashboardMetricsSchema.statics.getCurrentHourMetrics = function() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return this.findOne({
    metricDate: today,
    metricType: 'Hourly',
    hour: now.getHours()
  });
};

// Get metrics by date range
dashboardMetricsSchema.statics.getMetricsByDateRange = function(startDate, endDate, metricType = 'Daily') {
  return this.find({
    metricDate: {
      $gte: startDate,
      $lte: endDate
    },
    metricType
  }).sort({ metricDate: 1 });
};

// Get yesterday's metrics
dashboardMetricsSchema.statics.getYesterdayMetrics = function() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  yesterday.setHours(0, 0, 0, 0);

  return this.findOne({
    metricDate: yesterday,
    metricType: 'Daily'
  });
};

// Get last 7 days metrics
dashboardMetricsSchema.statics.getLast7DaysMetrics = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return this.find({
    metricDate: {
      $gte: sevenDaysAgo,
      $lte: today
    },
    metricType: 'Daily'
  }).sort({ metricDate: 1 });
};

// Get stale metrics
dashboardMetricsSchema.statics.getStaleMetrics = function() {
  return this.find({
    isStale: true
  }).sort({ lastUpdated: 1 }).limit(100);
};

// Initialize today's metrics
dashboardMetricsSchema.statics.initializeTodayMetrics = async function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existing = await this.findOne({
    metricDate: today,
    metricType: 'Daily'
  });

  if (existing) return existing;

  const newMetrics = new this({
    metricDate: today,
    metricType: 'Daily'
  });

  return await newMetrics.save();
};

// Clean up old metrics (keep last 90 days)
dashboardMetricsSchema.statics.cleanupOldMetrics = async function(daysToKeep = 90) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

  const result = await this.deleteMany({
    metricDate: { $lt: cutoffDate }
  });

  return result.deletedCount;
};

const DashboardMetrics = mongoose.model('DashboardMetrics', dashboardMetricsSchema);

module.exports = DashboardMetrics;