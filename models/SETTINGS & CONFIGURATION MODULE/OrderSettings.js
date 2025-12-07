const mongoose = require('mongoose');

const orderSettingsSchema = new mongoose.Schema({
  // ============================================
  // ORDER VALUE LIMITS
  // ============================================
  orderLimits: {
    minimumOrderValue: {
      type: Number,
      required: true,
      default: 50, // ₹50
      min: 0
    },
    maximumOrderValue: {
      type: Number,
      default: 5000, // ₹5000, 0 for unlimited
      min: 0
    },
    maxItemsPerOrder: {
      type: Number,
      default: 50,
      min: 1
    }
  },

  // ============================================
  // ORDER TIMING & AUTO-ACTIONS
  // ============================================
  timing: {
    // Restaurant confirmation
    restaurantResponseTimeout: {
      type: Number,
      default: 10, // minutes
      min: 1,
      max: 30
    },
    autoAcceptOrders: {
      type: Boolean,
      default: false // If true, orders auto-accepted after timeout
    },
    
    // Preparation time
    maxPreparationTime: {
      type: Number,
      default: 60, // minutes
      min: 10,
      max: 120
    },
    
    // Delivery time
    maxDeliveryTime: {
      type: Number,
      default: 45, // minutes
      min: 15,
      max: 120
    }
  },

  // ============================================
  // CANCELLATION POLICY
  // ============================================
  cancellation: {
    customer: {
      allowCancellation: {
        type: Boolean,
        default: true
      },
      cancellationWindow: {
        type: Number,
        default: 5, // minutes after placing order
        min: 0,
        max: 60
      },
      allowedStatuses: [{
        type: String,
        enum: ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'],
        default: ['Placed', 'Confirmed']
      }],
      cancellationFee: {
        type: Number,
        default: 0, // ₹0 if cancelled within window
        min: 0
      },
      lateCancellationFee: {
        type: Number,
        default: 20, // ₹20 if cancelled after window
        min: 0
      }
    },
    restaurant: {
      allowCancellation: {
        type: Boolean,
        default: true
      },
      penaltyAmount: {
        type: Number,
        default: 50, // ₹50 penalty if restaurant cancels
        min: 0
      },
      maxCancellationsPerDay: {
        type: Number,
        default: 5,
        min: 0
      }
    },
    deliveryPartner: {
      allowCancellation: {
        type: Boolean,
        default: true
      },
      penaltyAmount: {
        type: Number,
        default: 30,
        min: 0
      }
    }
  },

  // ============================================
  // REFUND POLICY
  // ============================================
  refund: {
    processingTime: {
      type: String,
      enum: ['Instant', '3-5 Business Days', '5-7 Business Days'],
      default: 'Instant'
    },
    refundPercentage: {
      customerCancellation: {
        type: Number,
        default: 100, // 100% refund
        min: 0,
        max: 100
      },
      restaurantCancellation: {
        type: Number,
        default: 100,
        min: 0,
        max: 100
      },
      adminCancellation: {
        type: Number,
        default: 100,
        min: 0,
        max: 100
      },
      partnerCancellation: {
        type: Number,
        default: 100,
        min: 0,
        max: 100
      }
    },
    compensation: {
      lateDelivery: {
        enabled: { type: Boolean, default: true },
        delayThreshold: { type: Number, default: 30 }, // minutes
        compensationPercentage: { type: Number, default: 20 }, // 20% cashback
        maxCompensation: { type: Number, default: 100 } // ₹100 max
      },
      wrongOrder: {
        enabled: { type: Boolean, default: true },
        compensationType: {
          type: String,
          enum: ['Full Refund', 'Partial Refund', 'Replacement'],
          default: 'Full Refund'
        }
      },
      qualityIssue: {
        enabled: { type: Boolean, default: true },
        compensationPercentage: { type: Number, default: 50 }
      }
    }
  },

  // ============================================
  // ORDER SCHEDULING
  // ============================================
  scheduling: {
    allowScheduledOrders: {
      type: Boolean,
      default: true
    },
    maxAdvanceBookingDays: {
      type: Number,
      default: 7, // days
      min: 1,
      max: 30
    },
    reminderToRestaurant: {
      type: Number,
      default: 30, // minutes before scheduled time
      min: 5
    },
    reminderToCustomer: {
      type: Number,
      default: 15, // minutes before scheduled time
      min: 5
    }
  },

  // ============================================
  // OTP VERIFICATION
  // ============================================
  otpVerification: {
    mandatory: {
      type: Boolean,
      default: true
    },
    otpLength: {
      type: Number,
      default: 4,
      enum: [4, 6]
    },
    otpExpiryHours: {
      type: Number,
      default: 24, // hours
      min: 1,
      max: 48
    },
    allowDeliveryWithoutOTP: {
      type: Boolean,
      default: false // Emergency override
    }
  },

  // ============================================
  // ORDER MODIFICATIONS
  // ============================================
  modifications: {
    allowItemAddition: {
      type: Boolean,
      default: true
    },
    allowItemRemoval: {
      type: Boolean,
      default: true
    },
    modificationWindow: {
      type: Number,
      default: 3, // minutes after order placement
      min: 0
    },
    allowedStatuses: [{
      type: String,
      enum: ['Placed', 'Confirmed'],
      default: ['Placed']
    }]
  },

  // ============================================
  // SPECIAL INSTRUCTIONS
  // ============================================
  specialInstructions: {
    allowCustomerNotes: {
      type: Boolean,
      default: true
    },
    maxNotesLength: {
      type: Number,
      default: 500,
      min: 50
    },
    predefinedInstructions: [{
      text: { type: String, required: true },
      isActive: { type: Boolean, default: true }
    }]
  },

  // ============================================
  // CONTACTLESS DELIVERY
  // ============================================
  contactlessDelivery: {
    enabled: {
      type: Boolean,
      default: true
    },
    isDefault: {
      type: Boolean,
      default: false
    },
    requirePhoto: {
      type: Boolean,
      default: true // Partner must upload delivery photo
    }
  },

  // ============================================
  // TIP SETTINGS
  // ============================================
  tipping: {
    enabled: {
      type: Boolean,
      default: true
    },
    suggestedAmounts: [{
      type: Number,
      default: [10, 20, 30, 50]
    }],
    allowCustomAmount: {
      type: Boolean,
      default: true
    },
    maxTipAmount: {
      type: Number,
      default: 200,
      min: 0
    }
  },

  // ============================================
  // ORDER TRACKING
  // ============================================
  tracking: {
    enableLiveTracking: {
      type: Boolean,
      default: true
    },
    updateIntervalSeconds: {
      type: Number,
      default: 10, // Update location every 10 seconds
      min: 5,
      max: 60
    },
    showPartnerDetails: {
      type: Boolean,
      default: true
    },
    allowDirectCall: {
      type: Boolean,
      default: true
    },
    allowChat: {
      type: Boolean,
      default: true
    }
  },

  // ============================================
  // AUTO-ASSIGNMENT
  // ============================================
  autoAssignment: {
    enableAutoAssignment: {
      type: Boolean,
      default: true
    },
    assignmentDelay: {
      type: Number,
      default: 2, // minutes after restaurant confirms
      min: 0
    }
  },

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
// METHODS
// ============================================

// Check if customer can cancel order
orderSettingsSchema.methods.canCustomerCancel = function(orderStatus, orderTime) {
  if (!this.cancellation.customer.allowCancellation) return false;
  
  const minutesSincePlaced = (Date.now() - new Date(orderTime)) / 1000 / 60;
  const withinWindow = minutesSincePlaced <= this.cancellation.customer.cancellationWindow;
  const statusAllowed = this.cancellation.customer.allowedStatuses.includes(orderStatus);
  
  return withinWindow && statusAllowed;
};

// Calculate cancellation fee
orderSettingsSchema.methods.calculateCancellationFee = function(orderStatus, orderTime, orderValue) {
  const canCancel = this.canCustomerCancel(orderStatus, orderTime);
  
  if (!canCancel) {
    return null; // Cannot cancel
  }
  
  const minutesSincePlaced = (Date.now() - new Date(orderTime)) / 1000 / 60;
  const withinWindow = minutesSincePlaced <= this.cancellation.customer.cancellationWindow;
  
  if (withinWindow) {
    return this.cancellation.customer.cancellationFee;
  } else {
    return this.cancellation.customer.lateCancellationFee;
  }
};

// Calculate refund amount
orderSettingsSchema.methods.calculateRefund = function(orderValue, cancellationType) {
  let percentage = 100;
  
  switch(cancellationType) {
    case 'customer':
      percentage = this.refund.refundPercentage.customerCancellation;
      break;
    case 'restaurant':
      percentage = this.refund.refundPercentage.restaurantCancellation;
      break;
    case 'admin':
      percentage = this.refund.refundPercentage.adminCancellation;
      break;
    case 'partner':
      percentage = this.refund.refundPercentage.partnerCancellation;
      break;
  }
  
  return Math.round((orderValue * percentage) / 100);
};

// Calculate late delivery compensation
orderSettingsSchema.methods.calculateLateDeliveryCompensation = function(orderValue, actualDeliveryTime, expectedDeliveryTime) {
  if (!this.refund.compensation.lateDelivery.enabled) return 0;
  
  const delayMinutes = (new Date(actualDeliveryTime) - new Date(expectedDeliveryTime)) / 1000 / 60;
  
  if (delayMinutes <= this.refund.compensation.lateDelivery.delayThreshold) {
    return 0;
  }
  
  const compensation = Math.round(
    (orderValue * this.refund.compensation.lateDelivery.compensationPercentage) / 100
  );
  
  return Math.min(compensation, this.refund.compensation.lateDelivery.maxCompensation);
};

// Check if order can be modified
orderSettingsSchema.methods.canModifyOrder = function(orderStatus, orderTime) {
  if (!this.modifications.allowItemAddition && !this.modifications.allowItemRemoval) {
    return false;
  }
  
  const minutesSincePlaced = (Date.now() - new Date(orderTime)) / 1000 / 60;
  const withinWindow = minutesSincePlaced <= this.modifications.modificationWindow;
  const statusAllowed = this.modifications.allowedStatuses.includes(orderStatus);
  
  return withinWindow && statusAllowed;
};

// Generate OTP
orderSettingsSchema.methods.generateOTP = function() {
  const length = this.otpVerification.otpLength;
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// ============================================
// STATICS
// ============================================

// Get order settings (singleton)
orderSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

const OrderSettings = mongoose.model('OrderSettings', orderSettingsSchema);
module.exports = OrderSettings;