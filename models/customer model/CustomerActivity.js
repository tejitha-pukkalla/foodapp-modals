const mongoose = require('mongoose');

const customerActivitySchema = new mongoose.Schema({
  // ============================================
  // ACTIVITY ID
  // ============================================
  activityId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `ACT${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 1000)}`;
    }
  },
  
  // ============================================
  // CUSTOMER REFERENCE
  // ============================================
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Customer ID is required'],
    index: true
  },
  
  // ============================================
  // ACTIVITY TYPE
  // ============================================
  activityType: {
    type: String,
    enum: [
      // Account Activities
      'Account Created',
      'Login',
      'Logout',
      'Password Changed',
      'Password Reset Requested',
      'Password Reset Completed',
      'Email Verified',
      'Phone Verified',
      'Profile Updated',
      'Profile Image Updated',
      
      // Order Activities
      'Order Placed',
      'Order Confirmed',
      'Order Preparing',
      'Order Ready',
      'Order Picked Up',
      'Order Out for Delivery',
      'Order Delivered',
      'Order Cancelled',
      'Order Failed',
      'Order Rated',
      'Order Reviewed',
      
      // Payment Activities
      'Payment Initiated',
      'Payment Success',
      'Payment Failed',
      'Payment Refunded',
      'Refund Requested',
      'Refund Processed',
      'Wallet Credited',
      'Wallet Debited',
      
      // Address Activities
      'Address Added',
      'Address Updated',
      'Address Deleted',
      'Address Set as Default',
      
      // Promotional Activities
      'Promo Code Applied',
      'Promo Code Failed',
      'Coupon Used',
      'Referral Code Used',
      'Referral Earned',
      'Loyalty Points Earned',
      'Loyalty Points Redeemed',
      
      // Review & Feedback
      'Review Posted',
      'Review Updated',
      'Review Deleted',
      'Complaint Filed',
      'Complaint Resolved',
      'Rating Given',
      
      // Support Activities
      'Support Ticket Created',
      'Support Ticket Updated',
      'Support Ticket Resolved',
      'Support Ticket Closed',
      'Chat Started',
      'Chat Ended',
      
      // Restaurant Activities
      'Restaurant Viewed',
      'Restaurant Favorited',
      'Restaurant Unfavorited',
      'Menu Viewed',
      'Item Added to Cart',
      'Item Removed from Cart',
      'Cart Cleared',
      
      // Account Management
      'Account Blocked',
      'Account Unblocked',
      'Account Suspended',
      'Account Reactivated',
      'Account Deleted',
      
      // Notification Activities
      'Notification Sent',
      'Notification Opened',
      'Notification Clicked',
      'Email Sent',
      'SMS Sent',
      'Push Notification Sent',
      
      // Search & Browse
      'Search Performed',
      'Filter Applied',
      'Category Browsed',
      'Cuisine Selected',
      
      // Other
      'App Opened',
      'App Closed',
      'Session Started',
      'Session Ended',
      'Feature Used',
      'Error Occurred'
    ],
    required: [true, 'Activity type is required'],
    index: true
  },
  
  // ============================================
  // ACTIVITY CATEGORY (For grouping)
  // ============================================
  category: {
    type: String,
    enum: [
      'Account',
      'Order',
      'Payment',
      'Address',
      'Promotion',
      'Review',
      'Support',
      'Restaurant',
      'Notification',
      'Browse',
      'System'
    ],
    required: true,
    index: true
  },
  
  // ============================================
  // ACTIVITY DESCRIPTION
  // ============================================
  description: {
    type: String,
    required: [true, 'Activity description is required'],
    trim: true,
    maxlength: 1000
  },
  
  shortDescription: {
    type: String,
    trim: true,
    maxlength: 200
  },
  
  // ============================================
  // METADATA (Flexible data storage)
  // ============================================
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  
  // ============================================
  // RELATED ENTITIES
  // ============================================
  relatedEntities: {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null,
      index: true
    },
    
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      default: null,
      index: true
    },
    
    partnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DeliveryPartner',
      default: null
    },
    
    addressId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Address',
      default: null
    },
    
    promoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Promo',
      default: null
    },
    
    reviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomerFeedback',
      default: null
    },
    
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'SupportTicket',
      default: null
    },
    
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Campaign',
      default: null
    }
  },
  
  // ============================================
  // ACTIVITY STATUS
  // ============================================
  status: {
    type: String,
    enum: ['Success', 'Failed', 'Pending', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Success'
  },
  
  // ============================================
  // DEVICE & LOCATION INFO
  // ============================================
  deviceInfo: {
    device: {
      type: String,
      enum: ['Web', 'Android', 'iOS', 'Mobile Web'],
      default: 'Web'
    },
    
    deviceModel: {
      type: String,
      default: null
    },
    
    osVersion: {
      type: String,
      default: null
    },
    
    appVersion: {
      type: String,
      default: null
    },
    
    browser: {
      type: String,
      default: null
    },
    
    browserVersion: {
      type: String,
      default: null
    },
    
    screenResolution: {
      type: String,
      default: null
    }
  },
  
  // ============================================
  // NETWORK & SESSION INFO
  // ============================================
  networkInfo: {
    ipAddress: {
      type: String,
      default: null
    },
    
    userAgent: {
      type: String,
      default: null
    },
    
    sessionId: {
      type: String,
      default: null
    },
    
    connectionType: {
      type: String,
      enum: ['WiFi', '4G', '5G', '3G', '2G', 'Unknown'],
      default: 'Unknown'
    }
  },
  
  // ============================================
  // LOCATION INFO
  // ============================================
  locationInfo: {
    city: {
      type: String,
      default: null
    },
    
    state: {
      type: String,
      default: null
    },
    
    country: {
      type: String,
      default: 'India'
    },
    
    pincode: {
      type: String,
      default: null
    },
    
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: null
      }
    }
  },
  
  // ============================================
  // TIMING INFO
  // ============================================
  timing: {
    timestamp: {
      type: Date,
      default: Date.now,
      required: true,
      index: true
    },
    
    duration: {
      type: Number, // in milliseconds
      default: null
    },
    
    responseTime: {
      type: Number, // in milliseconds
      default: null
    }
  },
  
  // ============================================
  // ADDITIONAL DATA
  // ============================================
  additionalData: {
    // For Order activities
    orderValue: {
      type: Number,
      default: null
    },
    
    // For Payment activities
    paymentMethod: {
      type: String,
      enum: ['COD', 'Online', 'Wallet', 'UPI'],
      default: null
    },
    
    paymentAmount: {
      type: Number,
      default: null
    },
    
    transactionId: {
      type: String,
      default: null
    },
    
    // For Promo activities
    promoCode: {
      type: String,
      default: null
    },
    
    discountAmount: {
      type: Number,
      default: null
    },
    
    // For Review activities
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    },
    
    // For Search activities
    searchQuery: {
      type: String,
      default: null
    },
    
    searchResults: {
      type: Number,
      default: null
    },
    
    // For Error activities
    errorCode: {
      type: String,
      default: null
    },
    
    errorMessage: {
      type: String,
      default: null
    },
    
    stackTrace: {
      type: String,
      default: null
    }
  },
  
  // ============================================
  // ADMIN INFO (If action performed by admin)
  // ============================================
  performedBy: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'performedBy.userType',
      default: null
    },
    
    userType: {
      type: String,
      enum: ['Customer', 'Admin', 'System'],
      default: 'Customer'
    },
    
    userName: {
      type: String,
      default: null
    }
  },
  
  // ============================================
  // FLAGS
  // ============================================
  isImportant: {
    type: Boolean,
    default: false
  },
  
  isSensitive: {
    type: Boolean,
    default: false
  },
  
  isAnomaly: {
    type: Boolean,
    default: false // For suspicious activities
  },
  
  requiresAttention: {
    type: Boolean,
    default: false
  },
  
  // ============================================
  // VISIBILITY
  // ============================================
  visibleToCustomer: {
    type: Boolean,
    default: true
  },
  
  // ============================================
  // TAGS (For custom categorization)
  // ============================================
  tags: [{
    type: String,
    trim: true
  }],
  
  // ============================================
  // RETENTION (Auto-delete old activities)
  // ============================================
  expiresAt: {
    type: Date,
    default: function() {
      // Default: Keep for 90 days
      return new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    },
    index: true
  }
  
}, {
  timestamps: false // We're using timing.timestamp instead
});

// ============================================
// INDEXES
// ============================================
customerActivitySchema.index({ customerId: 1, 'timing.timestamp': -1 });
customerActivitySchema.index({ activityType: 1, 'timing.timestamp': -1 });
customerActivitySchema.index({ category: 1, 'timing.timestamp': -1 });
customerActivitySchema.index({ 'relatedEntities.orderId': 1 });
customerActivitySchema.index({ 'relatedEntities.restaurantId': 1 });
customerActivitySchema.index({ status: 1 });
customerActivitySchema.index({ isImportant: 1 });
customerActivitySchema.index({ isAnomaly: 1 });
customerActivitySchema.index({ requiresAttention: 1 });
customerActivitySchema.index({ expiresAt: 1 }); // For TTL
customerActivitySchema.index({ 'networkInfo.ipAddress': 1 });
customerActivitySchema.index({ 'deviceInfo.device': 1 });
customerActivitySchema.index({ 'timing.timestamp': -1 }); // For recent activities

// Geospatial index for location-based queries
customerActivitySchema.index({ 'locationInfo.coordinates': '2dsphere' });

// ============================================
// VIRTUALS
// ============================================

// Activity age (in days)
customerActivitySchema.virtual('ageInDays').get(function() {
  const diffTime = Math.abs(new Date() - new Date(this.timing.timestamp));
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Activity age (in hours)
customerActivitySchema.virtual('ageInHours').get(function() {
  const diffTime = Math.abs(new Date() - new Date(this.timing.timestamp));
  return Math.floor(diffTime / (1000 * 60 * 60));
});

// Days until expiry
customerActivitySchema.virtual('daysUntilExpiry').get(function() {
  if (!this.expiresAt) return null;
  const diffTime = this.expiresAt - new Date();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// ============================================
// MIDDLEWARE
// ============================================

// Set category based on activity type
customerActivitySchema.pre('save', function(next) {
  if (!this.category) {
    const activityType = this.activityType;
    
    if (activityType.includes('Login') || activityType.includes('Account') || 
        activityType.includes('Profile') || activityType.includes('Password') ||
        activityType.includes('Email Verified') || activityType.includes('Phone Verified')) {
      this.category = 'Account';
    }
    else if (activityType.includes('Order')) {
      this.category = 'Order';
    }
    else if (activityType.includes('Payment') || activityType.includes('Refund') || 
             activityType.includes('Wallet')) {
      this.category = 'Payment';
    }
    else if (activityType.includes('Address')) {
      this.category = 'Address';
    }
    else if (activityType.includes('Promo') || activityType.includes('Coupon') || 
             activityType.includes('Referral') || activityType.includes('Loyalty')) {
      this.category = 'Promotion';
    }
    else if (activityType.includes('Review') || activityType.includes('Rating') || 
             activityType.includes('Complaint')) {
      this.category = 'Review';
    }
    else if (activityType.includes('Support') || activityType.includes('Ticket') || 
             activityType.includes('Chat')) {
      this.category = 'Support';
    }
    else if (activityType.includes('Restaurant') || activityType.includes('Menu') || 
             activityType.includes('Cart') || activityType.includes('Item') || 
             activityType.includes('Favorited')) {
      this.category = 'Restaurant';
    }
    else if (activityType.includes('Notification') || activityType.includes('Email Sent') || 
             activityType.includes('SMS Sent') || activityType.includes('Push')) {
      this.category = 'Notification';
    }
    else if (activityType.includes('Search') || activityType.includes('Browse') || 
             activityType.includes('Filter') || activityType.includes('Category')) {
      this.category = 'Browse';
    }
    else {
      this.category = 'System';
    }
  }
  
  // Set short description if not provided
  if (!this.shortDescription) {
    this.shortDescription = this.description.substring(0, 200);
  }
  
  next();
});

// ============================================
// METHODS
// ============================================

// Mark as important
customerActivitySchema.methods.markAsImportant = async function() {
  this.isImportant = true;
  await this.save();
  return this;
};

// Mark as anomaly
customerActivitySchema.methods.markAsAnomaly = async function() {
  this.isAnomaly = true;
  this.requiresAttention = true;
  await this.save();
  return this;
};

// Add tag
customerActivitySchema.methods.addTag = async function(tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag);
    await this.save();
  }
  return this;
};

// Remove tag
customerActivitySchema.methods.removeTag = async function(tag) {
  this.tags = this.tags.filter(t => t !== tag);
  await this.save();
  return this;
};

// ============================================
// STATICS
// ============================================

// Create activity log
customerActivitySchema.statics.logActivity = async function(data) {
  const activity = new this({
    customerId: data.customerId,
    activityType: data.activityType,
    description: data.description,
    shortDescription: data.shortDescription,
    metadata: data.metadata || {},
    relatedEntities: data.relatedEntities || {},
    status: data.status || 'Success',
    deviceInfo: data.deviceInfo || {},
    networkInfo: data.networkInfo || {},
    locationInfo: data.locationInfo || {},
    timing: {
      timestamp: data.timestamp || new Date(),
      duration: data.duration,
      responseTime: data.responseTime
    },
    additionalData: data.additionalData || {},
    performedBy: data.performedBy || { userType: 'Customer' },
    isImportant: data.isImportant || false,
    isSensitive: data.isSensitive || false,
    tags: data.tags || []
  });
  
  return await activity.save();
};

// Get recent activities for customer
customerActivitySchema.statics.getRecentActivities = function(customerId, limit = 50) {
  return this.find({ customerId })
    .sort({ 'timing.timestamp': -1 })
    .limit(limit);
};

// Get activities by type
customerActivitySchema.statics.getActivitiesByType = function(customerId, activityType, limit = 50) {
  return this.find({ customerId, activityType })
    .sort({ 'timing.timestamp': -1 })
    .limit(limit);
};

// Get activities by category
customerActivitySchema.statics.getActivitiesByCategory = function(customerId, category, limit = 50) {
  return this.find({ customerId, category })
    .sort({ 'timing.timestamp': -1 })
    .limit(limit);
};

// Get activities by date range
customerActivitySchema.statics.getActivitiesInRange = function(customerId, startDate, endDate) {
  return this.find({
    customerId,
    'timing.timestamp': {
      $gte: startDate,
      $lte: endDate
    }
  }).sort({ 'timing.timestamp': -1 });
};

// Get order-related activities
customerActivitySchema.statics.getOrderActivities = function(orderId) {
  return this.find({ 'relatedEntities.orderId': orderId })
    .sort({ 'timing.timestamp': 1 });
};

// Get important activities
customerActivitySchema.statics.getImportantActivities = function(customerId) {
  return this.find({ customerId, isImportant: true })
    .sort({ 'timing.timestamp': -1 });
};

// Get anomalous activities
customerActivitySchema.statics.getAnomalies = function(customerId) {
  return this.find({ customerId, isAnomaly: true })
    .sort({ 'timing.timestamp': -1 });
};

// Get activities requiring attention
customerActivitySchema.statics.getRequiringAttention = function(limit = 100) {
  return this.find({ requiresAttention: true })
    .sort({ 'timing.timestamp': -1 })
    .limit(limit)
    .populate('customerId', 'firstName lastName email phone');
};

// Search activities
customerActivitySchema.statics.searchActivities = function(customerId, searchTerm) {
  return this.find({
    customerId,
    $or: [
      { description: new RegExp(searchTerm, 'i') },
      { shortDescription: new RegExp(searchTerm, 'i') },
      { activityType: new RegExp(searchTerm, 'i') },
      { tags: new RegExp(searchTerm, 'i') }
    ]
  }).sort({ 'timing.timestamp': -1 });
};

// Get activity statistics
customerActivitySchema.statics.getActivityStats = async function(customerId, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const stats = await this.aggregate([
    {
      $match: {
        customerId: mongoose.Types.ObjectId(customerId),
        'timing.timestamp': { $gte: startDate }
      }
    },
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        latestActivity: { $max: '$timing.timestamp' }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);
  
  return stats;
};

// Get daily activity counts
customerActivitySchema.statics.getDailyActivityCounts = async function(customerId, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const counts = await this.aggregate([
    {
      $match: {
        customerId: mongoose.Types.ObjectId(customerId),
        'timing.timestamp': { $gte: startDate }
      }
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$timing.timestamp' }
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);
  
  return counts;
};

// Clean up expired activities (Run as cron job)
customerActivitySchema.statics.cleanupExpired = async function() {
  const result = await this.deleteMany({
    expiresAt: { $lte: new Date() }
  });
  
  return result.deletedCount;
};

const CustomerActivity = mongoose.model('CustomerActivity', customerActivitySchema);

module.exports = CustomerActivity;