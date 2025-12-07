const mongoose = require('mongoose');

const customerSegmentSchema = new mongoose.Schema({
  // ============================================
  // SEGMENT BASIC INFO
  // ============================================
  segmentId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `SEG${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;
    }
  },
  
  segmentName: {
    type: String,
    required: [true, 'Segment name is required'],
    unique: true,
    trim: true,
    maxlength: 100
  },
  
  segmentType: {
    type: String,
    enum: ['VIP', 'Regular', 'Occasional', 'New', 'At-Risk', 'Dormant', 'Custom'],
    required: [true, 'Segment type is required']
  },
  
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  
  // ============================================
  // SEGMENT CRITERIA (Rules for auto-assignment)
  // ============================================
  criteria: {
    // Order-based criteria
    minOrders: {
      type: Number,
      default: null,
      min: 0
    },
    
    maxOrders: {
      type: Number,
      default: null,
      min: 0
    },
    
    // Spending-based criteria
    minSpent: {
      type: Number,
      default: null,
      min: 0
    },
    
    maxSpent: {
      type: Number,
      default: null,
      min: 0
    },
    
    // Lifetime Value criteria
    minLTV: {
      type: Number,
      default: null,
      min: 0
    },
    
    maxLTV: {
      type: Number,
      default: null,
      min: 0
    },
    
    // Average Order Value criteria
    minAOV: {
      type: Number,
      default: null,
      min: 0
    },
    
    maxAOV: {
      type: Number,
      default: null,
      min: 0
    },
    
    // Time-based criteria
    daysSinceLastOrder: {
      min: { type: Number, default: null },
      max: { type: Number, default: null }
    },
    
    daysSinceRegistration: {
      min: { type: Number, default: null },
      max: { type: Number, default: null }
    },
    
    registeredWithinDays: {
      type: Number,
      default: null // e.g., 30 for customers registered in last 30 days
    },
    
    // Frequency criteria
    ordersPerMonth: {
      min: { type: Number, default: null },
      max: { type: Number, default: null }
    },
    
    // Cancellation criteria
    maxCancellationRate: {
      type: Number,
      default: null,
      min: 0,
      max: 100
    },
    
    // Rating criteria
    minAverageRating: {
      type: Number,
      default: null,
      min: 0,
      max: 5
    },
    
    // Location criteria
    cities: [{
      type: String
    }],
    
    states: [{
      type: String
    }],
    
    // Preference criteria
    dietaryPreferences: [{
      type: String,
      enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'Eggetarian']
    }],
    
    favoriteCuisines: [{
      type: String
    }],
    
    // Payment criteria
    preferredPaymentMethods: [{
      type: String,
      enum: ['COD', 'Online', 'Wallet', 'UPI']
    }],
    
    // Promo sensitivity
    promoSensitivity: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: null
    },
    
    // Churn risk
    churnRisk: [{
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical']
    }],
    
    // Account status
    accountStatus: [{
      type: String,
      enum: ['Active', 'Inactive', 'Blocked']
    }]
  },
  
  // ============================================
  // SEGMENT STATISTICS
  // ============================================
  statistics: {
    customerCount: {
      type: Number,
      default: 0,
      min: 0
    },
    
    totalRevenue: {
      type: Number,
      default: 0,
      min: 0
    },
    
    averageOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },
    
    averageLifetimeValue: {
      type: Number,
      default: 0,
      min: 0
    },
    
    totalOrders: {
      type: Number,
      default: 0,
      min: 0
    },
    
    averageOrdersPerCustomer: {
      type: Number,
      default: 0,
      min: 0
    },
    
    cancellationRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    
    retentionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    
    churnRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  
  // ============================================
  // SEGMENT PERFORMANCE TRENDS
  // ============================================
  trends: {
    customerGrowth: {
      thisMonth: { type: Number, default: 0 },
      lastMonth: { type: Number, default: 0 },
      growthRate: { type: Number, default: 0 }
    },
    
    revenueGrowth: {
      thisMonth: { type: Number, default: 0 },
      lastMonth: { type: Number, default: 0 },
      growthRate: { type: Number, default: 0 }
    },
    
    orderGrowth: {
      thisMonth: { type: Number, default: 0 },
      lastMonth: { type: Number, default: 0 },
      growthRate: { type: Number, default: 0 }
    }
  },
  
  // ============================================
  // SEGMENT CONFIGURATION
  // ============================================
  configuration: {
    // Auto-update settings
    autoUpdate: {
      type: Boolean,
      default: true
    },
    
    updateFrequency: {
      type: String,
      enum: ['Daily', 'Weekly', 'Monthly', 'Manual'],
      default: 'Daily'
    },
    
    // Priority for assignment (when customer matches multiple segments)
    priority: {
      type: Number,
      default: 10,
      min: 1,
      max: 100
    },
    
    // Is this segment active?
    isActive: {
      type: Boolean,
      default: true
    },
    
    // Is this a system-defined segment?
    isSystemDefined: {
      type: Boolean,
      default: false
    }
  },
  
  // ============================================
  // MARKETING CAMPAIGNS
  // ============================================
  campaigns: [{
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campaign'
    },
    campaignName: String,
    launchedAt: Date,
    status: {
      type: String,
      enum: ['Active', 'Completed', 'Paused', 'Cancelled']
    },
    targetCount: Number,
    reachedCount: Number,
    conversionCount: Number,
    conversionRate: Number
  }],
  
  // ============================================
  // SPECIAL OFFERS & PROMOTIONS
  // ============================================
  exclusiveOffers: [{
    offerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Offer'
    },
    offerName: String,
    discountType: {
      type: String,
      enum: ['Percentage', 'Fixed', 'Free Delivery']
    },
    discountValue: Number,
    validFrom: Date,
    validTo: Date,
    isActive: Boolean
  }],
  
  // ============================================
  // CUSTOMER LIST (For Custom Segments)
  // ============================================
  customerList: [{
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer'
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    addedBy: {
      type: String,
      enum: ['Auto', 'Manual'],
      default: 'Auto'
    }
  }],
  
  // ============================================
  // METADATA
  // ============================================
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  
  lastCalculated: {
    type: Date,
    default: Date.now
  },
  
  nextCalculationDue: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 24 * 60 * 60 * 1000);
    }
  },
  
  // ============================================
  // NOTES & COMMENTS
  // ============================================
  notes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // ============================================
  // SOFT DELETE
  // ============================================
  isDeleted: {
    type: Boolean,
    default: false
  },
  
  deletedAt: {
    type: Date,
    default: null
  },
  
  deletedBy: {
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
customerSegmentSchema.index({ segmentId: 1 });
customerSegmentSchema.index({ segmentName: 1 });
customerSegmentSchema.index({ segmentType: 1 });
customerSegmentSchema.index({ 'configuration.isActive': 1 });
customerSegmentSchema.index({ 'statistics.customerCount': -1 });
customerSegmentSchema.index({ 'statistics.totalRevenue': -1 });
customerSegmentSchema.index({ lastCalculated: 1 });
customerSegmentSchema.index({ nextCalculationDue: 1 });
customerSegmentSchema.index({ isDeleted: 1 });

// ============================================
// VIRTUALS
// ============================================

// Average revenue per customer
customerSegmentSchema.virtual('averageRevenuePerCustomer').get(function() {
  if (this.statistics.customerCount === 0) return 0;
  return this.statistics.totalRevenue / this.statistics.customerCount;
});

// Conversion rate for campaigns
customerSegmentSchema.virtual('overallCampaignConversionRate').get(function() {
  const totalReached = this.campaigns.reduce((sum, c) => sum + (c.reachedCount || 0), 0);
  const totalConverted = this.campaigns.reduce((sum, c) => sum + (c.conversionCount || 0), 0);
  
  if (totalReached === 0) return 0;
  return (totalConverted / totalReached) * 100;
});

// Days until next calculation
customerSegmentSchema.virtual('daysUntilNextCalculation').get(function() {
  if (!this.nextCalculationDue) return null;
  const diffTime = this.nextCalculationDue - new Date();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// ============================================
// METHODS
// ============================================

// Check if customer matches this segment's criteria
customerSegmentSchema.methods.matchesCriteria = function(customerAnalytics) {
  const { criteria } = this;
  const { orderStats, orderFrequency, ratingStats, daysSinceLastOrder } = customerAnalytics;
  
  // Check order count
  if (criteria.minOrders !== null && orderStats.totalOrders < criteria.minOrders) return false;
  if (criteria.maxOrders !== null && orderStats.totalOrders > criteria.maxOrders) return false;
  
  // Check spending
  if (criteria.minSpent !== null && orderStats.totalSpent < criteria.minSpent) return false;
  if (criteria.maxSpent !== null && orderStats.totalSpent > criteria.maxSpent) return false;
  
  // Check LTV
  if (criteria.minLTV !== null && customerAnalytics.lifetimeValue < criteria.minLTV) return false;
  if (criteria.maxLTV !== null && customerAnalytics.lifetimeValue > criteria.maxLTV) return false;
  
  // Check AOV
  if (criteria.minAOV !== null && orderStats.averageOrderValue < criteria.minAOV) return false;
  if (criteria.maxAOV !== null && orderStats.averageOrderValue > criteria.maxAOV) return false;
  
  // Check days since last order
  if (criteria.daysSinceLastOrder.min !== null && daysSinceLastOrder < criteria.daysSinceLastOrder.min) return false;
  if (criteria.daysSinceLastOrder.max !== null && daysSinceLastOrder > criteria.daysSinceLastOrder.max) return false;
  
  // Check orders per month
  if (criteria.ordersPerMonth.min !== null && orderFrequency.ordersPerMonth < criteria.ordersPerMonth.min) return false;
  if (criteria.ordersPerMonth.max !== null && orderFrequency.ordersPerMonth > criteria.ordersPerMonth.max) return false;
  
  // Check cancellation rate
  if (criteria.maxCancellationRate !== null && orderStats.cancellationRate > criteria.maxCancellationRate) return false;
  
  // Check average rating
  if (criteria.minAverageRating !== null && ratingStats.averageRating < criteria.minAverageRating) return false;
  
  // Check churn risk
  if (criteria.churnRisk.length > 0 && !criteria.churnRisk.includes(customerAnalytics.churnRisk)) return false;
  
  return true;
};

// Add customer to segment
customerSegmentSchema.methods.addCustomer = function(customerId, addedBy = 'Auto') {
  const exists = this.customerList.some(c => c.customerId.equals(customerId));
  
  if (!exists) {
    this.customerList.push({
      customerId,
      addedAt: new Date(),
      addedBy
    });
    this.statistics.customerCount = this.customerList.length;
  }
  
  return this;
};

// Remove customer from segment
customerSegmentSchema.methods.removeCustomer = function(customerId) {
  this.customerList = this.customerList.filter(c => !c.customerId.equals(customerId));
  this.statistics.customerCount = this.customerList.length;
  return this;
};

// Update statistics
customerSegmentSchema.methods.updateStatistics = async function() {
  const Customer = mongoose.model('Customer');
  const CustomerAnalytics = mongoose.model('CustomerAnalytics');
  
  // Get all customers in this segment
  const customerIds = this.customerList.map(c => c.customerId);
  
  if (customerIds.length === 0) {
    this.statistics = {
      customerCount: 0,
      totalRevenue: 0,
      averageOrderValue: 0,
      averageLifetimeValue: 0,
      totalOrders: 0,
      averageOrdersPerCustomer: 0,
      cancellationRate: 0,
      averageRating: 0,
      retentionRate: 0,
      churnRate: 0
    };
    return this;
  }
  
  // Get analytics for all customers
  const analytics = await CustomerAnalytics.find({
    customerId: { $in: customerIds }
  });
  
  // Calculate statistics
  const totalRevenue = analytics.reduce((sum, a) => sum + a.orderStats.totalSpent, 0);
  const totalOrders = analytics.reduce((sum, a) => sum + a.orderStats.totalOrders, 0);
  const totalLTV = analytics.reduce((sum, a) => sum + a.lifetimeValue, 0);
  const totalCancelled = analytics.reduce((sum, a) => sum + a.orderStats.cancelledOrders, 0);
  const totalRating = analytics.reduce((sum, a) => sum + (a.ratingStats.averageRating * a.ratingStats.totalReviews), 0);
  const totalReviews = analytics.reduce((sum, a) => sum + a.ratingStats.totalReviews, 0);
  
  this.statistics.customerCount = customerIds.length;
  this.statistics.totalRevenue = totalRevenue;
  this.statistics.totalOrders = totalOrders;
  this.statistics.averageLifetimeValue = totalLTV / customerIds.length;
  this.statistics.averageOrdersPerCustomer = totalOrders / customerIds.length;
  this.statistics.averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  this.statistics.cancellationRate = totalOrders > 0 ? (totalCancelled / totalOrders) * 100 : 0;
  this.statistics.averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;
  
  this.lastCalculated = new Date();
  this.setNextCalculationDate();
  
  return this;
};

// Set next calculation date based on frequency
customerSegmentSchema.methods.setNextCalculationDate = function() {
  const { updateFrequency } = this.configuration;
  let daysToAdd = 1;
  
  switch(updateFrequency) {
    case 'Daily':
      daysToAdd = 1;
      break;
    case 'Weekly':
      daysToAdd = 7;
      break;
    case 'Monthly':
      daysToAdd = 30;
      break;
    case 'Manual':
      daysToAdd = 9999; // Very far future
      break;
  }
  
  this.nextCalculationDue = new Date(Date.now() + daysToAdd * 24 * 60 * 60 * 1000);
  return this;
};

// Add campaign
customerSegmentSchema.methods.addCampaign = function(campaignData) {
  this.campaigns.push(campaignData);
  return this;
};

// Add exclusive offer
customerSegmentSchema.methods.addExclusiveOffer = function(offerData) {
  this.exclusiveOffers.push(offerData);
  return this;
};

// Add note
customerSegmentSchema.methods.addNote = function(note, adminId) {
  this.notes.push({
    note,
    addedBy: adminId,
    addedAt: new Date()
  });
  return this;
};

// Activate segment
customerSegmentSchema.methods.activate = function() {
  this.configuration.isActive = true;
  return this;
};

// Deactivate segment
customerSegmentSchema.methods.deactivate = function() {
  this.configuration.isActive = false;
  return this;
};

// ============================================
// STATICS
// ============================================

// Find active segments
customerSegmentSchema.statics.findActive = function() {
  return this.find({ 
    'configuration.isActive': true,
    isDeleted: false 
  }).sort({ 'configuration.priority': 1 });
};

// Find segments by type
customerSegmentSchema.statics.findByType = function(segmentType) {
  return this.find({ 
    segmentType,
    isDeleted: false 
  });
};

// Find segments needing calculation
customerSegmentSchema.statics.findNeedingCalculation = function() {
  return this.find({
    'configuration.autoUpdate': true,
    'configuration.isActive': true,
    nextCalculationDue: { $lte: new Date() },
    isDeleted: false
  }).limit(50);
};

// Find customer's applicable segments
customerSegmentSchema.statics.findApplicableSegments = async function(customerId) {
  const CustomerAnalytics = mongoose.model('CustomerAnalytics');
  const Customer = mongoose.model('Customer');
  
  // Get customer analytics
  const analytics = await CustomerAnalytics.findOne({ customerId });
  const customer = await Customer.findById(customerId);
  
  if (!analytics || !customer) return [];
  
  // Get all active segments
  const segments = await this.findActive();
  
  // Filter segments that match criteria
  const applicableSegments = segments.filter(segment => {
    return segment.matchesCriteria(analytics);
  });
  
  // Sort by priority
  applicableSegments.sort((a, b) => a.configuration.priority - b.configuration.priority);
  
  return applicableSegments;
};

// Get segment summary
customerSegmentSchema.statics.getSummary = async function() {
  const summary = await this.aggregate([
    {
      $match: { isDeleted: false }
    },
    {
      $group: {
        _id: '$segmentType',
        count: { $sum: 1 },
        totalCustomers: { $sum: '$statistics.customerCount' },
        totalRevenue: { $sum: '$statistics.totalRevenue' },
        avgLTV: { $avg: '$statistics.averageLifetimeValue' }
      }
    },
    {
      $sort: { totalRevenue: -1 }
    }
  ]);
  
  return summary;
};

// Create default segments
customerSegmentSchema.statics.createDefaultSegments = async function() {
  const defaultSegments = [
    {
      segmentName: 'VIP Customers',
      segmentType: 'VIP',
      description: 'High value customers with LTV ≥ ₹5000',
      criteria: {
        minLTV: 5000
      },
      configuration: {
        isSystemDefined: true,
        priority: 1
      }
    },
    {
      segmentName: 'Regular Customers',
      segmentType: 'Regular',
      description: 'Customers with 5-20 orders',
      criteria: {
        minOrders: 5,
        maxOrders: 20
      },
      configuration: {
        isSystemDefined: true,
        priority: 2
      }
    },
    {
      segmentName: 'Occasional Users',
      segmentType: 'Occasional',
      description: 'Customers with 1-5 orders',
      criteria: {
        minOrders: 1,
        maxOrders: 4
      },
      configuration: {
        isSystemDefined: true,
        priority: 3
      }
    },
    {
      segmentName: 'New Customers',
      segmentType: 'New',
      description: 'Customers registered in last 30 days',
      criteria: {
        registeredWithinDays: 30
      },
      configuration: {
        isSystemDefined: true,
        priority: 4
      }
    },
    {
      segmentName: 'At-Risk Customers',
      segmentType: 'At-Risk',
      description: 'Customers with high churn risk',
      criteria: {
        churnRisk: ['High', 'Critical']
      },
      configuration: {
        isSystemDefined: true,
        priority: 5
      }
    },
    {
      segmentName: 'Dormant Customers',
      segmentType: 'Dormant',
      description: 'No order in last 90+ days',
      criteria: {
        daysSinceLastOrder: {
          min: 90
        }
      },
      configuration: {
        isSystemDefined: true,
        priority: 6
      }
    }
  ];
  
  for (const segment of defaultSegments) {
    const exists = await this.findOne({ segmentName: segment.segmentName });
    if (!exists) {
      await this.create(segment);
    }
  }
  
  return true;
};

const CustomerSegment = mongoose.model('CustomerSegment', customerSegmentSchema);

module.exports = CustomerSegment;