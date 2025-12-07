const mongoose = require('mongoose');

const revenueSnapshotSchema = new mongoose.Schema({
  // ============================================
  // SNAPSHOT IDENTIFIER
  // ============================================
  snapshotId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `REV${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 1000)}`;
    }
  },

  // ============================================
  // TIME PERIOD
  // ============================================
  period: {
    type: String,
    enum: ['Hourly', 'Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly', 'Custom'],
    required: true,
    index: true
  },

  startDate: {
    type: Date,
    required: true,
    index: true
  },

  endDate: {
    type: Date,
    required: true,
    index: true
  },

  // For specific hour tracking
  hour: {
    type: Number,
    min: 0,
    max: 23,
    default: null
  },

  // For week/month/quarter/year
  year: {
    type: Number,
    default: function() {
      return new Date().getFullYear();
    }
  },

  month: {
    type: Number,
    min: 1,
    max: 12,
    default: null
  },

  week: {
    type: Number,
    min: 1,
    max: 53,
    default: null
  },

  quarter: {
    type: Number,
    enum: [1, 2, 3, 4],
    default: null
  },

  // ============================================
  // GROSS REVENUE BREAKDOWN
  // ============================================
  grossRevenue: {
    // Total amount from all orders
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // From delivered orders only
    fromDeliveredOrders: {
      type: Number,
      default: 0,
      min: 0
    },

    // From cancelled orders (partial payments)
    fromCancelledOrders: {
      type: Number,
      default: 0,
      min: 0
    },

    // Breakdown by order type
    dineIn: {
      type: Number,
      default: 0,
      min: 0
    },

    delivery: {
      type: Number,
      default: 0,
      min: 0
    },

    pickup: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PLATFORM REVENUE (What we earn)
  // ============================================
  platformRevenue: {
    // Total platform earnings
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // Commission from restaurants
    commission: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      averageRate: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Delivery fee share
    deliveryFee: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      averagePerOrder: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Platform/Service fee
    platformFee: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      averagePerOrder: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Surge pricing revenue
    surgePricing: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Tips kept by platform (if any)
    tips: {
      type: Number,
      default: 0,
      min: 0
    },

    // Penalties collected
    penalties: {
      fromRestaurants: {
        type: Number,
        default: 0,
        min: 0
      },
      fromPartners: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Other income
    otherIncome: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // RESTAURANT EARNINGS
  // ============================================
  restaurantEarnings: {
    // Total paid/payable to restaurants
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // Food subtotal (before commission)
    foodSubtotal: {
      type: Number,
      default: 0,
      min: 0
    },

    // After deducting commission
    netEarnings: {
      type: Number,
      default: 0,
      min: 0
    },

    // Commission deducted
    commissionDeducted: {
      type: Number,
      default: 0,
      min: 0
    },

    // GST collected for restaurants
    gstCollected: {
      type: Number,
      default: 0,
      min: 0
    },

    // Packaging charges earned
    packagingCharges: {
      type: Number,
      default: 0,
      min: 0
    },

    // Number of restaurants who earned
    activeRestaurantCount: {
      type: Number,
      default: 0,
      min: 0
    },

    // Average earnings per restaurant
    averagePerRestaurant: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // DELIVERY PARTNER EARNINGS
  // ============================================
  partnerEarnings: {
    // Total paid/payable to partners
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // Base delivery fee
    baseDeliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },

    // Distance-based charges
    distanceCharges: {
      type: Number,
      default: 0,
      min: 0
    },

    // Surge earnings
    surgeEarnings: {
      type: Number,
      default: 0,
      min: 0
    },

    // Tips received
    tips: {
      type: Number,
      default: 0,
      min: 0
    },

    // Bonuses/Incentives
    bonuses: {
      type: Number,
      default: 0,
      min: 0
    },

    // Peak hour bonuses
    peakHourBonus: {
      type: Number,
      default: 0,
      min: 0
    },

    // Penalties deducted
    penaltiesDeducted: {
      type: Number,
      default: 0,
      min: 0
    },

    // Number of active partners
    activePartnerCount: {
      type: Number,
      default: 0,
      min: 0
    },

    // Average earnings per partner
    averagePerPartner: {
      type: Number,
      default: 0,
      min: 0
    },

    // Total deliveries
    totalDeliveries: {
      type: Number,
      default: 0,
      min: 0
    },

    // Average per delivery
    averagePerDelivery: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PAYMENT METHOD BREAKDOWN
  // ============================================
  paymentMethods: {
    cashOnDelivery: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      averageOrderValue: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    online: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      averageOrderValue: {
        type: Number,
        default: 0,
        min: 0
      },
      // Gateway-wise breakdown
      gateways: [{
        gatewayName: String,
        amount: { type: Number, default: 0 },
        orderCount: { type: Number, default: 0 },
        successRate: { type: Number, default: 0 }
      }]
    },

    wallet: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      averageOrderValue: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    upi: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      averageOrderValue: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    cards: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      orderCount: {
        type: Number,
        default: 0,
        min: 0
      },
      percentage: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      // Card type breakdown
      credit: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      },
      debit: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      }
    }
  },

  // ============================================
  // TAXES
  // ============================================
  taxes: {
    // Total GST collected
    totalGST: {
      type: Number,
      default: 0,
      min: 0
    },

    // CGST
    cgst: {
      type: Number,
      default: 0,
      min: 0
    },

    // SGST
    sgst: {
      type: Number,
      default: 0,
      min: 0
    },

    // IGST (for inter-state)
    igst: {
      type: Number,
      default: 0,
      min: 0
    },

    // GST on platform fee
    gstOnPlatformFee: {
      type: Number,
      default: 0,
      min: 0
    },

    // GST on delivery
    gstOnDelivery: {
      type: Number,
      default: 0,
      min: 0
    },

    // TDS deducted
    tdsDeducted: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // DISCOUNTS & PROMOTIONS
  // ============================================
  discounts: {
    // Total discount given
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // Platform-funded discounts
    platformFunded: {
      type: Number,
      default: 0,
      min: 0
    },

    // Restaurant-funded discounts
    restaurantFunded: {
      type: Number,
      default: 0,
      min: 0
    },

    // Coupon discounts
    coupons: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      usageCount: {
        type: Number,
        default: 0,
        min: 0
      },
      uniqueUsers: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Referral discounts
    referrals: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      usageCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Loyalty points redeemed
    loyaltyPoints: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      usageCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // First order discounts
    firstOrder: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      usageCount: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Free delivery promotions
    freeDelivery: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      usageCount: {
        type: Number,
        default: 0,
        min: 0
      }
    }
  },

  // ============================================
  // REFUNDS
  // ============================================
  refunds: {
    // Total refunded amount
    total: {
      type: Number,
      default: 0,
      min: 0
    },

    // Number of refunds
    count: {
      type: Number,
      default: 0,
      min: 0
    },

    // Full refunds
    fullRefunds: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      count: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Partial refunds
    partialRefunds: {
      amount: {
        type: Number,
        default: 0,
        min: 0
      },
      count: {
        type: Number,
        default: 0,
        min: 0
      }
    },

    // Refund reasons
    reasons: [{
      reason: {
        type: String,
        enum: [
          'Order Cancelled',
          'Quality Issue',
          'Late Delivery',
          'Wrong Item',
          'Missing Item',
          'Payment Issue',
          'Restaurant Fault',
          'Partner Fault',
          'Other'
        ]
      },
      amount: {
        type: Number,
        default: 0
      },
      count: {
        type: Number,
        default: 0
      }
    }],

    // Refund distribution
    toCustomer: {
      type: Number,
      default: 0,
      min: 0
    },

    // Who bears the refund cost
    bornByPlatform: {
      type: Number,
      default: 0,
      min: 0
    },

    bornByRestaurant: {
      type: Number,
      default: 0,
      min: 0
    },

    bornByPartner: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // ORDER STATISTICS
  // ============================================
  orders: {
    total: {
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

    averageOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },

    medianOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },

    highestOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },

    lowestOrderValue: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // EXPENSES (Platform costs)
  // ============================================
  expenses: {
    // Payment gateway charges
    paymentGatewayCharges: {
      type: Number,
      default: 0,
      min: 0
    },

    // SMS charges
    smsCharges: {
      type: Number,
      default: 0,
      min: 0
    },

    // Email charges
    emailCharges: {
      type: Number,
      default: 0,
      min: 0
    },

    // Server/Infrastructure costs
    infrastructureCosts: {
      type: Number,
      default: 0,
      min: 0
    },

    // Marketing expenses
    marketingExpenses: {
      type: Number,
      default: 0,
      min: 0
    },

    // Customer acquisition cost
    customerAcquisitionCost: {
      type: Number,
      default: 0,
      min: 0
    },

    // Refund costs borne by platform
    refundCosts: {
      type: Number,
      default: 0,
      min: 0
    },

    // Other operational expenses
    operationalExpenses: {
      type: Number,
      default: 0,
      min: 0
    },

    // Total expenses
    total: {
      type: Number,
      default: 0,
      min: 0
    }
  },

  // ============================================
  // PROFIT CALCULATION
  // ============================================
  profit: {
    // Gross profit (Revenue - Direct costs)
    gross: {
      type: Number,
      default: 0
    },

    // Net profit (Gross - All expenses)
    net: {
      type: Number,
      default: 0
    },

    // Profit margin percentage
    margin: {
      type: Number,
      default: 0,
      min: -100,
      max: 100
    },

    // EBITDA
    ebitda: {
      type: Number,
      default: 0
    }
  },

  // ============================================
  // TOP REVENUE GENERATORS
  // ============================================
  topRevenue: {
    restaurants: [{
      restaurantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant'
      },
      restaurantName: String,
      revenue: { type: Number, default: 0 },
      orders: { type: Number, default: 0 },
      commission: { type: Number, default: 0 },
      averageOrderValue: { type: Number, default: 0 }
    }],

    cuisines: [{
      cuisine: String,
      revenue: { type: Number, default: 0 },
      orders: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    }],

    areas: [{
      area: String,
      city: String,
      revenue: { type: Number, default: 0 },
      orders: { type: Number, default: 0 },
      customers: { type: Number, default: 0 }
    }],

    customers: [{
      customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer'
      },
      customerName: String,
      totalSpent: { type: Number, default: 0 },
      orders: { type: Number, default: 0 },
      averageOrderValue: { type: Number, default: 0 }
    }]
  },

  // ============================================
  // PAYOUT SUMMARY
  // ============================================
  payouts: {
    restaurants: {
      pending: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      },
      processed: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      },
      failed: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      }
    },

    partners: {
      pending: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      },
      processed: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      },
      failed: {
        amount: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
      }
    }
  },

  // ============================================
  // CASH FLOW
  // ============================================
  cashFlow: {
    // Cash collected
    cashCollected: {
      type: Number,
      default: 0,
      min: 0
    },

    // Online payments received
    onlineReceived: {
      type: Number,
      default: 0,
      min: 0
    },

    // Cash to be settled with partners (COD)
    cashWithPartners: {
      type: Number,
      default: 0,
      min: 0
    },

    // Pending settlements
    pendingSettlements: {
      type: Number,
      default: 0,
      min: 0
    },

    // Net cash position
    netCashPosition: {
      type: Number,
      default: 0
    }
  },

  // ============================================
  // COMPARISON WITH PREVIOUS PERIOD
  // ============================================
  comparison: {
    previousPeriodRevenue: {
      type: Number,
      default: 0
    },

    revenueGrowth: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    orderGrowth: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    averageOrderValueGrowth: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    profitGrowth: {
      absolute: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    }
  },

  // ============================================
  // TARGETS & GOALS
  // ============================================
  targets: {
    revenueTarget: {
      type: Number,
      default: 0
    },

    revenueAchieved: {
      type: Number,
      default: 0
    },

    targetAchievementPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 200
    },

    orderTarget: {
      type: Number,
      default: 0
    },

    ordersAchieved: {
      type: Number,
      default: 0
    }
  },

  // ============================================
  // METADATA
  // ============================================
  calculatedAt: {
    type: Date,
    default: Date.now
  },

  calculationDuration: {
    type: Number,
    default: 0 // in milliseconds
  },

  dataSource: {
    type: String,
    enum: ['Real-time', 'Aggregated', 'Cached'],
    default: 'Aggregated'
  },

  isFinalized: {
    type: Boolean,
    default: false
  },

  finalizedAt: {
    type: Date,
    default: null
  },

  finalizedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },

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
  }]
}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
revenueSnapshotSchema.index({ period: 1, startDate: -1 });
revenueSnapshotSchema.index({ startDate: -1, endDate: -1 });
revenueSnapshotSchema.index({ year: -1, month: -1 });
revenueSnapshotSchema.index({ year: -1, quarter: -1 });
revenueSnapshotSchema.index({ isFinalized: 1 });

// Compound unique index
revenueSnapshotSchema.index({ 
  period: 1, 
  startDate: 1, 
  year: 1, 
  month: 1, 
  week: 1, 
  hour: 1 
}, { unique: true, sparse: true });

// ============================================
// VIRTUALS
// ============================================

// Revenue per order
revenueSnapshotSchema.virtual('revenuePerOrder').get(function() {
  if (this.orders.total === 0) return 0;
  return this.grossRevenue.total / this.orders.total;
});

// Platform revenue percentage
revenueSnapshotSchema.virtual('platformRevenuePercentage').get(function() {
  if (this.grossRevenue.total === 0) return 0;
  return (this.platformRevenue.total / this.grossRevenue.total) * 100;
});

// Restaurant share percentage
revenueSnapshotSchema.virtual('restaurantSharePercentage').get(function() {
  if (this.grossRevenue.total === 0) return 0;
  return (this.restaurantEarnings.netEarnings / this.grossRevenue.total) * 100;
});

// Profit margin
revenueSnapshotSchema.virtual('profitMargin').get(function() {
  if (this.platformRevenue.total === 0) return 0;
  return (this.profit.net / this.platformRevenue.total) * 100;
});

// Net revenue (after refunds and discounts)
revenueSnapshotSchema.virtual('netRevenue').get(function() {
  return this.grossRevenue.total - this.refunds.total - this.discounts.total;
});

// ============================================
// METHODS
// ============================================

// Calculate all derived metrics
revenueSnapshotSchema.methods.calculateMetrics = function() {
  // Calculate platform revenue total
  this.platformRevenue.total = 
    this.platformRevenue.commission.amount +
    this.platformRevenue.deliveryFee.amount +
    this.platformRevenue.platformFee.amount +
    this.platformRevenue.surgePricing.amount +
    this.platformRevenue.tips +
    this.platformRevenue.penalties.fromRestaurants +
    this.platformRevenue.penalties.fromPartners +
    this.platformRevenue.otherIncome;

  // Calculate total expenses
  this.expenses.total =
    this.expenses.paymentGatewayCharges +
    this.expenses.smsCharges +
    this.expenses.emailCharges +
    this.expenses.infrastructureCosts +
    this.expenses.marketingExpenses +
    this.expenses.customerAcquisitionCost +
    this.expenses.refundCosts +
    this.expenses.operationalExpenses;

  // Calculate profit
  this.profit.gross = this.platformRevenue.total - this.refunds.bornByPlatform;
  this.profit.net = this.profit.gross - this.expenses.total;
  
  if (this.platformRevenue.total > 0) {
    this.profit.margin = (this.profit.net / this.platformRevenue.total) * 100;
  }

  // Calculate AOV
  if (this.orders.delivered > 0) {
    this.orders.averageOrderValue = this.grossRevenue.fromDeliveredOrders / this.orders.delivered;
  }

  // Calculate payment method percentages
  const totalOrders = this.orders.total;
  if (totalOrders > 0) {
    this.paymentMethods.cashOnDelivery.percentage = 
      (this.paymentMethods.cashOnDelivery.orderCount / totalOrders) * 100;
    this.paymentMethods.online.percentage = 
      (this.paymentMethods.online.orderCount / totalOrders) * 100;
    this.paymentMethods.wallet.percentage = 
      (this.paymentMethods.wallet.orderCount / totalOrders) * 100;
    this.paymentMethods.upi.percentage = 
      (this.paymentMethods.upi.orderCount / totalOrders) * 100;
  }

  // Calculate target achievement
  if (this.targets.revenueTarget > 0) {
    this.targets.targetAchievementPercentage = 
      (this.platformRevenue.total / this.targets.revenueTarget) * 100;
  }

  return this;
};

// Finalize snapshot (lock it from changes)
revenueSnapshotSchema.methods.finalize = async function(adminId) {
  this.isFinalized = true;
  this.finalizedAt = new Date();
  this.finalizedBy = adminId;
  await this.save();
  return this;
};

// Add note
revenueSnapshotSchema.methods.addNote = function(note, adminId) {
  this.notes.push({
    note,
    addedBy: adminId,
    addedAt: new Date()
  });
  return this;
};

// Compare with previous period
revenueSnapshotSchema.methods.compareWith = function(previousSnapshot) {
  if (!previousSnapshot) return this;

  // Revenue growth
  this.comparison.previousPeriodRevenue = previousSnapshot.platformRevenue.total;
  this.comparison.revenueGrowth.absolute = 
    this.platformRevenue.total - previousSnapshot.platformRevenue.total;
  this.comparison.revenueGrowth.percentage = 
    previousSnapshot.platformRevenue.total > 0
      ? (this.comparison.revenueGrowth.absolute / previousSnapshot.platformRevenue.total) * 100
      : 0;

  // Order growth
  this.comparison.orderGrowth.absolute = 
    this.orders.total - previousSnapshot.orders.total;
  this.comparison.orderGrowth.percentage = 
    previousSnapshot.orders.total > 0
      ? (this.comparison.orderGrowth.absolute / previousSnapshot.orders.total) * 100
      : 0;

  // AOV growth
  this.comparison.averageOrderValueGrowth.absolute = 
    this.orders.averageOrderValue - previousSnapshot.orders.averageOrderValue;
  this.comparison.averageOrderValueGrowth.percentage = 
    previousSnapshot.orders.averageOrderValue > 0
      ? (this.comparison.averageOrderValueGrowth.absolute / previousSnapshot.orders.averageOrderValue) * 100
      : 0;

  // Profit growth
  this.comparison.profitGrowth.absolute = 
    this.profit.net - previousSnapshot.profit.net;
  this.comparison.profitGrowth.percentage = 
    previousSnapshot.profit.net > 0
      ? (this.comparison.profitGrowth.absolute / previousSnapshot.profit.net) * 100
      : 0;

  return this;
};

// ============================================
// STATICS
// ============================================

// Get today's snapshot
revenueSnapshotSchema.statics.getTodaySnapshot = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return this.findOne({
    period: 'Daily',
    startDate: { $gte: today, $lt: tomorrow }
  });
};

// Get current month snapshot
revenueSnapshotSchema.statics.getCurrentMonthSnapshot = function() {
  const now = new Date();
  
  return this.findOne({
    period: 'Monthly',
    year: now.getFullYear(),
    month: now.getMonth() + 1
  });
};

// Get current year snapshot
revenueSnapshotSchema.statics.getCurrentYearSnapshot = function() {
  const now = new Date();
  
  return this.findOne({
    period: 'Yearly',
    year: now.getFullYear()
  });
};

// Get snapshots by date range
revenueSnapshotSchema.statics.getSnapshotsByDateRange = function(startDate, endDate, period = 'Daily') {
  return this.find({
    period,
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  }).sort({ startDate: 1 });
};

// Get last N days snapshots
revenueSnapshotSchema.statics.getLastNDays = function(days = 7) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - days);

  return this.find({
    period: 'Daily',
    startDate: { $gte: startDate, $lte: today }
  }).sort({ startDate: 1 });
};

// Get last N months snapshots
revenueSnapshotSchema.statics.getLastNMonths = function(months = 6) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  const startYear = currentMonth - months > 0 
    ? currentYear 
    : currentYear - 1;
  const startMonth = currentMonth - months > 0 
    ? currentMonth - months 
    : 12 + (currentMonth - months);

  return this.find({
    period: 'Monthly',
    $or: [
      { year: currentYear, month: { $gte: startMonth } },
      { year: startYear, month: { $lte: 12 } }
    ]
  }).sort({ year: 1, month: 1 });
};

// Get quarterly snapshots
revenueSnapshotSchema.statics.getQuarterlySnapshots = function(year) {
  return this.find({
    period: 'Quarterly',
    year
  }).sort({ quarter: 1 });
};

// Create or update daily snapshot
revenueSnapshotSchema.statics.createOrUpdateDaily = async function(date, data) {
  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(startDate);
  endDate.setHours(23, 59, 59, 999);

  const existing = await this.findOne({
    period: 'Daily',
    startDate: { $gte: startDate, $lt: endDate }
  });

  if (existing) {
    Object.assign(existing, data);
    existing.calculatedAt = new Date();
    return await existing.save();
  }

  const snapshot = new this({
    period: 'Daily',
    startDate,
    endDate,
    year: startDate.getFullYear(),
    month: startDate.getMonth() + 1,
    ...data
  });

  return await snapshot.save();
};

// Create or update monthly snapshot
revenueSnapshotSchema.statics.createOrUpdateMonthly = async function(year, month, data) {
  const existing = await this.findOne({
    period: 'Monthly',
    year,
    month
  });

  if (existing) {
    Object.assign(existing, data);
    existing.calculatedAt = new Date();
    return await existing.save();
  }

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59, 999);

  const snapshot = new this({
    period: 'Monthly',
    startDate,
    endDate,
    year,
    month,
    ...data
  });

  return await snapshot.save();
};

// Get revenue summary
revenueSnapshotSchema.statics.getRevenueSummary = async function(period, startDate, endDate) {
  const snapshots = await this.find({
    period,
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  });

  const summary = {
    totalRevenue: 0,
    totalPlatformRevenue: 0,
    totalOrders: 0,
    totalRefunds: 0,
    totalDiscounts: 0,
    averageOrderValue: 0,
    totalProfit: 0,
    snapshotCount: snapshots.length
  };

  snapshots.forEach(snapshot => {
    summary.totalRevenue += snapshot.grossRevenue.total;
    summary.totalPlatformRevenue += snapshot.platformRevenue.total;
    summary.totalOrders += snapshot.orders.total;
    summary.totalRefunds += snapshot.refunds.total;
    summary.totalDiscounts += snapshot.discounts.total;
    summary.totalProfit += snapshot.profit.net;
  });

  if (summary.totalOrders > 0) {
    summary.averageOrderValue = summary.totalRevenue / summary.totalOrders;
  }

  return summary;
};

// Get top restaurants by revenue
revenueSnapshotSchema.statics.getTopRestaurants = async function(startDate, endDate, limit = 10) {
  const snapshots = await this.find({
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  });

  const restaurantMap = new Map();

  snapshots.forEach(snapshot => {
    snapshot.topRevenue.restaurants.forEach(restaurant => {
      const id = restaurant.restaurantId.toString();
      
      if (restaurantMap.has(id)) {
        const existing = restaurantMap.get(id);
        existing.revenue += restaurant.revenue;
        existing.orders += restaurant.orders;
        existing.commission += restaurant.commission;
      } else {
        restaurantMap.set(id, {
          restaurantId: restaurant.restaurantId,
          restaurantName: restaurant.restaurantName,
          revenue: restaurant.revenue,
          orders: restaurant.orders,
          commission: restaurant.commission
        });
      }
    });
  });

  return Array.from(restaurantMap.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
};

// Get revenue by payment method
revenueSnapshotSchema.statics.getRevenueByPaymentMethod = async function(startDate, endDate) {
  const snapshots = await this.find({
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  });

  const paymentSummary = {
    cod: { amount: 0, count: 0 },
    online: { amount: 0, count: 0 },
    wallet: { amount: 0, count: 0 },
    upi: { amount: 0, count: 0 },
    cards: { amount: 0, count: 0 }
  };

  snapshots.forEach(snapshot => {
    paymentSummary.cod.amount += snapshot.paymentMethods.cashOnDelivery.amount;
    paymentSummary.cod.count += snapshot.paymentMethods.cashOnDelivery.orderCount;
    
    paymentSummary.online.amount += snapshot.paymentMethods.online.amount;
    paymentSummary.online.count += snapshot.paymentMethods.online.orderCount;
    
    paymentSummary.wallet.amount += snapshot.paymentMethods.wallet.amount;
    paymentSummary.wallet.count += snapshot.paymentMethods.wallet.orderCount;
    
    paymentSummary.upi.amount += snapshot.paymentMethods.upi.amount;
    paymentSummary.upi.count += snapshot.paymentMethods.upi.orderCount;
    
    paymentSummary.cards.amount += snapshot.paymentMethods.cards.amount;
    paymentSummary.cards.count += snapshot.paymentMethods.cards.orderCount;
  });

  const totalAmount = Object.values(paymentSummary).reduce((sum, method) => sum + method.amount, 0);

  Object.keys(paymentSummary).forEach(method => {
    paymentSummary[method].percentage = totalAmount > 0 
      ? (paymentSummary[method].amount / totalAmount) * 100 
      : 0;
  });

  return paymentSummary;
};

// Get discount analysis
revenueSnapshotSchema.statics.getDiscountAnalysis = async function(startDate, endDate) {
  const snapshots = await this.find({
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  });

  const discountSummary = {
    totalDiscount: 0,
    platformFunded: 0,
    restaurantFunded: 0,
    coupons: { amount: 0, usage: 0 },
    referrals: { amount: 0, usage: 0 },
    loyaltyPoints: { amount: 0, usage: 0 },
    firstOrder: { amount: 0, usage: 0 },
    freeDelivery: { amount: 0, usage: 0 }
  };

  snapshots.forEach(snapshot => {
    discountSummary.totalDiscount += snapshot.discounts.total;
    discountSummary.platformFunded += snapshot.discounts.platformFunded;
    discountSummary.restaurantFunded += snapshot.discounts.restaurantFunded;
    
    discountSummary.coupons.amount += snapshot.discounts.coupons.amount;
    discountSummary.coupons.usage += snapshot.discounts.coupons.usageCount;
    
    discountSummary.referrals.amount += snapshot.discounts.referrals.amount;
    discountSummary.referrals.usage += snapshot.discounts.referrals.usageCount;
    
    discountSummary.loyaltyPoints.amount += snapshot.discounts.loyaltyPoints.amount;
    discountSummary.loyaltyPoints.usage += snapshot.discounts.loyaltyPoints.usageCount;
    
    discountSummary.firstOrder.amount += snapshot.discounts.firstOrder.amount;
    discountSummary.firstOrder.usage += snapshot.discounts.firstOrder.usageCount;
    
    discountSummary.freeDelivery.amount += snapshot.discounts.freeDelivery.amount;
    discountSummary.freeDelivery.usage += snapshot.discounts.freeDelivery.usageCount;
  });

  return discountSummary;
};

// Get refund analysis
revenueSnapshotSchema.statics.getRefundAnalysis = async function(startDate, endDate) {
  const snapshots = await this.find({
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  });

  const refundSummary = {
    totalRefunds: 0,
    totalAmount: 0,
    fullRefunds: { amount: 0, count: 0 },
    partialRefunds: { amount: 0, count: 0 },
    bornByPlatform: 0,
    bornByRestaurant: 0,
    bornByPartner: 0,
    reasons: {}
  };

  snapshots.forEach(snapshot => {
    refundSummary.totalRefunds += snapshot.refunds.count;
    refundSummary.totalAmount += snapshot.refunds.total;
    
    refundSummary.fullRefunds.amount += snapshot.refunds.fullRefunds.amount;
    refundSummary.fullRefunds.count += snapshot.refunds.fullRefunds.count;
    
    refundSummary.partialRefunds.amount += snapshot.refunds.partialRefunds.amount;
    refundSummary.partialRefunds.count += snapshot.refunds.partialRefunds.count;
    
    refundSummary.bornByPlatform += snapshot.refunds.bornByPlatform;
    refundSummary.bornByRestaurant += snapshot.refunds.bornByRestaurant;
    refundSummary.bornByPartner += snapshot.refunds.bornByPartner;

    snapshot.refunds.reasons.forEach(reason => {
      if (!refundSummary.reasons[reason.reason]) {
        refundSummary.reasons[reason.reason] = { amount: 0, count: 0 };
      }
      refundSummary.reasons[reason.reason].amount += reason.amount;
      refundSummary.reasons[reason.reason].count += reason.count;
    });
  });

  return refundSummary;
};

// Get profit analysis
revenueSnapshotSchema.statics.getProfitAnalysis = async function(startDate, endDate) {
  const snapshots = await this.find({
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  }).sort({ startDate: 1 });

  const profitData = {
    snapshots: [],
    totalGrossProfit: 0,
    totalNetProfit: 0,
    totalRevenue: 0,
    totalExpenses: 0,
    averageMargin: 0
  };

  snapshots.forEach(snapshot => {
    profitData.snapshots.push({
      date: snapshot.startDate,
      gross: snapshot.profit.gross,
      net: snapshot.profit.net,
      margin: snapshot.profit.margin,
      revenue: snapshot.platformRevenue.total,
      expenses: snapshot.expenses.total
    });

    profitData.totalGrossProfit += snapshot.profit.gross;
    profitData.totalNetProfit += snapshot.profit.net;
    profitData.totalRevenue += snapshot.platformRevenue.total;
    profitData.totalExpenses += snapshot.expenses.total;
  });

  if (profitData.totalRevenue > 0) {
    profitData.averageMargin = (profitData.totalNetProfit / profitData.totalRevenue) * 100;
  }

  return profitData;
};

// Get revenue trends
revenueSnapshotSchema.statics.getRevenueTrends = async function(period, startDate, endDate) {
  const snapshots = await this.find({
    period,
    startDate: { $gte: startDate },
    endDate: { $lte: endDate }
  }).sort({ startDate: 1 });

  const trends = snapshots.map(snapshot => ({
    date: snapshot.startDate,
    revenue: snapshot.platformRevenue.total,
    orders: snapshot.orders.total,
    averageOrderValue: snapshot.orders.averageOrderValue,
    commission: snapshot.platformRevenue.commission.amount,
    deliveryFee: snapshot.platformRevenue.deliveryFee.amount,
    profit: snapshot.profit.net
  }));

  return trends;
};

// Calculate week number
revenueSnapshotSchema.statics.getWeekNumber = function(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
};

// Calculate quarter
revenueSnapshotSchema.statics.getQuarter = function(month) {
  return Math.ceil(month / 3);
};

// Aggregate hourly to daily
revenueSnapshotSchema.statics.aggregateHourlyToDaily = async function(date) {
  const startDate = new Date(date);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(startDate);
  endDate.setHours(23, 59, 59, 999);

  const hourlySnapshots = await this.find({
    period: 'Hourly',
    startDate: { $gte: startDate, $lte: endDate }
  });

  if (hourlySnapshots.length === 0) return null;

  const dailyData = {
    grossRevenue: { total: 0, fromDeliveredOrders: 0 },
    platformRevenue: { 
      total: 0, 
      commission: { amount: 0 },
      deliveryFee: { amount: 0 },
      platformFee: { amount: 0 }
    },
    orders: { total: 0, delivered: 0, cancelled: 0 },
    refunds: { total: 0, count: 0 },
    discounts: { total: 0 },
    expenses: { total: 0 },
    profit: { gross: 0, net: 0 }
  };

  hourlySnapshots.forEach(snapshot => {
    dailyData.grossRevenue.total += snapshot.grossRevenue.total;
    dailyData.grossRevenue.fromDeliveredOrders += snapshot.grossRevenue.fromDeliveredOrders;
    
    dailyData.platformRevenue.total += snapshot.platformRevenue.total;
    dailyData.platformRevenue.commission.amount += snapshot.platformRevenue.commission.amount;
    dailyData.platformRevenue.deliveryFee.amount += snapshot.platformRevenue.deliveryFee.amount;
    dailyData.platformRevenue.platformFee.amount += snapshot.platformRevenue.platformFee.amount;
    
    dailyData.orders.total += snapshot.orders.total;
    dailyData.orders.delivered += snapshot.orders.delivered;
    dailyData.orders.cancelled += snapshot.orders.cancelled;
    
    dailyData.refunds.total += snapshot.refunds.total;
    dailyData.refunds.count += snapshot.refunds.count;
    
    dailyData.discounts.total += snapshot.discounts.total;
    dailyData.expenses.total += snapshot.expenses.total;
    
    dailyData.profit.gross += snapshot.profit.gross;
    dailyData.profit.net += snapshot.profit.net;
  });

  return await this.createOrUpdateDaily(startDate, dailyData);
};

// Clean up old snapshots
revenueSnapshotSchema.statics.cleanupOldSnapshots = async function(daysToKeep = 365) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

  const result = await this.deleteMany({
    period: { $in: ['Hourly', 'Daily'] },
    startDate: { $lt: cutoffDate },
    isFinalized: false
  });

  return result.deletedCount;
};

const RevenueSnapshot = mongoose.model('RevenueSnapshot', revenueSnapshotSchema);

module.exports = RevenueSnapshot;