const mongoose = require('mongoose');

// ==================== ORDER SCHEMA ====================
const orderSchema = new mongoose.Schema({
  // Basic Order Information
  orderId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    default: () => `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`
  },
  
  orderNumber: {
    type: Number,
    unique: true,
    index: true
  },

  // Customer Details
  customer: {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true
    },
    name: String,
    phone: String,
    email: String,
    customerType: {
      type: String,
      enum: ['NEW', 'REGULAR', 'VIP', 'PREMIUM'],
      default: 'REGULAR'
    }
  },

  // Restaurant Details
  restaurant: {
    restaurantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
      index: true
    },
    name: String,
    phone: String,
    address: {
      street: String,
      area: String,
      city: String,
      state: String,
      pincode: String,
      landmark: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    distance: Number // in km
  },

  // Delivery Partner Details
  deliveryPartner: {
    partnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DeliveryPartner',
      index: true
    },
    name: String,
    phone: String,
    vehicleNumber: String,
    vehicleType: String,
    rating: Number,
    assignedAt: Date,
    acceptedAt: Date,
    reachedRestaurantAt: Date,
    pickedUpAt: Date,
    currentLocation: {
      latitude: Number,
      longitude: Number,
      lastUpdated: Date
    }
  },

  // Delivery Address
  deliveryAddress: {
    addressId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Address'
    },
    type: {
      type: String,
      enum: ['HOME', 'WORK', 'OTHER'],
      default: 'HOME'
    },
    flatNumber: String,
    building: String,
    street: String,
    area: String,
    city: String,
    state: String,
    pincode: String,
    landmark: String,
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    },
    deliveryInstructions: String
  },

  // Order Items
  items: [{
    itemId: mongoose.Schema.Types.ObjectId,
    name: String,
    description: String,
    category: String,
    quantity: { type: Number, required: true, min: 1 },
    basePrice: { type: Number, required: true },
    
    // Customizations
    customizations: [{
      name: String,
      options: [String],
      price: Number
    }],
    
    // Special Instructions
    specialInstructions: String,
    spiceLevel: {
      type: String,
      enum: ['MILD', 'MEDIUM', 'HOT', 'EXTRA_HOT']
    },
    
    // Pricing
    itemTotal: Number,
    discount: Number,
    taxAmount: Number,
    finalPrice: Number,
    
    // Status
    availability: {
      type: String,
      enum: ['AVAILABLE', 'UNAVAILABLE', 'REPLACED'],
      default: 'AVAILABLE'
    },
    replacementItem: {
      itemId: mongoose.Schema.Types.ObjectId,
      name: String,
      reason: String
    }
  }],

  // Pricing Details
  pricing: {
    // Item Costs
    itemTotal: { type: Number, required: true },
    itemDiscount: { type: Number, default: 0 },
    
    // Taxes
    cgst: { type: Number, default: 0 },
    sgst: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    
    // Charges
    packagingCharges: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    surgeFee: { type: Number, default: 0 },
    platformFee: { type: Number, default: 0 },
    handlingFee: { type: Number, default: 0 },
    
    // Discounts & Offers
    couponCode: String,
    couponDiscount: { type: Number, default: 0 },
    restaurantDiscount: { type: Number, default: 0 },
    platformDiscount: { type: Number, default: 0 },
    
    // Totals
    subtotal: { type: Number, required: true },
    totalDiscount: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    
    // Revenue Distribution
    platformCommission: { type: Number, default: 0 },
    platformCommissionPercent: { type: Number, default: 15 },
    platformEarnings: { type: Number, default: 0 },
    restaurantEarnings: { type: Number, default: 0 },
    deliveryPartnerEarnings: { type: Number, default: 0 },
    
    // Rounding
    roundOff: { type: Number, default: 0 },
    
    currency: { type: String, default: 'INR' }
  },

  // Payment Information
  payment: {
    method: {
      type: String,
      enum: ['COD', 'ONLINE', 'WALLET', 'UPI', 'CARD', 'NET_BANKING'],
      required: true
    },
    status: {
      type: String,
      enum: ['PENDING', 'SUCCESS', 'FAILED', 'REFUNDED', 'PARTIAL_REFUND'],
      default: 'PENDING',
      index: true
    },
    gateway: String, // PhonePe, Paytm, Razorpay, etc.
    transactionId: String,
    bankReference: String,
    upiId: String,
    cardLast4: String,
    
    // Payment Timeline
    initiatedAt: Date,
    completedAt: Date,
    failedAt: Date,
    
    // Refund Details
    refund: {
      status: {
        type: String,
        enum: ['NOT_INITIATED', 'INITIATED', 'PROCESSING', 'COMPLETED', 'FAILED']
      },
      amount: Number,
      reason: String,
      initiatedAt: Date,
      completedAt: Date,
      refundId: String,
      refundMethod: String
    },
    
    gatewayCharges: { type: Number, default: 0 },
    gatewayChargesPercent: { type: Number, default: 2 }
  },

  // Order Status & Tracking
  status: {
    current: {
      type: String,
      enum: [
        'PENDING',
        'PAYMENT_PENDING',
        'PAYMENT_FAILED',
        'CONFIRMED',
        'RESTAURANT_ACCEPTED',
        'RESTAURANT_REJECTED',
        'PREPARING',
        'READY_FOR_PICKUP',
        'SEARCHING_PARTNER',
        'PARTNER_ASSIGNED',
        'PARTNER_REACHED_RESTAURANT',
        'PICKED_UP',
        'OUT_FOR_DELIVERY',
        'NEAR_DELIVERY',
        'DELIVERED',
        'CANCELLED',
        'FAILED',
        'DISPUTED'
      ],
      required: true,
      default: 'PENDING',
      index: true
    },
    
    previousStatus: String,
    
    // Status Timestamps
    placedAt: { type: Date, required: true, default: Date.now, index: true },
    confirmedAt: Date,
    preparingAt: Date,
    readyAt: Date,
    pickedUpAt: Date,
    outForDeliveryAt: Date,
    deliveredAt: Date,
    cancelledAt: Date,
    failedAt: Date,
    
    // Estimated Times
    estimatedPreparationTime: Number, // in minutes
    estimatedDeliveryTime: Date,
    estimatedPickupTime: Date,
    
    // Actual Times
    actualPreparationTime: Number,
    actualDeliveryTime: Date,
    actualPickupTime: Date,
    
    // Delivery Performance
    isOnTime: Boolean,
    delayReason: String,
    delayDuration: Number, // in minutes
    
    // OTP for pickup/delivery
    pickupOTP: String,
    deliveryOTP: String,
    otpVerified: Boolean,
    otpVerifiedAt: Date
  },

  // Order Type
  orderType: {
    type: String,
    enum: ['DELIVERY', 'PICKUP', 'DINE_IN'],
    default: 'DELIVERY',
    required: true
  },

  // Scheduling
  scheduledOrder: {
    isScheduled: { type: Boolean, default: false },
    scheduledFor: Date,
    scheduledDate: String,
    scheduledTime: String
  },

  // Additional Information
  specialInstructions: String,
  giftMessage: String,
  
  // Ratings & Reviews
  rating: {
    overall: { type: Number, min: 0, max: 5 },
    food: { type: Number, min: 0, max: 5 },
    delivery: { type: Number, min: 0, max: 5 },
    packaging: { type: Number, min: 0, max: 5 },
    review: String,
    reviewAt: Date,
    helpful: { type: Number, default: 0 },
    notHelpful: { type: Number, default: 0 }
  },

  // Dispute Information
  dispute: {
    hasDispute: { type: Boolean, default: false, index: true },
    disputeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'OrderDispute'
    },
    disputeStatus: {
      type: String,
      enum: ['NONE', 'OPEN', 'UNDER_REVIEW', 'RESOLVED', 'CLOSED']
    },
    disputeRaisedAt: Date
  },

  // Cancellation Details
  cancellation: {
    isCancelled: { type: Boolean, default: false, index: true },
    cancelledBy: {
      type: String,
      enum: ['CUSTOMER', 'RESTAURANT', 'PARTNER', 'ADMIN', 'SYSTEM']
    },
    cancelledAt: Date,
    reason: String,
    reasonCode: String,
    detailedReason: String,
    refundAmount: Number,
    cancellationFee: Number,
    penaltyAppliedTo: String
  },

  // Failure Details
  failure: {
    isFailed: { type: Boolean, default: false, index: true },
    failureType: {
      type: String,
      enum: [
        'PAYMENT_FAILED',
        'RESTAURANT_REJECTED',
        'NO_PARTNER_AVAILABLE',
        'PARTNER_CANCELLED',
        'TECHNICAL_ERROR',
        'ADDRESS_UNREACHABLE',
        'CUSTOMER_UNAVAILABLE'
      ]
    },
    failureReason: String,
    failedAt: Date,
    retryAttempts: { type: Number, default: 0 },
    lastRetryAt: Date
  },

  // Partner Assignment History
  partnerAssignmentHistory: [{
    partnerId: mongoose.Schema.Types.ObjectId,
    partnerName: String,
    assignedAt: Date,
    status: {
      type: String,
      enum: ['ASSIGNED', 'ACCEPTED', 'REJECTED', 'CANCELLED', 'REASSIGNED']
    },
    rejectionReason: String,
    reassignmentReason: String
  }],

  // Notifications Sent
  notifications: [{
    type: {
      type: String,
      enum: ['SMS', 'EMAIL', 'PUSH', 'WHATSAPP']
    },
    recipient: String,
    template: String,
    status: String,
    sentAt: Date,
    deliveredAt: Date
  }],

  // Analytics & Tracking
  analytics: {
    // Order Source
    source: {
      type: String,
      enum: ['ANDROID_APP', 'IOS_APP', 'WEBSITE', 'PWA', 'ADMIN'],
      default: 'ANDROID_APP'
    },
    platform: String,
    appVersion: String,
    
    // User Session
    sessionId: String,
    deviceId: String,
    deviceType: String,
    
    // Marketing Attribution
    utmSource: String,
    utmMedium: String,
    utmCampaign: String,
    referralCode: String,
    
    // Order Metrics
    orderValue: Number,
    itemCount: Number,
    preparationTime: Number,
    deliveryTime: Number,
    totalTime: Number,
    
    // Performance Flags
    isPeakHour: Boolean,
    isSurgeTime: Boolean,
    isFirstOrder: Boolean,
    isRepeatCustomer: Boolean
  },

  // Admin Actions & Notes
  adminActions: [{
    actionType: {
      type: String,
      enum: [
        'MANUAL_ASSIGNMENT',
        'REASSIGNMENT',
        'CANCELLATION',
        'REFUND',
        'COMPENSATION',
        'STATUS_UPDATE',
        'NOTE_ADDED',
        'DISPUTE_RESOLVED'
      ]
    },
    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    performedByName: String,
    details: String,
    timestamp: { type: Date, default: Date.now }
  }],

  internalNotes: [{
    note: String,
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    addedByName: String,
    isPrivate: { type: Boolean, default: true },
    timestamp: { type: Date, default: Date.now }
  }],

  // Flags & Tags
  flags: {
    isUrgent: { type: Boolean, default: false },
    isVIP: { type: Boolean, default: false },
    needsAttention: { type: Boolean, default: false },
    isDelayed: { type: Boolean, default: false },
    hasIssue: { type: Boolean, default: false }
  },

  tags: [String],

  // Audit Trail
  auditLog: [{
    action: String,
    performedBy: String,
    performedByType: {
      type: String,
      enum: ['CUSTOMER', 'RESTAURANT', 'PARTNER', 'ADMIN', 'SYSTEM']
    },
    details: mongoose.Schema.Types.Mixed,
    timestamp: { type: Date, default: Date.now }
  }],

  // Soft Delete
  isDeleted: { type: Boolean, default: false, index: true },
  deletedAt: Date,
  deletedBy: mongoose.Schema.Types.ObjectId,

  // Timestamps
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  collection: 'orders'
});

// ==================== INDEXES ====================
orderSchema.index({ orderId: 1 });
orderSchema.index({ 'customer.customerId': 1, createdAt: -1 });
orderSchema.index({ 'restaurant.restaurantId': 1, createdAt: -1 });
orderSchema.index({ 'deliveryPartner.partnerId': 1, createdAt: -1 });
orderSchema.index({ 'status.current': 1, createdAt: -1 });
orderSchema.index({ 'payment.status': 1, createdAt: -1 });
orderSchema.index({ 'dispute.hasDispute': 1, 'dispute.disputeStatus': 1 });
orderSchema.index({ 'cancellation.isCancelled': 1, 'cancellation.cancelledAt': -1 });
orderSchema.index({ 'failure.isFailed': 1, 'failure.failureType': 1 });
orderSchema.index({ createdAt: -1 });
orderSchema.index({ 'deliveryAddress.pincode': 1, createdAt: -1 });
orderSchema.index({ 'pricing.totalAmount': 1 });

// ==================== VIRTUAL FIELDS ====================
orderSchema.virtual('isLive').get(function() {
  return ['OUT_FOR_DELIVERY', 'PICKED_UP', 'PARTNER_REACHED_RESTAURANT'].includes(this.status.current);
});

orderSchema.virtual('isPending').get(function() {
  return ['PENDING', 'PAYMENT_PENDING', 'CONFIRMED', 'PREPARING'].includes(this.status.current);
});

orderSchema.virtual('isCompleted').get(function() {
  return this.status.current === 'DELIVERED';
});

orderSchema.virtual('totalDuration').get(function() {
  if (this.status.deliveredAt && this.status.placedAt) {
    return Math.floor((this.status.deliveredAt - this.status.placedAt) / (1000 * 60)); // in minutes
  }
  return null;
});

// ==================== METHODS ====================
orderSchema.methods.updateStatus = function(newStatus, updatedBy) {
  this.status.previousStatus = this.status.current;
  this.status.current = newStatus;
  
  // Update timestamp based on status
  const statusTimestamps = {
    'CONFIRMED': 'confirmedAt',
    'PREPARING': 'preparingAt',
    'READY_FOR_PICKUP': 'readyAt',
    'PICKED_UP': 'pickedUpAt',
    'OUT_FOR_DELIVERY': 'outForDeliveryAt',
    'DELIVERED': 'deliveredAt',
    'CANCELLED': 'cancelledAt',
    'FAILED': 'failedAt'
  };
  
  if (statusTimestamps[newStatus]) {
    this.status[statusTimestamps[newStatus]] = new Date();
  }
  
  // Add to audit log
  this.auditLog.push({
    action: `Status changed to ${newStatus}`,
    performedBy: updatedBy,
    performedByType: 'SYSTEM',
    timestamp: new Date()
  });
  
  return this.save();
};

orderSchema.methods.assignPartner = function(partnerId, partnerDetails) {
  this.deliveryPartner = {
    partnerId,
    ...partnerDetails,
    assignedAt: new Date()
  };
  
  this.partnerAssignmentHistory.push({
    partnerId,
    partnerName: partnerDetails.name,
    assignedAt: new Date(),
    status: 'ASSIGNED'
  });
  
  return this.save();
};

orderSchema.methods.calculateDeliveryTime = function() {
  if (this.status.deliveredAt && this.status.placedAt) {
    return Math.floor((this.status.deliveredAt - this.status.placedAt) / (1000 * 60));
  }
  return null;
};

// ==================== STATICS ====================
orderSchema.statics.getLiveOrders = function() {
  return this.find({
    'status.current': { 
      $in: ['OUT_FOR_DELIVERY', 'PICKED_UP', 'PARTNER_REACHED_RESTAURANT', 'SEARCHING_PARTNER'] 
    },
    isDeleted: false
  }).sort({ 'status.outForDeliveryAt': -1 });
};

orderSchema.statics.getPendingOrders = function() {
  return this.find({
    'status.current': { 
      $in: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY_FOR_PICKUP'] 
    },
    isDeleted: false
  }).sort({ createdAt: -1 });
};

orderSchema.statics.getOrdersByCustomer = function(customerId, limit = 10) {
  return this.find({
    'customer.customerId': customerId,
    isDeleted: false
  })
  .sort({ createdAt: -1 })
  .limit(limit);
};

orderSchema.statics.getOrdersByRestaurant = function(restaurantId, startDate, endDate) {
  return this.find({
    'restaurant.restaurantId': restaurantId,
    createdAt: { $gte: startDate, $lte: endDate },
    isDeleted: false
  }).sort({ createdAt: -1 });
};

orderSchema.statics.getDisputedOrders = function() {
  return this.find({
    'dispute.hasDispute': true,
    'dispute.disputeStatus': { $in: ['OPEN', 'UNDER_REVIEW'] },
    isDeleted: false
  }).sort({ 'dispute.disputeRaisedAt': -1 });
};

// ==================== PRE SAVE MIDDLEWARE ====================
orderSchema.pre('save', function(next) {
  // Update updatedAt
  this.updatedAt = new Date();
  
  // Calculate total discount
  this.pricing.totalDiscount = 
    (this.pricing.itemDiscount || 0) + 
    (this.pricing.couponDiscount || 0) + 
    (this.pricing.restaurantDiscount || 0) + 
    (this.pricing.platformDiscount || 0);
  
  // Calculate platform earnings
  this.pricing.platformEarnings = 
    (this.pricing.platformCommission || 0) + 
    (this.pricing.platformFee || 0) + 
    (this.pricing.deliveryFee || 0);
  
  next();
});

// ==================== ORDER TIMELINE SCHEMA ====================
const orderTimelineSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true
  },
  
  events: [{
    eventType: {
      type: String,
      required: true
    },
    status: String,
    title: String,
    description: String,
    
    triggeredBy: {
      userId: mongoose.Schema.Types.ObjectId,
      userType: {
        type: String,
        enum: ['CUSTOMER', 'RESTAURANT', 'PARTNER', 'ADMIN', 'SYSTEM']
      },
      userName: String
    },
    
    metadata: mongoose.Schema.Types.Mixed,
    
    location: {
      latitude: Number,
      longitude: Number,
      address: String
    },
    
    timestamp: {
      type: Date,
      required: true,
      default: Date.now
    }
  }],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  collection: 'order_timelines'
});

orderTimelineSchema.index({ orderId: 1, 'events.timestamp': -1 });

// ==================== ORDER DISPUTE SCHEMA ====================
const orderDisputeSchema = new mongoose.Schema({
  disputeId: {
    type: String,
    required: true,
    unique: true,
    default: () => `DSP${Date.now()}`
  },
  
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true
  },
  
  orderNumber: String,
  
  raisedBy: {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    userType: {
      type: String,
      enum: ['CUSTOMER', 'RESTAURANT', 'PARTNER'],
      required: true
    },
    name: String,
    phone: String,
    email: String
  },
  
  against: {
    userId: mongoose.Schema.Types.ObjectId,
    userType: {
      type: String,
      enum: ['CUSTOMER', 'RESTAURANT', 'PARTNER', 'PLATFORM']
    },
    name: String
  },
  
  disputeType: {
    type: String,
    enum: [
      'WRONG_ITEM',
      'MISSING_ITEM',
      'QUALITY_ISSUE',
      'QUANTITY_ISSUE',
      'LATE_DELIVERY',
      'WRONG_ADDRESS',
      'PAYMENT_ISSUE',
      'REFUND_NOT_RECEIVED',
      'OVERCHARGED',
      'DAMAGED_PACKAGING',
      'COLD_FOOD',
      'WRONG_ORDER',
      'INCOMPLETE_ORDER',
      'PARTNER_BEHAVIOR',
      'RESTAURANT_ISSUE',
      'OTHER'
    ],
    required: true
  },
  
  priority: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'],
    default: 'MEDIUM'
  },
  
  status: {
    type: String,
    enum: ['OPEN', 'UNDER_REVIEW', 'PENDING_INFO', 'RESOLVED', 'CLOSED', 'REJECTED'],
    default: 'OPEN',
    index: true
  },
  
  description: {
    type: String,
    required: true
  },
  
  evidence: [{
    type: {
      type: String,
      enum: ['IMAGE', 'VIDEO', 'DOCUMENT', 'AUDIO']
    },
    url: String,
    filename: String,
    uploadedAt: Date
  }],
  
  itemsInDispute: [{
    itemId: mongoose.Schema.Types.ObjectId,
    itemName: String,
    orderedItem: String,
    receivedItem: String,
    issue: String,
    quantity: Number
  }],
  
  resolution: {
    decision: {
      type: String,
      enum: ['IN_FAVOR_CUSTOMER', 'IN_FAVOR_RESTAURANT', 'IN_FAVOR_PARTNER', 'PARTIAL', 'REJECTED']
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    resolvedByName: String,
    
    action: {
      type: String,
      enum: ['FULL_REFUND', 'PARTIAL_REFUND', 'REPLACEMENT', 'COMPENSATION', 'NO_ACTION', 'WARNING', 'PENALTY']
    },
    
    refundAmount: Number,
    compensationAmount: Number,
    compensationCoupon: String,
    
    penaltyAppliedTo: String,
    penaltyAmount: Number,
    
    resolutionNotes: String,
    internalNotes: String,
    
    resolvedAt: Date
  },
  
  communication: [{
    from: {
      userId: mongoose.Schema.Types.ObjectId,
      userType: String,
      name: String
    },
    to: {
      userId: mongoose.Schema.Types.ObjectId,
      userType: String,
      name: String
    },
    message: String,
    attachments: [String],
    timestamp: { type: Date, default: Date.now }
  }],
  
  restaurantResponse: {
    status: {
      type: String,
      enum: ['PENDING', 'ACKNOWLEDGED', 'DISPUTED', 'ACCEPTED']
    },
    response: String,
    evidence: [String],
    respondedAt: Date
  },
  
  partnerResponse: {
    status: {
      type: String,
      enum: ['PENDING', 'ACKNOWLEDGED', 'DISPUTED', 'ACCEPTED']
    },
    response: String,
    evidence: [String],
    respondedAt: Date
  },
  
  gpsData: {
    pickupLocation: {
      latitude: Number,
      longitude: Number,
      timestamp: Date
    },
    deliveryLocation: {
      latitude: Number,
      longitude: Number,
      timestamp: Date
    },
    route: [{
      latitude: Number,
      longitude: Number,
      timestamp: Date
    }],
    deliveryPhoto: String,
    otpVerified: Boolean
  },
  
  timeline: [{
    event: String,
    description: String,
    performedBy: String,
    timestamp: { type: Date, default: Date.now }
  }],
  
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  
  assignedToName: String,
  assignedAt: Date,
  
  escalated: {
    isEscalated: { type: Boolean, default: false },
    escalatedTo: mongoose.Schema.Types.ObjectId,
    escalatedAt: Date,
    escalationReason: String
  },
  
  customerSatisfaction: {
    rating: { type: Number, min: 1, max: 5 },
    feedback: String,
    submittedAt: Date
  },
  
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now },
  closedAt: Date
}, {
  timestamps: true,
  collection: 'order_disputes'
});

orderDisputeSchema.index({ orderId: 1, status: 1 });
orderDisputeSchema.index({ 'raisedBy.userId': 1, createdAt: -1 });
orderDisputeSchema.index({ status: 1, priority: -1, createdAt: -1 });
orderDisputeSchema.index({ disputeType: 1, status: 1 });

// ==================== ORDER TRACKING SCHEMA ====================
const orderTrackingSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true,
    unique: true
  },
  
  partnerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryPartner',
    required: true
  },
  
  restaurantLocation: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: String
  },
  
  deliveryLocation: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: String
  },
  
  currentLocation: {
    latitude: Number,
    longitude: Number,
    accuracy: Number,
    speed: Number, // km/h
    heading: Number, // degrees
    lastUpdated: Date
  },
  
  route: [{
    latitude: Number,
    longitude: Number,
    accuracy: Number,
    speed: Number,
    timestamp: Date,
    batteryLevel: Number,
    networkType: String
  }],
  
  // Distance & Time Tracking
  distances: {
    totalDistance: Number, // in km
    restaurantToDelivery: Number,
    covered: Number,
    remaining: Number
  },
  
  times: {
    estimatedDeliveryTime: Date,
    estimatedTimeRemaining: Number, // in minutes
    actualDeliveryTime: Date,
    
    partnerReachedRestaurant: Date,
    orderPickedUp: Date,
    outForDelivery: Date,
    nearDelivery: Date,
    delivered: Date
  },
  
  // Real-time Status
  trackingStatus: {
    type: String,
    enum: ['WAITING_PICKUP', 'HEADING_TO_RESTAURANT', 'AT_RESTAURANT', 'HEADING_TO_CUSTOMER', 'NEAR_CUSTOMER', 'DELIVERED'],
    default: 'WAITING_PICKUP'
  },
  
  // Traffic & Route Info
  traffic: {
    status: {
      type: String,
      enum: ['LIGHT', 'MODERATE', 'HEAVY', 'SEVERE']
    },
    delayMinutes: Number,
    lastChecked: Date
  },
  
  routeDeviation: {
    hasDeviation: { type: Boolean, default: false },
    deviationDistance: Number,
    deviationReason: String,
    deviationTime: Date
  },
  
  // Performance Metrics
  performance: {
    averageSpeed: Number,
    maxSpeed: Number,
    idleTime: Number, // in minutes
    movingTime: Number, // in minutes
    numberOfStops: Number
  },
  
  // Alerts & Issues
  alerts: [{
    alertType: {
      type: String,
      enum: ['DELAY', 'ROUTE_DEVIATION', 'LOW_BATTERY', 'OFFLINE', 'STOPPED_TOO_LONG', 'SPEED_VIOLATION']
    },
    message: String,
    severity: {
      type: String,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']
    },
    timestamp: Date,
    resolved: Boolean,
    resolvedAt: Date
  }],
  
  // Live Tracking Link
  liveTrackingLink: String,
  trackingActive: { type: Boolean, default: true },
  
  // Last Communication
  lastPing: Date,
  connectionStatus: {
    type: String,
    enum: ['ONLINE', 'OFFLINE', 'WEAK_SIGNAL'],
    default: 'ONLINE'
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  completedAt: Date
}, {
  timestamps: true,
  collection: 'order_tracking'
});

orderTrackingSchema.index({ orderId: 1 });
orderTrackingSchema.index({ partnerId: 1, createdAt: -1 });
orderTrackingSchema.index({ trackingStatus: 1, updatedAt: -1 });

// Update location method
orderTrackingSchema.methods.updateLocation = function(locationData) {
  this.currentLocation = {
    ...locationData,
    lastUpdated: new Date()
  };
  
  this.route.push({
    latitude: locationData.latitude,
    longitude: locationData.longitude,
    accuracy: locationData.accuracy,
    speed: locationData.speed,
    timestamp: new Date(),
    batteryLevel: locationData.batteryLevel,
    networkType: locationData.networkType
  });
  
  this.lastPing = new Date();
  return this.save();
};

// ==================== ORDER REFUND SCHEMA ====================
const orderRefundSchema = new mongoose.Schema({
  refundId: {
    type: String,
    required: true,
    unique: true,
    default: () => `RFD${Date.now()}${Math.floor(Math.random() * 1000)}`
  },
  
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true
  },
  
  orderNumber: String,
  
  // Refund Details
  refundType: {
    type: String,
    enum: ['FULL_REFUND', 'PARTIAL_REFUND', 'ITEM_REFUND'],
    required: true
  },
  
  refundReason: {
    type: String,
    enum: [
      'ORDER_CANCELLED',
      'PAYMENT_FAILED',
      'ITEM_UNAVAILABLE',
      'POOR_QUALITY',
      'WRONG_ITEM',
      'LATE_DELIVERY',
      'DAMAGED_ITEM',
      'CUSTOMER_REQUEST',
      'TECHNICAL_ERROR',
      'DISPUTE_RESOLUTION',
      'COMPENSATION',
      'OTHER'
    ],
    required: true
  },
  
  refundReasonDetails: String,
  
  // Amount Details
  amounts: {
    orderTotal: { type: Number, required: true },
    refundAmount: { type: Number, required: true },
    
    // Breakdown
    itemRefund: { type: Number, default: 0 },
    taxRefund: { type: Number, default: 0 },
    deliveryFeeRefund: { type: Number, default: 0 },
    platformFeeRefund: { type: Number, default: 0 },
    packagingRefund: { type: Number, default: 0 },
    
    // Deductions
    cancellationFee: { type: Number, default: 0 },
    processingFee: { type: Number, default: 0 },
    
    // Final
    netRefundAmount: { type: Number, required: true },
    
    currency: { type: String, default: 'INR' }
  },
  
  // Refund Items (for partial refunds)
  refundItems: [{
    itemId: mongoose.Schema.Types.ObjectId,
    itemName: String,
    quantity: Number,
    refundAmount: Number,
    reason: String
  }],
  
  // Payment Information
  originalPayment: {
    method: String,
    transactionId: String,
    gateway: String,
    paidAmount: Number
  },
  
  refundPayment: {
    method: {
      type: String,
      enum: ['ORIGINAL_PAYMENT_METHOD', 'WALLET', 'BANK_TRANSFER', 'CASH', 'STORE_CREDIT']
    },
    gateway: String,
    transactionId: String,
    bankReference: String,
    upiId: String,
    accountNumber: String // Last 4 digits only
  },
  
  // Status Tracking
  status: {
    type: String,
    enum: ['INITIATED', 'PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED', 'ON_HOLD'],
    default: 'INITIATED',
    index: true
  },
  
  // Timeline
  timeline: {
    initiatedAt: { type: Date, default: Date.now },
    approvedAt: Date,
    processingAt: Date,
    completedAt: Date,
    failedAt: Date,
    cancelledAt: Date
  },
  
  // Approval
  approval: {
    required: { type: Boolean, default: false },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    approvedByName: String,
    approvalNotes: String,
    approvedAt: Date,
    
    rejectedBy: mongoose.Schema.Types.ObjectId,
    rejectionReason: String,
    rejectedAt: Date
  },
  
  // Customer Information
  customer: {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true
    },
    name: String,
    phone: String,
    email: String
  },
  
  // Initiated By
  initiatedBy: {
    userId: mongoose.Schema.Types.ObjectId,
    userType: {
      type: String,
      enum: ['CUSTOMER', 'ADMIN', 'SYSTEM'],
      required: true
    },
    userName: String
  },
  
  // Restaurant Impact
  restaurantImpact: {
    restaurantId: mongoose.Schema.Types.ObjectId,
    deductionAmount: Number,
    penaltyAmount: Number,
    notes: String
  },
  
  // Partner Impact
  partnerImpact: {
    partnerId: mongoose.Schema.Types.ObjectId,
    deductionAmount: Number,
    penaltyAmount: Number,
    notes: String
  },
  
  // Gateway Response
  gatewayResponse: {
    responseCode: String,
    responseMessage: String,
    gatewayRefundId: String,
    estimatedSettlementDate: Date,
    actualSettlementDate: Date,
    rawResponse: mongoose.Schema.Types.Mixed
  },
  
  // Failure Details
  failure: {
    failureCount: { type: Number, default: 0 },
    lastFailureReason: String,
    lastFailedAt: Date,
    canRetry: { type: Boolean, default: true },
    nextRetryAt: Date
  },
  
  // Notifications
  notifications: [{
    type: {
      type: String,
      enum: ['SMS', 'EMAIL', 'PUSH', 'WHATSAPP']
    },
    recipient: String,
    status: String,
    sentAt: Date
  }],
  
  // Audit Trail
  auditLog: [{
    action: String,
    performedBy: String,
    details: mongoose.Schema.Types.Mixed,
    timestamp: { type: Date, default: Date.now }
  }],
  
  // Additional Compensation
  additionalCompensation: {
    couponCode: String,
    couponAmount: Number,
    storeCredit: Number,
    freeDeliveryVoucher: Boolean,
    notes: String
  },
  
  // Internal Notes
  internalNotes: String,
  customerNotes: String,
  
  // Flags
  isUrgent: { type: Boolean, default: false },
  requiresManualReview: { type: Boolean, default: false },
  
  createdAt: { type: Date, default: Date.now, index: true },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  collection: 'order_refunds'
});

orderRefundSchema.index({ orderId: 1, status: 1 });
orderRefundSchema.index({ 'customer.customerId': 1, createdAt: -1 });
orderRefundSchema.index({ status: 1, createdAt: -1 });
orderRefundSchema.index({ refundReason: 1, status: 1 });

// Methods
orderRefundSchema.methods.approve = function(adminId, adminName, notes) {
  this.approval.approvedBy = adminId;
  this.approval.approvedByName = adminName;
  this.approval.approvalNotes = notes;
  this.approval.approvedAt = new Date();
  this.status = 'PROCESSING';
  this.timeline.approvedAt = new Date();
  
  this.auditLog.push({
    action: 'Refund Approved',
    performedBy: adminName,
    timestamp: new Date()
  });
  
  return this.save();
};

orderRefundSchema.methods.markCompleted = function(transactionId) {
  this.status = 'COMPLETED';
  this.timeline.completedAt = new Date();
  this.refundPayment.transactionId = transactionId;
  
  this.auditLog.push({
    action: 'Refund Completed',
    performedBy: 'SYSTEM',
    timestamp: new Date()
  });
  
  return this.save();
};

orderRefundSchema.methods.markFailed = function(reason) {
  this.status = 'FAILED';
  this.timeline.failedAt = new Date();
  this.failure.failureCount += 1;
  this.failure.lastFailureReason = reason;
  this.failure.lastFailedAt = new Date();
  
  this.auditLog.push({
    action: 'Refund Failed',
    performedBy: 'SYSTEM',
    details: { reason },
    timestamp: new Date()
  });
  
  return this.save();
};

// ==================== ORDER ANALYTICS SCHEMA ====================
const orderAnalyticsSchema = new mongoose.Schema({
  // Date Information
  date: {
    type: Date,
    required: true,
    index: true
  },
  
  dateString: String, // YYYY-MM-DD format
  dayOfWeek: Number, // 0-6 (Sunday-Saturday)
  weekNumber: Number,
  month: Number,
  year: Number,
  
  // Aggregation Level
  aggregationType: {
    type: String,
    enum: ['HOURLY', 'DAILY', 'WEEKLY', 'MONTHLY'],
    required: true,
    index: true
  },
  
  // Optional Filters (for segmented analytics)
  filters: {
    restaurantId: mongoose.Schema.Types.ObjectId,
    customerId: mongoose.Schema.Types.ObjectId,
    partnerId: mongoose.Schema.Types.ObjectId,
    area: String,
    pincode: String,
    city: String
  },
  
  // Order Counts
  orderCounts: {
    total: { type: Number, default: 0 },
    pending: { type: Number, default: 0 },
    confirmed: { type: Number, default: 0 },
    preparing: { type: Number, default: 0 },
    outForDelivery: { type: Number, default: 0 },
    delivered: { type: Number, default: 0 },
    cancelled: { type: Number, default: 0 },
    failed: { type: Number, default: 0 },
    disputed: { type: Number, default: 0 }
  },
  
  // Revenue Metrics
  revenue: {
    totalRevenue: { type: Number, default: 0 },
    itemRevenue: { type: Number, default: 0 },
    deliveryRevenue: { type: Number, default: 0 },
    platformRevenue: { type: Number, default: 0 },
    
    platformCommission: { type: Number, default: 0 },
    restaurantEarnings: { type: Number, default: 0 },
    partnerEarnings: { type: Number, default: 0 },
    
    totalDiscounts: { type: Number, default: 0 },
    totalTaxes: { type: Number, default: 0 },
    totalRefunds: { type: Number, default: 0 },
    
    netRevenue: { type: Number, default: 0 }
  },
  
  // Order Value Metrics
  orderValues: {
    averageOrderValue: { type: Number, default: 0 },
    medianOrderValue: { type: Number, default: 0 },
    minOrderValue: { type: Number, default: 0 },
    maxOrderValue: { type: Number, default: 0 },
    
    totalOrderValue: { type: Number, default: 0 }
  },
  
  // Item Metrics
  items: {
    totalItems: { type: Number, default: 0 },
    averageItemsPerOrder: { type: Number, default: 0 },
    uniqueItems: { type: Number, default: 0 },
    
    topItems: [{
      itemId: mongoose.Schema.Types.ObjectId,
      itemName: String,
      orderCount: Number,
      revenue: Number
    }]
  },
  
  // Delivery Performance
  deliveryMetrics: {
    totalDeliveries: { type: Number, default: 0 },
    onTimeDeliveries: { type: Number, default: 0 },
    lateDeliveries: { type: Number, default: 0 },
    
    averageDeliveryTime: { type: Number, default: 0 }, // minutes
    medianDeliveryTime: { type: Number, default: 0 },
    minDeliveryTime: { type: Number, default: 0 },
    maxDeliveryTime: { type: Number, default: 0 },
    
    onTimePercentage: { type: Number, default: 0 },
    
    averageDistance: { type: Number, default: 0 } // km
  },
  
  // Restaurant Performance
  restaurantMetrics: {
    totalRestaurants: { type: Number, default: 0 },
    activeRestaurants: { type: Number, default: 0 },
    
    averagePreparationTime: { type: Number, default: 0 },
    restaurantAcceptanceRate: { type: Number, default: 0 },
    restaurantRejectionRate: { type: Number, default: 0 }
  },
  
  // Partner Performance
  partnerMetrics: {
    totalPartners: { type: Number, default: 0 },
    activePartners: { type: Number, default: 0 },
    
    averageDeliveriesPerPartner: { type: Number, default: 0 },
    partnerAcceptanceRate: { type: Number, default: 0 },
    partnerRejectionRate: { type: Number, default: 0 }
  },
  
  // Customer Metrics
  customerMetrics: {
    totalCustomers: { type: Number, default: 0 },
    newCustomers: { type: Number, default: 0 },
    returningCustomers: { type: Number, default: 0 },
    
    averageOrdersPerCustomer: { type: Number, default: 0 },
    customerRetentionRate: { type: Number, default: 0 }
  },
  
  // Payment Metrics
  paymentMetrics: {
    codOrders: { type: Number, default: 0 },
    onlineOrders: { type: Number, default: 0 },
    walletOrders: { type: Number, default: 0 },
    
    codRevenue: { type: Number, default: 0 },
    onlineRevenue: { type: Number, default: 0 },
    walletRevenue: { type: Number, default: 0 },
    
    paymentSuccessRate: { type: Number, default: 0 },
    paymentFailureRate: { type: Number, default: 0 }
  },
  
  // Cancellation Metrics
  cancellationMetrics: {
    totalCancellations: { type: Number, default: 0 },
    
    cancelledByCustomer: { type: Number, default: 0 },
    cancelledByRestaurant: { type: Number, default: 0 },
    cancelledByPartner: { type: Number, default: 0 },
    cancelledBySystem: { type: Number, default: 0 },
    
    cancellationRate: { type: Number, default: 0 },
    
    topCancellationReasons: [{
      reason: String,
      count: Number,
      percentage: Number
    }]
  },
  
  // Dispute Metrics
  disputeMetrics: {
    totalDisputes: { type: Number, default: 0 },
    openDisputes: { type: Number, default: 0 },
    resolvedDisputes: { type: Number, default: 0 },
    
    disputeRate: { type: Number, default: 0 },
    resolutionTime: { type: Number, default: 0 }, // average hours
    
    customerFavoredDisputes: { type: Number, default: 0 },
    restaurantFavoredDisputes: { type: Number, default: 0 },
    
    topDisputeTypes: [{
      type: String,
      count: Number,
      percentage: Number
    }]
  },
  
  // Refund Metrics
  refundMetrics: {
    totalRefunds: { type: Number, default: 0 },
    fullRefunds: { type: Number, default: 0 },
    partialRefunds: { type: Number, default: 0 },
    
    totalRefundAmount: { type: Number, default: 0 },
    averageRefundAmount: { type: Number, default: 0 },
    
    refundRate: { type: Number, default: 0 }
  },
  
  // Time-based Patterns
  hourlyDistribution: [{
    hour: Number, // 0-23
    orderCount: Number,
    revenue: Number
  }],
  
  peakHours: [{
    hour: Number,
    orderCount: Number,
    rank: Number
  }],
  
  // Geographic Distribution
  geographicDistribution: [{
    area: String,
    pincode: String,
    orderCount: Number,
    revenue: Number
  }],
  
  // Rating Metrics
  ratingMetrics: {
    totalRatings: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    
    rating5Star: { type: Number, default: 0 },
    rating4Star: { type: Number, default: 0 },
    rating3Star: { type: Number, default: 0 },
    rating2Star: { type: Number, default: 0 },
    rating1Star: { type: Number, default: 0 },
    
    averageFoodRating: { type: Number, default: 0 },
    averageDeliveryRating: { type: Number, default: 0 },
    averagePackagingRating: { type: Number, default: 0 }
  },
  
  // Efficiency Metrics
  efficiencyMetrics: {
    ordersPerHour: { type: Number, default: 0 },
    revenuePerOrder: { type: Number, default: 0 },
    
    orderConfirmationTime: { type: Number, default: 0 }, // average minutes
    partnerAssignmentTime: { type: Number, default: 0 },
    
    successRate: { type: Number, default: 0 }
  },
  
  // Comparison with Previous Period
  comparison: {
    orderGrowth: { type: Number, default: 0 }, // percentage
    revenueGrowth: { type: Number, default: 0 },
    avgOrderValueGrowth: { type: Number, default: 0 },
    
    previousPeriodOrders: { type: Number, default: 0 },
    previousPeriodRevenue: { type: Number, default: 0 }
  },
  
  // Metadata
  calculatedAt: { type: Date, default: Date.now },
  dataQuality: {
    completeness: Number, // percentage
    missingDataPoints: [String],
    estimatedValues: [String]
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true,
  collection: 'order_analytics'
});

orderAnalyticsSchema.index({ date: 1, aggregationType: 1 });
orderAnalyticsSchema.index({ dateString: 1, aggregationType: 1 });
orderAnalyticsSchema.index({ 'filters.restaurantId': 1, date: -1 });
orderAnalyticsSchema.index({ 'filters.area': 1, date: -1 });
orderAnalyticsSchema.index({ aggregationType: 1, date: -1 });
orderAnalyticsSchema.index({ year: 1, month: 1, aggregationType: 1 });

// Static method to get analytics for date range
orderAnalyticsSchema.statics.getAnalyticsForRange = function(startDate, endDate, aggregationType) {
  return this.find({
    date: { $gte: startDate, $lte: endDate },
    aggregationType: aggregationType
  }).sort({ date: 1 });
};

// ==================== EXPORTS ====================
const Order = mongoose.model('Order', orderSchema);
const OrderTimeline = mongoose.model('OrderTimeline', orderTimelineSchema);
const OrderDispute = mongoose.model('OrderDispute', orderDisputeSchema);
const OrderTracking = mongoose.model('OrderTracking', orderTrackingSchema);
const OrderRefund = mongoose.model('OrderRefund', orderRefundSchema);
const OrderAnalytics = mongoose.model('OrderAnalytics', orderAnalyticsSchema);

module.exports = {
  Order,
  OrderTimeline,
  OrderDispute,
  OrderTracking,
  OrderRefund,
  OrderAnalytics
}