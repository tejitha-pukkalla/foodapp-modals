const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  // ============================================
  // ACTIVITY IDENTIFIER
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
  // ACTIVITY TYPE & CATEGORY
  // ============================================
  activityType: {
    type: String,
    enum: [
      // Registration Activities
      'Restaurant Registration',
      'Partner Registration',
      'Customer Registration',
      
      // Approval Activities
      'Restaurant Approved',
      'Restaurant Rejected',
      'Partner Approved',
      'Partner Rejected',
      
      // Order Activities
      'High Value Order',
      'Order Cancelled',
      'Order Delivered',
      'Bulk Cancellation',
      
      // Financial Activities
      'Payout Requested',
      'Payout Processed',
      'Payout Failed',
      'High Value Transaction',
      'Payment Gateway Issue',
      
      // Rating & Review
      'Low Rating Received',
      'Complaint Filed',
      'Dispute Raised',
      
      // User Activities
      'VIP Customer',
      'Customer Milestone',
      'Restaurant Milestone',
      'Partner Milestone',
      
      // System Activities
      'System Alert',
      'Platform Milestone',
      'Feature Launch',
      'Maintenance Started',
      'Maintenance Completed',
      
      // Admin Activities
      'Admin Action',
      'Settings Changed',
      'Bulk Operation',
      
      // Performance
      'Peak Traffic',
      'Low Partner Availability',
      'High Cancellation Rate',
      
      // Other
      'Other'
    ],
    required: true,
    index: true
  },

  category: {
    type: String,
    enum: [
      'Registration',
      'Approval',
      'Order',
      'Financial',
      'Review',
      'User',
      'System',
      'Admin',
      'Performance',
      'Alert'
    ],
    required: true,
    index: true
  },

  // ============================================
  // PRIORITY & URGENCY
  // ============================================
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium',
    index: true
  },

  requiresAction: {
    type: Boolean,
    default: false,
    index: true
  },

  actionUrl: {
    type: String,
    default: null // URL to navigate to when clicked
  },

  actionLabel: {
    type: String,
    default: null // Label for action button (e.g., "Review Application")
  },

  // ============================================
  // ACTIVITY DETAILS
  // ============================================
  title: {
    type: String,
    required: true,
    maxlength: 200
  },

  description: {
    type: String,
    required: true,
    maxlength: 1000
  },

  shortDescription: {
    type: String,
    maxlength: 150,
    default: function() {
      return this.description.substring(0, 150);
    }
  },

  // ============================================
  // RELATED ENTITIES
  // ============================================
  relatedEntities: {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      default: null,
      index: true
    },
    restaurantName: String,

    partnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DeliveryPartner',
      default: null,
      index: true
    },
    partnerName: String,

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      default: null,
      index: true
    },
    customerName: String,

    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      default: null,
      index: true
    },
    orderNumber: String,

    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null
    },
    adminName: String,

    payoutId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payout',
      default: null
    },

    disputeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dispute',
      default: null
    }
  },

  // ============================================
  // ACTIVITY METADATA
  // ============================================
  metadata: {
    // For order activities
    orderValue: {
      type: Number,
      default: null
    },

    // For payout activities
    payoutAmount: {
      type: Number,
      default: null
    },

    // For rating activities
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    },

    // For milestone activities
    milestoneValue: {
      type: Number,
      default: null
    },

    milestoneType: {
      type: String,
      enum: ['Orders', 'Revenue', 'Users', 'Restaurants', 'Partners', 'Other'],
      default: null
    },

    // For cancellation activities
    cancellationReason: String,

    // For rejection activities
    rejectionReason: String,

    // For location-based activities
    location: {
      area: String,
      city: String,
      state: String
    },

    // Additional custom data
    customData: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },

  // ============================================
  // TIMING
  // ============================================
  timestamp: {
    type: Date,
    default: Date.now,
    required: true,
    index: true
  },

  // ============================================
  // VISIBILITY & DISPLAY
  // ============================================
  isVisible: {
    type: Boolean,
    default: true,
    index: true
  },

  isPinned: {
    type: Boolean,
    default: false,
    index: true
  },

  isRead: {
    type: Boolean,
    default: false,
    index: true
  },

  readAt: {
    type: Date,
    default: null
  },

  readBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },

  // ============================================
  // ICON & COLOR
  // ============================================
  icon: {
    type: String,
    default: '📋'
  },

  color: {
    type: String,
    enum: ['blue', 'green', 'yellow', 'red', 'purple', 'gray'],
    default: 'blue'
  },

  // ============================================
  // TAGS
  // ============================================
  tags: [{
    type: String,
    trim: true
  }],

  // ============================================
  // EXPIRY (Auto-delete old activities)
  // ============================================
  expiresAt: {
    type: Date,
    default: function() {
      // Default: Keep for 30 days
      return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    },
    index: true
  }
}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
activityLogSchema.index({ timestamp: -1 });
activityLogSchema.index({ category: 1, timestamp: -1 });
activityLogSchema.index({ priority: 1, timestamp: -1 });
activityLogSchema.index({ requiresAction: 1, isRead: -1, timestamp: -1 });
activityLogSchema.index({ isPinned: -1, timestamp: -1 });
activityLogSchema.index({ isVisible: 1, timestamp: -1 });

// TTL index for auto-deletion
activityLogSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Text index for search
activityLogSchema.index({
  title: 'text',
  description: 'text',
  'relatedEntities.restaurantName': 'text',
  'relatedEntities.customerName': 'text'
});

// ============================================
// VIRTUALS
// ============================================

// Time ago (human readable)
activityLogSchema.virtual('timeAgo').get(function() {
  const now = new Date();
  const diff = Math.floor((now - this.timestamp) / 1000); // seconds

  if (diff < 60) return `${diff} seconds ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;
  return this.timestamp.toLocaleDateString();
});

// Is recent (less than 1 hour old)
activityLogSchema.virtual('isRecent').get(function() {
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  return this.timestamp >= hourAgo;
});

// Days until expiry
activityLogSchema.virtual('daysUntilExpiry').get(function() {
  if (!this.expiresAt) return null;
  const diff = this.expiresAt - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

// ============================================
// METHODS
// ============================================

// Mark as read
activityLogSchema.methods.markAsRead = async function(adminId) {
  this.isRead = true;
  this.readAt = new Date();
  this.readBy = adminId;
  await this.save();
  return this;
};

// Pin activity
activityLogSchema.methods.pin = async function() {
  this.isPinned = true;
  await this.save();
  return this;
};

// Unpin activity
activityLogSchema.methods.unpin = async function() {
  this.isPinned = false;
  await this.save();
  return this;
};

// Hide activity
activityLogSchema.methods.hide = async function() {
  this.isVisible = false;
  await this.save();
  return this;
};

// Add tag
activityLogSchema.methods.addTag = async function(tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag);
    await this.save();
  }
  return this;
};

// ============================================
// STATICS
// ============================================

// Create activity log
activityLogSchema.statics.log = async function(data) {
  const activity = new this({
    activityType: data.activityType,
    category: data.category,
    priority: data.priority || 'Medium',
    requiresAction: data.requiresAction || false,
    actionUrl: data.actionUrl,
    actionLabel: data.actionLabel,
    title: data.title,
    description: data.description,
    relatedEntities: data.relatedEntities || {},
    metadata: data.metadata || {},
    icon: data.icon,
    color: data.color,
    tags: data.tags || [],
    timestamp: data.timestamp || new Date()
  });

  return await activity.save();
};

// Get recent activities
activityLogSchema.statics.getRecent = function(limit = 50) {
  return this.find({
    isVisible: true
  })
  .sort({ isPinned: -1, timestamp: -1 })
  .limit(limit)
  .populate('relatedEntities.restaurantId', 'restaurantName')
  .populate('relatedEntities.customerId', 'firstName lastName')
  .populate('relatedEntities.partnerId', 'firstName lastName');
};

// Get by category
activityLogSchema.statics.getByCategory = function(category, limit = 50) {
  return this.find({
    category,
    isVisible: true
  })
  .sort({ timestamp: -1 })
  .limit(limit);
};

// Get by priority
activityLogSchema.statics.getByPriority = function(priority, limit = 50) {
  return this.find({
    priority,
    isVisible: true
  })
  .sort({ timestamp: -1 })
  .limit(limit);
};

// Get requiring action
activityLogSchema.statics.getRequiringAction = function(limit = 50) {
  return this.find({
    requiresAction: true,
    isRead: false,
    isVisible: true
  })
  .sort({ priority: 1, timestamp: -1 })
  .limit(limit);
};

// Get unread activities
activityLogSchema.statics.getUnread = function(limit = 50) {
  return this.find({
    isRead: false,
    isVisible: true
  })
  .sort({ timestamp: -1 })
  .limit(limit);
};

// Get pinned activities
activityLogSchema.statics.getPinned = function() {
  return this.find({
    isPinned: true,
    isVisible: true
  })
  .sort({ timestamp: -1 });
};

// Get by date range
activityLogSchema.statics.getByDateRange = function(startDate, endDate, limit = 100) {
  return this.find({
    timestamp: {
      $gte: startDate,
      $lte: endDate
    },
    isVisible: true
  })
  .sort({ timestamp: -1 })
  .limit(limit);
};

// Search activities
activityLogSchema.statics.search = function(searchTerm, limit = 50) {
  return this.find({
    $text: { $search: searchTerm },
    isVisible: true
  })
  .sort({ score: { $meta: 'textScore' }, timestamp: -1 })
  .limit(limit);
};

// Mark all as read
activityLogSchema.statics.markAllAsRead = async function(adminId) {
  const result = await this.updateMany(
    { isRead: false, isVisible: true },
    { 
      $set: { 
        isRead: true, 
        readAt: new Date(),
        readBy: adminId 
      } 
    }
  );
  return result.modifiedCount;
};

// Clean up expired activities
activityLogSchema.statics.cleanupExpired = async function() {
  const result = await this.deleteMany({
    expiresAt: { $lte: new Date() }
  });
  return result.deletedCount;
};

// Get activity statistics
activityLogSchema.statics.getStats = async function(days = 7) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const stats = await this.aggregate([
    {
      $match: {
        timestamp: { $gte: startDate },
        isVisible: true
      }
    },
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        unreadCount: {
          $sum: { $cond: [{ $eq: ['$isRead', false] }, 1, 0] }
        },
        criticalCount: {
          $sum: { $cond: [{ $eq: ['$priority', 'Critical'] }, 1, 0] }
        },
        requiresActionCount: {
          $sum: { $cond: [{ $eq: ['$requiresAction', true] }, 1, 0] }
        }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  return stats;
};

// Helper: Log restaurant registration
activityLogSchema.statics.logRestaurantRegistration = async function(restaurant) {
  return await this.log({
    activityType: 'Restaurant Registration',
    category: 'Registration',
    priority: 'Medium',
    requiresAction: true,
    actionUrl: `/restaurants/pending/${restaurant._id}`,
    actionLabel: 'Review Application',
    title: 'New Restaurant Application',
    description: `"${restaurant.restaurantName}" submitted registration from ${restaurant.address.city}`,
    relatedEntities: {
      restaurantId: restaurant._id,
      restaurantName: restaurant.restaurantName
    },
    metadata: {
      location: {
        area: restaurant.address.area,
        city: restaurant.address.city,
        state: restaurant.address.state
      }
    },
    icon: '🍽️',
    color: 'blue',
    tags: ['Registration', 'Pending Approval']
  });
};

// Helper: Log payout request
activityLogSchema.statics.logPayoutRequest = async function(payout, restaurant) {
  return await this.log({
    activityType: 'Payout Requested',
    category: 'Financial',
    priority: 'High',
    requiresAction: true,
    actionUrl: `/payouts/pending/${payout._id}`,
    actionLabel: 'Process Payout',
    title: 'Payout Request',
    description: `${restaurant.restaurantName} requested payout of ₹${payout.amount.toLocaleString('en-IN')}`,
    relatedEntities: {
      restaurantId: restaurant._id,
      restaurantName: restaurant.restaurantName,
      payoutId: payout._id
    },
    metadata: {
      payoutAmount: payout.amount
    },
    icon: '💰',
    color: 'green',
    tags: ['Payout', 'Pending']
  });
};

// Helper: Log high value cancellation
activityLogSchema.statics.logHighValueCancellation = async function(order, customer) {
  return await this.log({
    activityType: 'Order Cancelled',
    category: 'Order',
    priority: 'High',
    requiresAction: true,
    actionUrl: `/orders/${order._id}`,
    actionLabel: 'View Details',
    title: 'High-Value Cancellation',
    description: `Order #${order.orderNumber} cancelled by customer - Value: ₹${order.totalAmount} - Reason: ${order.cancellationReason}`,
    relatedEntities: {
      orderId: order._id,
      orderNumber: order.orderNumber,
      customerId: customer._id,
      customerName: `${customer.firstName} ${customer.lastName}`
    },
    metadata: {
      orderValue: order.totalAmount,
      cancellationReason: order.cancellationReason
    },
    icon: '⚠️',
    color: 'red',
    tags: ['Cancellation', 'High Value']
  });
};

// Helper: Log low rating
activityLogSchema.statics.logLowRating = async function(review, restaurant, customer) {
  return await this.log({
    activityType: 'Low Rating Received',
    category: 'Review',
    priority: 'Medium',
    requiresAction: true,
    actionUrl: `/reviews/${review._id}`,
    actionLabel: 'View Complaint',
    title: 'Low Rating Alert',
    description: `${restaurant.restaurantName} received ${review.rating}-star rating from ${customer.firstName} ${customer.lastName.charAt(0)}. - Issue: ${review.complaintDetails?.complaintType || 'General'}`,
    relatedEntities: {
      restaurantId: restaurant._id,
      restaurantName: restaurant.restaurantName,
      customerId: customer._id,
      customerName: `${customer.firstName} ${customer.lastName}`
    },
    metadata: {
      rating: review.rating
    },
    icon: '⭐',
    color: 'red',
    tags: ['Rating', 'Complaint']
  });
};

// Helper: Log milestone
activityLogSchema.statics.logMilestone = async function(milestoneType, value, description) {
  return await this.log({
    activityType: 'Platform Milestone',
    category: 'System',
    priority: 'Low',
    requiresAction: false,
    title: 'Milestone Achieved',
    description: description,
    metadata: {
      milestoneType,
      milestoneValue: value
    },
    icon: '📈',
    color: 'green',
    tags: ['Milestone', 'Achievement']
  });
};

// Helper: Log VIP customer
activityLogSchema.statics.logVIPCustomer = async function(customer) {
  return await this.log({
    activityType: 'VIP Customer',
    category: 'User',
    priority: 'Low',
    requiresAction: false,
    actionUrl: `/customers/${customer._id}`,
    actionLabel: 'View Profile',
    title: 'VIP Customer',
    description: `${customer.firstName} ${customer.lastName} (${customer.customerId}) became VIP - LTV: ₹${customer.stats.lifetimeValue.toLocaleString('en-IN')} | ${customer.stats.totalOrders} orders completed`,
    relatedEntities: {
      customerId: customer._id,
      customerName: `${customer.firstName} ${customer.lastName}`
    },
    metadata: {
      milestoneType: 'VIP',
      milestoneValue: customer.stats.lifetimeValue
    },
    icon: '🎉',
    color: 'purple',
    tags: ['VIP', 'Customer']
  });
};

const ActivityLog = mongoose.model('ActivityLog', activityLogSchema);

module.exports = ActivityLog;