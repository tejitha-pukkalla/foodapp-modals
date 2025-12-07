const mongoose = require('mongoose');

const customerAnalyticsSchema = new mongoose.Schema({
  // ============================================
  // CUSTOMER REFERENCE
  // ============================================
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
    unique: true
  },
  
  // ============================================
  // ORDER ANALYTICS
  // ============================================
  orderStats: {
    firstOrderDate: {
      type: Date,
      default: null
    },
    
    lastOrderDate: {
      type: Date,
      default: null
    },
    
    totalOrders: {
      type: Number,
      default: 0
    },
    
    completedOrders: {
      type: Number,
      default: 0
    },
    
    cancelledOrders: {
      type: Number,
      default: 0
    },
    
    cancelledByCustomer: {
      type: Number,
      default: 0
    },
    
    cancelledByRestaurant: {
      type: Number,
      default: 0
    },
    
    cancelledBySystem: {
      type: Number,
      default: 0
    },
    
    cancellationRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    
    averageOrderValue: {
      type: Number,
      default: 0
    },
    
    totalSpent: {
      type: Number,
      default: 0
    },
    
    totalSavings: {
      type: Number,
      default: 0
    },
    
    averageDeliveryTime: {
      type: Number,
      default: 0 // in minutes
    },
    
    onTimeDeliveryRate: {
      type: Number,
      default: 0 // percentage
    }
  },
  
  // ============================================
  // FREQUENCY ANALYTICS
  // ============================================
  orderFrequency: {
    ordersPerDay: {
      type: Number,
      default: 0
    },
    
    ordersPerWeek: {
      type: Number,
      default: 0
    },
    
    ordersPerMonth: {
      type: Number,
      default: 0
    },
    
    averageDaysBetweenOrders: {
      type: Number,
      default: 0
    },
    
    lastMonthOrders: {
      type: Number,
      default: 0
    },
    
    last3MonthsOrders: {
      type: Number,
      default: 0
    }
  },
  
  // ============================================
  // TIMING ANALYTICS
  // ============================================
  peakOrderTimes: [{
    hour: {
      type: Number,
      min: 0,
      max: 23
    },
    orderCount: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    }
  }],
  
  ordersByDayOfWeek: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    orderCount: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    }
  }],
  
  ordersByTimeSlot: {
    morning: { // 6 AM - 12 PM
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },
    afternoon: { // 12 PM - 5 PM
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },
    evening: { // 5 PM - 9 PM
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },
    night: { // 9 PM - 6 AM
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    }
  },
  
  mostActiveDay: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    default: null
  },
  
  mostActiveHour: {
    type: Number,
    min: 0,
    max: 23,
    default: null
  },
  
  // ============================================
  // CUISINE PREFERENCES
  // ============================================
  favoriteCuisines: [{
    cuisine: {
      type: String,
      required: true
    },
    orderCount: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    }
  }],
  
  topCuisine: {
    type: String,
    default: null
  },
  
  // ============================================
  // TOP RESTAURANTS
  // ============================================
  topRestaurants: [{
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant'
    },
    restaurantName: {
      type: String
    },
    orderCount: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    },
    averageOrderValue: {
      type: Number,
      default: 0
    },
    lastOrderDate: {
      type: Date
    },
    averageRating: {
      type: Number,
      default: 0
    }
  }],
  
  favoriteRestaurant: {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant'
    },
    restaurantName: String,
    orderCount: { type: Number, default: 0 }
  },
  
  // ============================================
  // TOP ITEMS/DISHES
  // ============================================
  topItems: [{
    itemName: {
      type: String
    },
    restaurantName: {
      type: String
    },
    orderCount: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0
    }
  }],
  
  // ============================================
  // PAYMENT PREFERENCES
  // ============================================
  paymentMethodUsage: {
    cod: {
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      totalAmount: { type: Number, default: 0 }
    },
    online: {
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      totalAmount: { type: Number, default: 0 }
    },
    wallet: {
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      totalAmount: { type: Number, default: 0 }
    },
    upi: {
      count: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      totalAmount: { type: Number, default: 0 }
    }
  },
  
  preferredPaymentMethod: {
    type: String,
    enum: ['COD', 'Online', 'Wallet', 'UPI'],
    default: null
  },
  
  // ============================================
  // RATINGS & REVIEWS
  // ============================================
  ratingStats: {
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    
    totalReviews: {
      type: Number,
      default: 0
    },
    
    fiveStarCount: { type: Number, default: 0 },
    fourStarCount: { type: Number, default: 0 },
    threeStarCount: { type: Number, default: 0 },
    twoStarCount: { type: Number, default: 0 },
    oneStarCount: { type: Number, default: 0 },
    
    reviewRate: {
      type: Number,
      default: 0 // Percentage of orders reviewed
    },
    
    lastReviewDate: {
      type: Date,
      default: null
    }
  },
  
  // ============================================
  // LIFETIME VALUE
  // ============================================
  lifetimeValue: {
    type: Number,
    default: 0
  },
  
  predictedLifetimeValue: {
    type: Number,
    default: 0
  },
  
  averageMonthlySpend: {
    type: Number,
    default: 0
  },
  
  // ============================================
  // CHURN PREDICTION
  // ============================================
  churnRisk: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Low'
  },
  
  churnScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  predictedChurnDate: {
    type: Date,
    default: null
  },
  
  daysSinceLastOrder: {
    type: Number,
    default: 0
  },
  
  // ============================================
  // PROMOTIONAL EFFECTIVENESS
  // ============================================
  promoUsage: {
    totalPromosUsed: {
      type: Number,
      default: 0
    },
    
    totalSavingsFromPromos: {
      type: Number,
      default: 0
    },
    
    mostUsedPromo: {
      promoCode: String,
      usageCount: { type: Number, default: 0 }
    },
    
    promoSensitivity: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium'
    },
    
    ordersWithPromo: {
      type: Number,
      default: 0
    },
    
    ordersWithoutPromo: {
      type: Number,
      default: 0
    }
  },
  
  // ============================================
  // GEOGRAPHICAL ANALYTICS
  // ============================================
  deliveryLocations: [{
    area: String,
    city: String,
    orderCount: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }
  }],
  
  mostUsedLocation: {
    area: String,
    city: String,
    orderCount: { type: Number, default: 0 }
  },
  
  // ============================================
  // REFERRAL ANALYTICS
  // ============================================
  referralStats: {
    totalReferrals: {
      type: Number,
      default: 0
    },
    
    successfulReferrals: {
      type: Number,
      default: 0
    },
    
    referralConversionRate: {
      type: Number,
      default: 0
    },
    
    totalReferralEarnings: {
      type: Number,
      default: 0
    }
  },
  
  // ============================================
  // SUPPORT & COMPLAINTS
  // ============================================
  supportStats: {
    totalTickets: {
      type: Number,
      default: 0
    },
    
    resolvedTickets: {
      type: Number,
      default: 0
    },
    
    totalComplaints: {
      type: Number,
      default: 0
    },
    
    lastTicketDate: {
      type: Date,
      default: null
    }
  },
  
  // ============================================
  // ENGAGEMENT METRICS
  // ============================================
  engagementMetrics: {
    appOpenCount: {
      type: Number,
      default: 0
    },
    
    lastAppOpen: {
      type: Date,
      default: null
    },
    
    averageSessionDuration: {
      type: Number,
      default: 0 // in minutes
    },
    
    restaurantViews: {
      type: Number,
      default: 0
    },
    
    menuViews: {
      type: Number,
      default: 0
    },
    
    conversionRate: {
      type: Number,
      default: 0 // Views to orders ratio
    }
  },
  
  // ============================================
  // LAST UPDATED
  // ============================================
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  
  nextUpdateDue: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 24 * 60 * 60 * 1000); // Next day
    }
  },
  
  isStale: {
    type: Boolean,
    default: false
  }
  
}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
customerAnalyticsSchema.index({ customerId: 1 }, { unique: true });
customerAnalyticsSchema.index({ lifetimeValue: -1 });
customerAnalyticsSchema.index({ churnRisk: 1 });
customerAnalyticsSchema.index({ 'orderStats.totalOrders': -1 });
customerAnalyticsSchema.index({ lastUpdated: 1 });
customerAnalyticsSchema.index({ nextUpdateDue: 1 });
customerAnalyticsSchema.index({ churnScore: -1 });
customerAnalyticsSchema.index({ 'orderFrequency.ordersPerMonth': -1 });

// ============================================
// VIRTUALS
// ============================================

// Average order value per month
customerAnalyticsSchema.virtual('averageMonthlyOrderValue').get(function() {
  if (this.orderFrequency.ordersPerMonth === 0) return 0;
  return this.orderStats.averageOrderValue * this.orderFrequency.ordersPerMonth;
});

// Customer lifetime (in days)
customerAnalyticsSchema.virtual('customerLifetimeDays').get(function() {
  if (!this.orderStats.firstOrderDate) return 0;
  const diffTime = Math.abs(new Date() - new Date(this.orderStats.firstOrderDate));
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// ============================================
// METHODS
// ============================================

// Calculate churn risk
customerAnalyticsSchema.methods.calculateChurnRisk = function() {
  const { daysSinceLastOrder } = this;
  const { orderFrequency, orderStats } = this;
  
  let churnScore = 0;
  
  // Factor 1: Days since last order (40% weightage)
  if (daysSinceLastOrder > 90) churnScore += 40;
  else if (daysSinceLastOrder > 60) churnScore += 30;
  else if (daysSinceLastOrder > 30) churnScore += 20;
  else if (daysSinceLastOrder > 15) churnScore += 10;
  else churnScore += 0;
  
  // Factor 2: Order frequency decline (30% weightage)
  if (orderFrequency.ordersPerMonth < 1) churnScore += 30;
  else if (orderFrequency.ordersPerMonth < 2) churnScore += 20;
  else if (orderFrequency.ordersPerMonth < 4) churnScore += 10;
  else churnScore += 0;
  
  // Factor 3: Cancellation rate (20% weightage)
  if (orderStats.cancellationRate > 30) churnScore += 20;
  else if (orderStats.cancellationRate > 20) churnScore += 15;
  else if (orderStats.cancellationRate > 10) churnScore += 10;
  else churnScore += 0;
  
  // Factor 4: Total orders (10% weightage)
  if (orderStats.totalOrders < 3) churnScore += 10;
  else if (orderStats.totalOrders < 5) churnScore += 5;
  else churnScore += 0;
  
  this.churnScore = Math.min(churnScore, 100);
  
  // Set churn risk level
  if (churnScore >= 70) this.churnRisk = 'Critical';
  else if (churnScore >= 50) this.churnRisk = 'High';
  else if (churnScore >= 30) this.churnRisk = 'Medium';
  else this.churnRisk = 'Low';
  
  // Predict churn date
  if (churnScore >= 50 && daysSinceLastOrder > 0) {
    const averageDays = orderFrequency.averageDaysBetweenOrders || 30;
    const daysUntilChurn = averageDays * 2; // Assume churn if no order in 2x average
    this.predictedChurnDate = new Date(Date.now() + daysUntilChurn * 24 * 60 * 60 * 1000);
  }
  
  return this.churnRisk;
};

// Calculate promo sensitivity
customerAnalyticsSchema.methods.calculatePromoSensitivity = function() {
  const { promoUsage, orderStats } = this;
  
  if (orderStats.totalOrders === 0) {
    this.promoUsage.promoSensitivity = 'Medium';
    return 'Medium';
  }
  
  const promoUsageRate = (promoUsage.ordersWithPromo / orderStats.totalOrders) * 100;
  
  if (promoUsageRate >= 70) this.promoUsage.promoSensitivity = 'High';
  else if (promoUsageRate >= 40) this.promoUsage.promoSensitivity = 'Medium';
  else this.promoUsage.promoSensitivity = 'Low';
  
  return this.promoUsage.promoSensitivity;
};

// Update analytics timestamp
customerAnalyticsSchema.methods.markAsUpdated = function() {
  this.lastUpdated = new Date();
  this.nextUpdateDue = new Date(Date.now() + 24 * 60 * 60 * 1000);
  this.isStale = false;
  return this;
};

// Mark as stale (needs recalculation)
customerAnalyticsSchema.methods.markAsStale = function() {
  this.isStale = true;
  return this;
};

// Recalculate all metrics
customerAnalyticsSchema.methods.recalculate = async function() {
  this.calculateChurnRisk();
  this.calculatePromoSensitivity();
  this.markAsUpdated();
  await this.save();
  return this;
};

// Get top 5 cuisines
customerAnalyticsSchema.methods.getTopCuisines = function(limit = 5) {
  return this.favoriteCuisines
    .sort((a, b) => b.orderCount - a.orderCount)
    .slice(0, limit);
};

// Get top 5 restaurants
customerAnalyticsSchema.methods.getTopRestaurants = function(limit = 5) {
  return this.topRestaurants
    .sort((a, b) => b.orderCount - a.orderCount)
    .slice(0, limit);
};

// ============================================
// STATICS
// ============================================

// Find high value customers
customerAnalyticsSchema.statics.findHighValue = function(minLTV = 5000) {
  return this.find({ lifetimeValue: { $gte: minLTV } })
    .sort({ lifetimeValue: -1 })
    .populate('customerId', 'firstName lastName email phone');
};

// Find at-risk customers
customerAnalyticsSchema.statics.findAtRisk = function() {
  return this.find({ 
    churnRisk: { $in: ['High', 'Critical'] }
  })
  .sort({ churnScore: -1 })
  .populate('customerId', 'firstName lastName email phone');
};

// Find customers needing update
customerAnalyticsSchema.statics.findStale = function() {
  return this.find({
    $or: [
      { isStale: true },
      { nextUpdateDue: { $lte: new Date() } }
    ]
  }).limit(100);
};

// Find by segment criteria
customerAnalyticsSchema.statics.findBySegment = function(segmentType) {
  const criteria = {};
  
  switch(segmentType) {
    case 'VIP':
      criteria.lifetimeValue = { $gte: 5000 };
      break;
    case 'Regular':
      criteria['orderStats.totalOrders'] = { $gte: 5, $lte: 20 };
      break;
    case 'Occasional':
      criteria['orderStats.totalOrders'] = { $gte: 1, $lt: 5 };
      break;
    case 'New':
      criteria['orderStats.totalOrders'] = { $eq: 0 };
      break;
    case 'At-Risk':
      criteria.churnRisk = { $in: ['High', 'Critical'] };
      break;
    case 'Dormant':
      criteria.daysSinceLastOrder = { $gte: 90 };
      break;
  }
  
  return this.find(criteria)
    .populate('customerId', 'firstName lastName email phone segment');
};

// Get analytics summary
customerAnalyticsSchema.statics.getSummary = async function() {
  const summary = await this.aggregate([
    {
      $group: {
        _id: null,
        totalCustomers: { $sum: 1 },
        totalLTV: { $sum: '$lifetimeValue' },
        avgLTV: { $avg: '$lifetimeValue' },
        totalOrders: { $sum: '$orderStats.totalOrders' },
        avgOrderValue: { $avg: '$orderStats.averageOrderValue' },
        highRiskCount: {
          $sum: {
            $cond: [{ $in: ['$churnRisk', ['High', 'Critical']] }, 1, 0]
          }
        }
      }
    }
  ]);
  
  return summary[0] || {};
};

const CustomerAnalytics = mongoose.model('CustomerAnalytics', customerAnalyticsSchema);

module.exports = CustomerAnalytics;