const mongoose = require('mongoose');

const paymentGatewaySchema = new mongoose.Schema({
  // ============================================
  // ACTIVE PAYMENT GATEWAYS
  // ============================================
  gateways: [{
    name: {
      type: String,
      required: true,
      enum: ['Razorpay', 'Paytm', 'Stripe', 'PhonePe', 'PayU', 'CCAvenue', 'Instamojo'],
      unique: true
    },
    isActive: {
      type: Boolean,
      default: false
    },
    priority: {
      type: Number,
      default: 1,
      min: 1
    },
    mode: {
      type: String,
      enum: ['Live', 'Test'],
      default: 'Test'
    },
    credentials: {
      apiKey: {
        type: String,
        default: null
      },
      secretKey: {
        type: String,
        default: null
      },
      merchantId: {
        type: String,
        default: null
      },
      webhookSecret: {
        type: String,
        default: null
      }
    },
    webhookUrl: {
      type: String,
      default: null
    },
    status: {
      isConnected: {
        type: Boolean,
        default: false
      },
      lastTested: {
        type: Date,
        default: null
      },
      lastError: {
        type: String,
        default: null
      }
    },
    supportedMethods: [{
      type: String,
      enum: ['UPI', 'Cards', 'Wallets', 'Net Banking', 'EMI', 'Buy Now Pay Later']
    }],
    transactionFee: {
      percentage: {
        type: Number,
        default: 2, // 2%
        min: 0
      },
      fixed: {
        type: Number,
        default: 2, // ₹2
        min: 0
      }
    }
  }],

  // ============================================
  // PRIMARY GATEWAY
  // ============================================
  primaryGateway: {
    type: String,
    enum: ['Razorpay', 'Paytm', 'Stripe', 'PhonePe', 'PayU', 'CCAvenue', 'Instamojo'],
    default: 'Razorpay'
  },

  // ============================================
  // PAYMENT METHODS
  // ============================================
  paymentMethods: {
    online: {
      upi: {
        enabled: { type: Boolean, default: true },
        providers: [{
          type: String,
          enum: ['Google Pay', 'PhonePe', 'BHIM', 'Paytm', 'Amazon Pay', 'WhatsApp Pay'],
          default: ['Google Pay', 'PhonePe', 'BHIM']
        }]
      },
      cards: {
        enabled: { type: Boolean, default: true },
        supportedTypes: [{
          type: String,
          enum: ['Visa', 'Mastercard', 'Rupay', 'American Express', 'Diners Club'],
          default: ['Visa', 'Mastercard', 'Rupay']
        }],
        saveCard: {
          enabled: { type: Boolean, default: true }
        }
      },
      wallets: {
        enabled: { type: Boolean, default: true },
        providers: [{
          type: String,
          enum: ['Paytm', 'PhonePe', 'Amazon Pay', 'Mobikwik', 'Freecharge', 'Ola Money'],
          default: ['Paytm', 'PhonePe', 'Amazon Pay']
        }]
      },
      netBanking: {
        enabled: { type: Boolean, default: true },
        banks: [{
          type: String,
          default: ['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB', 'BOB', 'All Banks']
        }]
      },
      emi: {
        enabled: { type: Boolean, default: false },
        minAmount: { type: Number, default: 2000 },
        tenures: [{ 
          type: Number,
          default: [3, 6, 9, 12] 
        }]
      },
      bnpl: { // Buy Now Pay Later
        enabled: { type: Boolean, default: false },
        providers: [{
          type: String,
          enum: ['Simpl', 'LazyPay', 'ZestMoney', 'PayLater'],
          default: []
        }],
        minAmount: { type: Number, default: 500 }
      }
    },
    
    // ============================================
    // CASH ON DELIVERY
    // ============================================
    cod: {
      enabled: {
        type: Boolean,
        default: true
      },
      maxOrderValue: {
        type: Number,
        default: 1000, // ₹1000
        min: 0
      },
      codFee: {
        type: Number,
        default: 10, // ₹10 extra charge
        min: 0
      },
      restrictedPincodes: [{
        type: String
      }]
    },

    // ============================================
    // WALLET/CREDITS
    // ============================================
    platformWallet: {
      enabled: {
        type: Boolean,
        default: true
      },
      minBalance: {
        type: Number,
        default: 1, // ₹1
        min: 0
      },
      maxBalance: {
        type: Number,
        default: 10000, // ₹10,000
        min: 0
      },
      autoRecharge: {
        enabled: { type: Boolean, default: false },
        threshold: { type: Number, default: 100 },
        rechargeAmount: { type: Number, default: 500 }
      }
    }
  },

  // ============================================
  // GATEWAY CHARGES
  // ============================================
  gatewayCharges: {
    paidBy: {
      type: String,
      enum: ['Customer', 'Platform', 'Restaurant'],
      default: 'Customer'
    },
    showSeparately: {
      type: Boolean,
      default: true // Show as separate line item in bill
    },
    defaultPercentage: {
      type: Number,
      default: 2, // 2%
      min: 0,
      max: 10
    },
    defaultFixed: {
      type: Number,
      default: 2, // ₹2
      min: 0
    }
  },

  // ============================================
  // SETTLEMENT & PAYOUT
  // ============================================
  settlement: {
    restaurant: {
      payoutCycle: {
        type: String,
        enum: ['Daily', 'Weekly', 'Bi-weekly', 'Monthly', 'On-demand'],
        default: 'Weekly'
      },
      payoutDay: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', '1st', '15th', 'Last'],
        default: 'Monday'
      },
      autoApproveBelow: {
        type: Number,
        default: 50000, // Auto-approve payouts below ₹50,000
        min: 0
      },
      minPayoutAmount: {
        type: Number,
        default: 500, // Minimum ₹500 for on-demand payout
        min: 0
      },
      settlementHoldDays: {
        type: Number,
        default: 2, // Hold payment for 2 days after delivery
        min: 0
      }
    },
    
    deliveryPartner: {
      payoutCycle: {
        type: String,
        enum: ['Daily', 'Weekly', 'Bi-weekly', 'On-demand'],
        default: 'Weekly'
      },
      payoutDay: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        default: 'Monday'
      },
      minPayoutAmount: {
        type: Number,
        default: 500,
        min: 0
      },
      instantPayout: {
        enabled: { type: Boolean, default: true },
        charges: { type: Number, default: 10 } // ₹10 instant payout fee
      }
    }
  },

  // ============================================
  // REFUND SETTINGS
  // ============================================
  refund: {
    autoRefund: {
      type: Boolean,
      default: true
    },
    refundTo: {
      type: String,
      enum: ['Original Source', 'Wallet', 'Bank Account'],
      default: 'Original Source'
    },
    processingDays: {
      wallet: { type: Number, default: 0 }, // Instant
      upi: { type: Number, default: 3 },
      cards: { type: Number, default: 5 },
      netBanking: { type: Number, default: 5 }
    }
  },

  // ============================================
  // SECURITY SETTINGS
  // ============================================
  security: {
    twoFactorAuth: {
      enabled: { type: Boolean, default: false },
      threshold: { type: Number, default: 5000 } // Enable 2FA for orders > ₹5000
    },
    fraudDetection: {
      enabled: { type: Boolean, default: true },
      maxFailedAttempts: { type: Number, default: 3 },
      blockDuration: { type: Number, default: 30 } // minutes
    },
    sslEnabled: {
      type: Boolean,
      default: true
    }
  },

  // ============================================
  // TESTING & LOGS
  // ============================================
  testing: {
    testMode: {
      type: Boolean,
      default: false
    },
    testCards: [{
      cardNumber: String,
      cvv: String,
      expiry: String,
      description: String
    }]
  },

  logs: {
    enableLogging: {
      type: Boolean,
      default: true
    },
    retentionDays: {
      type: Number,
      default: 90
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
// INDEXES
// ============================================
paymentGatewaySchema.index({ 'gateways.name': 1 });
paymentGatewaySchema.index({ primaryGateway: 1 });

// ============================================
// METHODS
// ============================================

// Get active gateway by name
paymentGatewaySchema.methods.getGateway = function(gatewayName) {
  return this.gateways.find(g => g.name === gatewayName && g.isActive);
};

// Get primary active gateway
paymentGatewaySchema.methods.getPrimaryGateway = function() {
  return this.gateways.find(g => g.name === this.primaryGateway && g.isActive);
};

// Calculate gateway charges
paymentGatewaySchema.methods.calculateGatewayCharges = function(amount, gatewayName = null) {
  let charges = {
    percentage: this.gatewayCharges.defaultPercentage,
    fixed: this.gatewayCharges.defaultFixed
  };

  // If specific gateway provided, use its charges
  if (gatewayName) {
    const gateway = this.getGateway(gatewayName);
    if (gateway) {
      charges = gateway.transactionFee;
    }
  }

  const total = (amount * charges.percentage / 100) + charges.fixed;
  return Math.round(total * 100) / 100;
};

// Check if COD is available for pincode and amount
paymentGatewaySchema.methods.isCODAvailable = function(pincode, orderValue) {
  if (!this.paymentMethods.cod.enabled) return false;
  if (orderValue > this.paymentMethods.cod.maxOrderValue) return false;
  if (this.paymentMethods.cod.restrictedPincodes.includes(pincode)) return false;
  return true;
};

// Test gateway connection
paymentGatewaySchema.methods.testGatewayConnection = async function(gatewayName) {
  const gateway = this.gateways.find(g => g.name === gatewayName);
  if (!gateway) return { success: false, error: 'Gateway not found' };

  try {
    // Mock test - In real implementation, call actual gateway API
    gateway.status.isConnected = true;
    gateway.status.lastTested = new Date();
    gateway.status.lastError = null;
    await this.save();
    return { success: true, message: 'Connection successful' };
  } catch (error) {
    gateway.status.isConnected = false;
    gateway.status.lastError = error.message;
    await this.save();
    return { success: false, error: error.message };
  }
};

// Add or update gateway
paymentGatewaySchema.methods.upsertGateway = async function(gatewayData) {
  const existingIndex = this.gateways.findIndex(g => g.name === gatewayData.name);
  
  if (existingIndex >= 0) {
    // Update existing
    this.gateways[existingIndex] = { ...this.gateways[existingIndex].toObject(), ...gatewayData };
  } else {
    // Add new
    this.gateways.push(gatewayData);
  }
  
  await this.save();
  return this;
};

// Get available payment methods for customer
paymentGatewaySchema.methods.getAvailablePaymentMethods = function(orderValue, pincode) {
  const methods = {
    online: {},
    cod: false,
    wallet: false
  };

  // Online payment methods
  if (this.paymentMethods.online.upi.enabled) {
    methods.online.upi = this.paymentMethods.online.upi.providers;
  }
  if (this.paymentMethods.online.cards.enabled) {
    methods.online.cards = this.paymentMethods.online.cards.supportedTypes;
  }
  if (this.paymentMethods.online.wallets.enabled) {
    methods.online.wallets = this.paymentMethods.online.wallets.providers;
  }
  if (this.paymentMethods.online.netBanking.enabled) {
    methods.online.netBanking = true;
  }
  if (this.paymentMethods.online.emi.enabled && orderValue >= this.paymentMethods.online.emi.minAmount) {
    methods.online.emi = this.paymentMethods.online.emi.tenures;
  }
  if (this.paymentMethods.online.bnpl.enabled && orderValue >= this.paymentMethods.online.bnpl.minAmount) {
    methods.online.bnpl = this.paymentMethods.online.bnpl.providers;
  }

  // COD
  methods.cod = this.isCODAvailable(pincode, orderValue);

  // Wallet
  methods.wallet = this.paymentMethods.platformWallet.enabled;

  return methods;
};

// ============================================
// STATICS
// ============================================

// Get payment gateway settings (singleton)
paymentGatewaySchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({
      gateways: [
        {
          name: 'Razorpay',
          isActive: false,
          priority: 1,
          supportedMethods: ['UPI', 'Cards', 'Wallets', 'Net Banking', 'EMI']
        }
      ]
    });
  }
  return settings;
};

const PaymentGateway = mongoose.model('PaymentGateway', paymentGatewaySchema);
module.exports = PaymentGateway;