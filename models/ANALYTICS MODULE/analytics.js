// ============================================
// ANALYTICS MODULE - MONGODB MODELS
// ============================================

// File Structure:
// models/analytics/
// ├── PlatformAnalytics.js
// ├── OrderAnalytics.js
// ├── RevenueAnalytics.js
// ├── RestaurantAnalytics.js
// ├── DeliveryAnalytics.js
// ├── CustomerAnalytics.js (already exists in Customer module)
// ├── GeographicAnalytics.js
// └── ReportTemplate.js

const mongoose = require('mongoose');

// ============================================
// 1. PLATFORM ANALYTICS MODEL
// ============================================
const platformAnalyticsSchema = new mongoose.Schema({
  // Date reference
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  // Period type
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'],
    required: true,
    index: true
  },
  
  // Overall metrics
  overallMetrics: {
    totalOrders: { type: Number, default: 0 },
    completedOrders: { type: Number, default: 0 },
    cancelledOrders: { type: Number, default: 0 },
    totalRevenue: { type: Number, default: 0 },
    totalCommission: { type: Number, default: 0 },
    totalDeliveryFee: { type: Number, default: 0 },
    totalPlatformFee: { type: Number, default: 0 },
    averageOrderValue: { type: Number, default: 0 },
    orderFulfillmentRate: { type: Number, default: 0 }, // percentage
    cancellationRate: { type: Number, default: 0 } // percentage
  },
  
  // User metrics
  userMetrics: {
    totalCustomers: { type: Number, default: 0 },
    activeCustomers: { type: Number, default: 0 },
    newCustomers: { type: Number, default: 0 },
    returningCustomers: { type: Number, default: 0 },
    totalRestaurants: { type: Number, default: 0 },
    activeRestaurants: { type: Number, default: 0 },
    newRestaurants: { type: Number, default: 0 },
    totalPartners: { type: Number, default: 0 },
    activePartners: { type: Number, default: 0 },
    onlinePartners: { type: Number, default: 0 }
  },
  
  // Conversion funnel
  conversionFunnel: {
    appOpens: { type: Number, default: 0 },
    restaurantViews: { type: Number, default: 0 },
    menuViews: { type: Number, default: 0 },
    addToCart: { type: Number, default: 0 },
    checkoutStarted: { type: Number, default: 0 },
    ordersPlaced: { type: Number, default: 0 },
    ordersCompleted: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 } // percentage
  },
  
  // Performance KPIs
  kpis: {
    orderFulfillmentRate: { type: Number, default: 0 },
    onTimeDeliveryRate: { type: Number, default: 0 },
    customerSatisfactionScore: { type: Number, default: 0 },
    averageRestaurantRating: { type: Number, default: 0 },
    averagePartnerRating: { type: Number, default: 0 },
    averageDeliveryTime: { type: Number, default: 0 }, // minutes
    averagePreparationTime: { type: Number, default: 0 } // minutes
  },
  
  // Growth metrics
  growth: {
    orderGrowth: { type: Number, default: 0 }, // percentage
    revenueGrowth: { type: Number, default: 0 },
    customerGrowth: { type: Number, default: 0 },
    restaurantGrowth: { type: Number, default: 0 },
    partnerGrowth: { type: Number, default: 0 }
  },
  
  // Comparison data
  comparisonData: {
    previousPeriod: {
      orders: { type: Number, default: 0 },
      revenue: { type: Number, default: 0 },
      customers: { type: Number, default: 0 }
    }
  },
  
  // Metadata
  calculatedAt: { type: Date, default: Date.now },
  isStale: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Indexes
platformAnalyticsSchema.index({ date: -1, periodType: 1 });
platformAnalyticsSchema.index({ periodType: 1, date: -1 });

const PlatformAnalytics = mongoose.model('PlatformAnalytics', platformAnalyticsSchema);


// ============================================
// 2. ORDER ANALYTICS MODEL
// ============================================
const orderAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    required: true
  },
  
  // Volume metrics
  volumeMetrics: {
    totalOrders: { type: Number, default: 0 },
    completedOrders: { type: Number, default: 0 },
    cancelledOrders: { type: Number, default: 0 },
    pendingOrders: { type: Number, default: 0 },
    inProgressOrders: { type: Number, default: 0 }
  },
  
  // Order value metrics
  valueMetrics: {
    totalOrderValue: { type: Number, default: 0 },
    averageOrderValue: { type: Number, default: 0 },
    medianOrderValue: { type: Number, default: 0 },
    highestOrderValue: { type: Number, default: 0 },
    lowestOrderValue: { type: Number, default: 0 }
  },
  
  // Status distribution
  statusDistribution: {
    delivered: { count: Number, percentage: Number },
    cancelled: { count: Number, percentage: Number },
    inProgress: { count: Number, percentage: Number },
    pending: { count: Number, percentage: Number },
    failed: { count: Number, percentage: Number }
  },
  
  // Cancellation analysis
  cancellationAnalysis: {
    byCustomer: { count: Number, percentage: Number },
    byRestaurant: { count: Number, percentage: Number },
    bySystem: { count: Number, percentage: Number },
    noPartnerAvailable: { count: Number, percentage: Number },
    paymentFailed: { count: Number, percentage: Number },
    topReason: String,
    cancellationRate: Number
  },
  
  // Timing analysis
  timingAnalysis: {
    byHour: [{
      hour: { type: Number, min: 0, max: 23 },
      orderCount: Number,
      percentage: Number
    }],
    byDayOfWeek: [{
      day: String,
      orderCount: Number,
      percentage: Number
    }],
    byTimeSlot: {
      morning: { count: Number, percentage: Number },
      afternoon: { count: Number, percentage: Number },
      evening: { count: Number, percentage: Number },
      night: { count: Number, percentage: Number }
    },
    peakHour: { hour: Number, orderCount: Number },
    slowestHour: { hour: Number, orderCount: Number }
  },
  
  // Order sources
  orderSources: {
    android: { count: Number, percentage: Number },
    ios: { count: Number, percentage: Number },
    web: { count: Number, percentage: Number },
    mobileWeb: { count: Number, percentage: Number }
  },
  
  // Payment methods
  paymentMethods: {
    cod: { count: Number, percentage: Number, totalValue: Number },
    online: { count: Number, percentage: Number, totalValue: Number },
    wallet: { count: Number, percentage: Number, totalValue: Number },
    upi: { count: Number, percentage: Number, totalValue: Number }
  },
  
  calculatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

orderAnalyticsSchema.index({ date: -1, periodType: 1 });

const OrderAnalytics = mongoose.model('OrderAnalytics', orderAnalyticsSchema);


// ============================================
// 3. REVENUE ANALYTICS MODEL
// ============================================
const revenueAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'],
    required: true
  },
  
  // Overall revenue
  totalRevenue: { type: Number, default: 0 },
  
  // Revenue breakdown
  revenueBreakdown: {
    orderValue: { type: Number, default: 0 },
    commission: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    platformFee: { type: Number, default: 0 },
    packagingFee: { type: Number, default: 0 },
    surgeCharges: { type: Number, default: 0 }
  },
  
  // Revenue by category
  byCategory: [{
    categoryName: String,
    revenue: Number,
    orders: Number,
    percentage: Number,
    averageOrderValue: Number
  }],
  
  // Revenue by restaurant
  topRestaurants: [{
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    restaurantName: String,
    revenue: Number,
    orders: Number,
    commission: Number,
    percentage: Number
  }],
  
  // Revenue by area
  byArea: [{
    city: String,
    state: String,
    revenue: Number,
    orders: Number,
    percentage: Number
  }],
  
  // Commission analysis
  commissionAnalysis: {
    totalCommission: { type: Number, default: 0 },
    averageCommissionRate: { type: Number, default: 0 },
    byRate: [{
      rate: Number,
      revenue: Number,
      percentage: Number
    }],
    topCommissionGenerators: [{
      restaurantId: mongoose.Schema.Types.ObjectId,
      restaurantName: String,
      commission: Number,
      percentage: Number
    }]
  },
  
  // Growth metrics
  growth: {
    revenueGrowth: Number,
    commissionGrowth: Number,
    orderValueGrowth: Number,
    comparisonPeriod: {
      revenue: Number,
      orders: Number
    }
  },
  
  calculatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

revenueAnalyticsSchema.index({ date: -1, periodType: 1 });

const RevenueAnalytics = mongoose.model('RevenueAnalytics', revenueAnalyticsSchema);


// ============================================
// 4. RESTAURANT ANALYTICS MODEL
// ============================================
const restaurantAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    required: true
  },
  
  // Overall metrics
  overallMetrics: {
    totalRestaurants: { type: Number, default: 0 },
    activeRestaurants: { type: Number, default: 0 },
    newRestaurants: { type: Number, default: 0 },
    suspendedRestaurants: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    averageOrdersPerRestaurant: { type: Number, default: 0 }
  },
  
  // Top performers
  topPerformers: [{
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    restaurantName: String,
    orders: Number,
    revenue: Number,
    rating: Number,
    acceptanceRate: Number,
    rank: Number
  }],
  
  // Underperformers
  underperformers: [{
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    restaurantName: String,
    orders: Number,
    revenue: Number,
    rating: Number,
    issues: [String]
  }],
  
  // Rating distribution
  ratingDistribution: {
    fiveStar: { count: Number, percentage: Number },
    fourStar: { count: Number, percentage: Number },
    threeStar: { count: Number, percentage: Number },
    twoStar: { count: Number, percentage: Number },
    oneStar: { count: Number, percentage: Number }
  },
  
  // Performance metrics
  performanceMetrics: {
    averageAcceptanceRate: { type: Number, default: 0 },
    averagePreparationTime: { type: Number, default: 0 },
    averageRejectionRate: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 }
  },
  
  // Category performance
  categoryPerformance: [{
    category: String,
    restaurantCount: Number,
    totalOrders: Number,
    totalRevenue: Number,
    averageRating: Number
  }],
  
  calculatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

restaurantAnalyticsSchema.index({ date: -1, periodType: 1 });

const RestaurantAnalytics = mongoose.model('RestaurantAnalytics', restaurantAnalyticsSchema);


// ============================================
// 5. DELIVERY ANALYTICS MODEL
// ============================================
const deliveryAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    required: true
  },
  
  // Overall metrics
  overallMetrics: {
    totalPartners: { type: Number, default: 0 },
    activePartners: { type: Number, default: 0 },
    onlinePartners: { type: Number, default: 0 },
    totalDeliveries: { type: Number, default: 0 },
    completedDeliveries: { type: Number, default: 0 },
    averageDeliveryTime: { type: Number, default: 0 },
    onTimeDeliveryRate: { type: Number, default: 0 }
  },
  
  // Top performers
  topPerformers: [{
    partnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryPartner' },
    partnerName: String,
    deliveries: Number,
    earnings: Number,
    rating: Number,
    onTimeRate: Number
  }],
  
  // Delivery time analysis
  deliveryTimeAnalysis: {
    averageTime: { type: Number, default: 0 },
    medianTime: { type: Number, default: 0 },
    lessThan15Min: { count: Number, percentage: Number },
    between15And30Min: { count: Number, percentage: Number },
    between30And45Min: { count: Number, percentage: Number },
    moreThan45Min: { count: Number, percentage: Number }
  },
  
  // On-time delivery
  onTimeDelivery: {
    onTimeCount: { type: Number, default: 0 },
    lateCount: { type: Number, default: 0 },
    onTimeRate: { type: Number, default: 0 },
    averageDelayTime: { type: Number, default: 0 }
  },
  
  // Partner earnings
  partnerEarnings: {
    totalEarnings: { type: Number, default: 0 },
    averageEarningsPerPartner: { type: Number, default: 0 },
    averageEarningsPerDelivery: { type: Number, default: 0 },
    highestEarner: {
      partnerId: mongoose.Schema.Types.ObjectId,
      earnings: Number
    }
  },
  
  // Zone coverage
  zoneCoverage: [{
    zone: String,
    partnersAvailable: Number,
    deliveriesCompleted: Number,
    averageDeliveryTime: Number
  }],
  
  // Efficiency metrics
  efficiencyMetrics: {
    averageOrdersPerPartner: { type: Number, default: 0 },
    averageDistancePerDelivery: { type: Number, default: 0 },
    averageAcceptanceRate: { type: Number, default: 0 },
    averageCompletionRate: { type: Number, default: 0 }
  },
  
  calculatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

deliveryAnalyticsSchema.index({ date: -1, periodType: 1 });

const DeliveryAnalytics = mongoose.model('DeliveryAnalytics', deliveryAnalyticsSchema);


// ============================================
// 6. GEOGRAPHIC ANALYTICS MODEL
// ============================================
const geographicAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  periodType: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly'],
    required: true
  },
  
  // Area-wise performance
  areaPerformance: [{
    city: String,
    state: String,
    pincode: String,
    totalOrders: Number,
    totalRevenue: Number,
    averageOrderValue: Number,
    activeRestaurants: Number,
    activePartners: Number,
    activeCustomers: Number,
    topRestaurant: {
      restaurantId: mongoose.Schema.Types.ObjectId,
      restaurantName: String,
      orders: Number
    }
  }],
  
  // Heat map data
  heatMapData: [{
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: [Number] // [longitude, latitude]
    },
    orderCount: Number,
    revenue: Number,
    intensity: Number // 0-100
  }],
  
  // Demand zones
  demandZones: [{
    zone: String,
    city: String,
    orderDensity: Number, // orders per sq km
    peakHours: [Number],
    averageOrderValue: Number,
    growthRate: Number
  }],
  
  // Coverage analysis
  coverageAnalysis: [{
    area: String,
    city: String,
    isCovered: Boolean,
    restaurantCount: Number,
    partnerCount: Number,
    potentialDemand: Number,
    expansionPriority: { type: String, enum: ['High', 'Medium', 'Low'] }
  }],
  
  // Top performing cities
  topCities: [{
    city: String,
    state: String,
    orders: Number,
    revenue: Number,
    growth: Number,
    rank: Number
  }],
  
  calculatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

geographicAnalyticsSchema.index({ date: -1, periodType: 1 });
geographicAnalyticsSchema.index({ 'heatMapData.location': '2dsphere' });

const GeographicAnalytics = mongoose.model('GeographicAnalytics', geographicAnalyticsSchema);


// ============================================
// 7. REPORT TEMPLATE MODEL
// ============================================
const reportTemplateSchema = new mongoose.Schema({
  templateId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `RPT${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;
    }
  },
  
  templateName: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  
  description: {
    type: String,
    trim: true
  },
  
  // Report type
  reportType: {
    type: String,
    enum: [
      'Platform Overview',
      'Order Report',
      'Revenue Report',
      'Restaurant Performance',
      'Delivery Performance',
      'Customer Analytics',
      'Geographic Analysis',
      'Custom Report'
    ],
    required: true
  },
  
  // Report configuration
  configuration: {
    // Data sources
    dataSources: [{
      type: String,
      enum: ['Orders', 'Customers', 'Restaurants', 'Partners', 'Revenue', 'Analytics']
    }],
    
    // Metrics to include
    metrics: [{
      metricName: String,
      displayName: String,
      dataType: { type: String, enum: ['Number', 'Currency', 'Percentage', 'Time'] },
      aggregation: { type: String, enum: ['Sum', 'Average', 'Count', 'Min', 'Max'] }
    }],
    
    // Filters
    filters: {
      dateRange: {
        type: { type: String, enum: ['Last 7 Days', 'Last 30 Days', 'Last Month', 'Custom'] },
        customStart: Date,
        customEnd: Date
      },
      categories: [String],
      areas: [String],
      restaurants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' }]
    },
    
    // Grouping
    groupBy: {
      type: String,
      enum: ['None', 'Day', 'Week', 'Month', 'Category', 'Restaurant', 'Area']
    },
    
    // Sorting
    sortBy: {
      field: String,
      order: { type: String, enum: ['Ascending', 'Descending'] }
    },
    
    // Visualization
    visualizations: [{
      chartType: {
        type: String,
        enum: ['Line Chart', 'Bar Chart', 'Pie Chart', 'Table', 'Heatmap', 'Donut Chart']
      },
      dataField: String,
      title: String
    }]
  },
  
  // Schedule settings
  schedule: {
    isScheduled: { type: Boolean, default: false },
    frequency: {
      type: String,
      enum: ['Daily', 'Weekly', 'Monthly', 'Quarterly'],
      default: null
    },
    time: { type: String, default: '09:00' }, // HH:mm format
    dayOfWeek: { type: Number, min: 0, max: 6, default: null }, // 0 = Sunday
    dayOfMonth: { type: Number, min: 1, max: 31, default: null },
    recipients: [{
      email: String,
      name: String
    }],
    lastRunAt: Date,
    nextRunAt: Date
  },
  
  // Export settings
  exportSettings: {
    format: {
      type: String,
      enum: ['PDF', 'Excel', 'CSV'],
      default: 'PDF'
    },
    includeCharts: { type: Boolean, default: true },
    includeRawData: { type: Boolean, default: true }
  },
  
  // Template metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  
  isPublic: { type: Boolean, default: false },
  isSystemTemplate: { type: Boolean, default: false },
  
  // Usage statistics
  usageStats: {
    timesGenerated: { type: Number, default: 0 },
    lastGeneratedAt: Date
  },
  
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }
}, {
  timestamps: true
});

reportTemplateSchema.index({ templateName: 1 });
reportTemplateSchema.index({ reportType: 1 });
reportTemplateSchema.index({ 'schedule.isScheduled': 1, 'schedule.nextRunAt': 1 });

const ReportTemplate = mongoose.model('ReportTemplate', reportTemplateSchema);


// ============================================
// 8. GENERATED REPORT MODEL (History)
// ============================================
const generatedReportSchema = new mongoose.Schema({
  reportId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `GEN${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 1000)}`;
    }
  },
  
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ReportTemplate',
    default: null
  },
  
  reportName: {
    type: String,
    required: true
  },
  
  reportType: {
    type: String,
    required: true
  },
  
  // Date range covered
  dateRange: {
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true }
  },
  
  // Report data
  data: {
    type: mongoose.Schema.Types.Mixed
  },
  
  // File information
  fileInfo: {
    fileName: String,
    fileUrl: String,
    fileSize: Number,
    format: String,
    generatedAt: { type: Date, default: Date.now }
  },
  
  // Generation metadata
  generatedBy: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'generatedBy.userType'
    },
    userType: {
      type: String,
      enum: ['Admin', 'System'],
      default: 'Admin'
    },
    userName: String
  },
  
  generationMode: {
    type: String,
    enum: ['Manual', 'Scheduled', 'API'],
    default: 'Manual'
  },
  
  status: {
    type: String,
    enum: ['Generating', 'Completed', 'Failed'],
    default: 'Completed'
  },
  
  executionTime: { type: Number, default: 0 }, // milliseconds
  
  isDeleted: { type: Boolean, default: false }
}, {
  timestamps: true
});

generatedReportSchema.index({ reportType: 1, 'dateRange.endDate': -1 });
generatedReportSchema.index({ 'generatedBy.userId': 1 });

const GeneratedReport = mongoose.model('GeneratedReport', generatedReportSchema);


// ============================================
// EXPORT ALL MODELS
// ============================================
module.exports = {
  PlatformAnalytics,
  OrderAnalytics,
  RevenueAnalytics,
  RestaurantAnalytics,
  DeliveryAnalytics,
  GeographicAnalytics,
  ReportTemplate,
  GeneratedReport
};