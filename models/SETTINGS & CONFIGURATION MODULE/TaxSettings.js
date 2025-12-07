const mongoose = require('mongoose');

const taxSettingsSchema = new mongoose.Schema({
  // ============================================
  // GST CONFIGURATION
  // ============================================
  gst: {
    enabled: {
      type: Boolean,
      default: true
    },
    platformGstin: {
      type: String,
      required: true,
      match: [/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Invalid GSTIN format'],
      default: '29ABCDE1234F1Z5'
    },
    legalBusinessName: {
      type: String,
      required: true,
      default: 'FoodExpress Private Limited'
    },
    registeredAddress: {
      street: { type: String, default: 'Plot No. 123, Tech Park' },
      city: { type: String, default: 'Hyderabad' },
      state: { type: String, default: 'Telangana' },
      pincode: { type: String, default: '500081' },
      country: { type: String, default: 'India' }
    },
    panNumber: {
      type: String,
      required: true,
      match: [/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format'],
      default: 'ABCDE1234F'
    },
    cin: {
      type: String,
      default: null // Corporate Identification Number
    }
  },

  // ============================================
  // TAX RATES BY CATEGORY
  // ============================================
  taxRates: [{
    categoryName: {
      type: String,
      required: true,
      trim: true
    },
    hsnCode: {
      type: String,
      default: null // HSN/SAC code
    },
    cgst: {
      type: Number,
      required: true,
      min: 0,
      max: 50,
      default: 2.5 // 2.5%
    },
    sgst: {
      type: Number,
      required: true,
      min: 0,
      max: 50,
      default: 2.5 // 2.5%
    },
    igst: {
      type: Number,
      min: 0,
      max: 50
      // igst = cgst + sgst (for inter-state)
    },
    cess: {
      type: Number,
      default: 0,
      min: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    effectiveFrom: {
      type: Date,
      default: Date.now
    }
  }],

  // ============================================
  // TAX ON SERVICES
  // ============================================
  serviceTax: {
    deliveryFee: {
      enabled: { type: Boolean, default: true },
      cgst: { type: Number, default: 2.5 },
      sgst: { type: Number, default: 2.5 },
      hsnCode: { type: String, default: '996331' }
    },
    platformFee: {
      enabled: { type: Boolean, default: false },
      cgst: { type: Number, default: 9 },
      sgst: { type: Number, default: 9 },
      hsnCode: { type: String, default: '998599' }
    },
    packagingCharges: {
      enabled: { type: Boolean, default: true },
      cgst: { type: Number, default: 2.5 },
      sgst: { type: Number, default: 2.5 }
    }
  },

  // ============================================
  // COMPLIANCE SETTINGS
  // ============================================
  compliance: {
    mandatoryFssai: {
      type: Boolean,
      default: true
    },
    mandatoryGstAbove: {
      type: Number,
      default: 2000000, // ₹20 Lakh annual turnover
      min: 0
    },
    ageVerificationAlcohol: {
      type: Boolean,
      default: true
    },
    gdprCompliance: {
      type: Boolean,
      default: true
    },
    dataRetentionDays: {
      type: Number,
      default: 90,
      min: 30
    }
  },

  // ============================================
  // INVOICE SETTINGS
  // ============================================
  invoice: {
    autoGenerate: {
      type: Boolean,
      default: true
    },
    prefix: {
      type: String,
      default: 'FE-INV-',
      maxlength: 10
    },
    startingNumber: {
      type: Number,
      default: 10001,
      min: 1
    },
    currentNumber: {
      type: Number,
      default: 10001,
      min: 1
    },
    resetAnnually: {
      type: Boolean,
      default: false
    },
    lastResetDate: {
      type: Date,
      default: null
    },
    includeQRCode: {
      type: Boolean,
      default: true
    },
    includeGstSummary: {
      type: Boolean,
      default: true
    },
    includeHsnCodes: {
      type: Boolean,
      default: true
    },
    digitallySigned: {
      type: Boolean,
      default: false
    },
    template: {
      type: String,
      enum: ['Standard', 'Detailed', 'Simplified'],
      default: 'Standard'
    }
  },

  // ============================================
  // TAX CALCULATION RULES
  // ============================================
  calculationRules: {
    taxInclusivePrice: {
      type: Boolean,
      default: false // If true, prices include tax; if false, tax added on top
    },
    roundingMethod: {
      type: String,
      enum: ['Round', 'Floor', 'Ceil'],
      default: 'Round'
    },
    roundingPrecision: {
      type: Number,
      default: 2, // Decimal places
      min: 0,
      max: 4
    },
    minimumTaxAmount: {
      type: Number,
      default: 0.01, // Minimum ₹0.01
      min: 0
    }
  },

  // ============================================
  // INTER-STATE TAX RULES
  // ============================================
  interState: {
    useIgst: {
      type: Boolean,
      default: true // Use IGST for inter-state transactions
    },
    autoDetectState: {
      type: Boolean,
      default: true
    },
    stateMapping: [{
      stateName: { type: String, required: true },
      stateCode: { type: String, required: true }, // 29 for Karnataka, etc.
      isActive: { type: Boolean, default: true }
    }]
  },

  // ============================================
  // TAX EXEMPTIONS
  // ============================================
  exemptions: {
    enableExemptions: {
      type: Boolean,
      default: true
    },
    exemptCategories: [{
      categoryName: { type: String, required: true },
      reason: { type: String, default: null },
      validFrom: { type: Date, default: Date.now },
      validUntil: { type: Date, default: null },
      isActive: { type: Boolean, default: true }
    }],
    exemptRestaurants: [{
      restaurantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
        required: true
      },
      reason: { type: String, default: null },
      validFrom: { type: Date, default: Date.now },
      validUntil: { type: Date, default: null },
      isActive: { type: Boolean, default: true }
    }]
  },

  // ============================================
  // TAX REPORTS
  // ============================================
  reporting: {
    monthlyGstReport: {
      enabled: { type: Boolean, default: true },
      autoGenerate: { type: Boolean, default: true },
      dayOfMonth: { type: Number, default: 10, min: 1, max: 28 }
    },
    gstr1Format: {
      type: String,
      enum: ['JSON', 'Excel', 'PDF'],
      default: 'Excel'
    },
    emailReports: {
      enabled: { type: Boolean, default: true },
      recipients: [{ type: String }]
    }
  },

  // ============================================
  // TDS (Tax Deducted at Source)
  // ============================================
  tds: {
    enabled: {
      type: Boolean,
      default: false
    },
    applicableFrom: {
      type: Number,
      default: 5000000, // ₹50 Lakh annual income
      min: 0
    },
    rate: {
      type: Number,
      default: 1, // 1% TDS
      min: 0,
      max: 10
    },
    deductOnPayout: {
      type: Boolean,
      default: true
    }
  },

  // ============================================
  // REVERSE CHARGE MECHANISM
  // ============================================
  reverseCharge: {
    enabled: {
      type: Boolean,
      default: false
    },
    applicableServices: [{
      serviceName: { type: String },
      rate: { type: Number },
      isActive: { type: Boolean, default: true }
    }]
  },

  // ============================================
  // LEGAL DOCUMENTS
  // ============================================
  legalDocuments: {
    termsAndConditions: {
      url: { type: String, default: null },
      lastUpdated: { type: Date, default: null },
      version: { type: String, default: '1.0' }
    },
    privacyPolicy: {
      url: { type: String, default: null },
      lastUpdated: { type: Date, default: null },
      version: { type: String, default: '1.0' }
    },
    refundPolicy: {
      url: { type: String, default: null },
      lastUpdated: { type: Date, default: null },
      version: { type: String, default: '1.0' }
    },
    cancellationPolicy: {
      url: { type: String, default: null },
      lastUpdated: { type: Date, default: null },
      version: { type: String, default: '1.0' }
    },
    cookiePolicy: {
      url: { type: String, default: null },
      lastUpdated: { type: Date, default: null },
      version: { type: String, default: '1.0' }
    },
    fssaiCertificate: {
      url: { type: String, default: null },
      expiryDate: { type: Date, default: null }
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
taxSettingsSchema.index({ 'taxRates.categoryName': 1 });
taxSettingsSchema.index({ 'taxRates.isActive': 1 });

// ============================================
// VIRTUAL FIELDS
// ============================================

// Calculate IGST from CGST + SGST
taxSettingsSchema.virtual('totalGst').get(function() {
  return this.taxRates.map(rate => ({
    category: rate.categoryName,
    total: rate.cgst + rate.sgst
  }));
});

// ============================================
// METHODS
// ============================================

// Get tax rate for a category
taxSettingsSchema.methods.getTaxRate = function(categoryName) {
  return this.taxRates.find(
    rate => rate.categoryName === categoryName && rate.isActive
  );
};

// Calculate tax for an item
taxSettingsSchema.methods.calculateTax = function(categoryName, itemPrice, isInterState = false, customerState = null) {
  const rate = this.getTaxRate(categoryName);
  if (!rate) return { cgst: 0, sgst: 0, igst: 0, total: 0 };

  let cgst = 0, sgst = 0, igst = 0;

  if (isInterState && this.interState.useIgst) {
    // Inter-state: Use IGST
    igst = (itemPrice * (rate.cgst + rate.sgst)) / 100;
  } else {
    // Intra-state: Use CGST + SGST
    cgst = (itemPrice * rate.cgst) / 100;
    sgst = (itemPrice * rate.sgst) / 100;
  }

  const cess = (itemPrice * rate.cess) / 100;
  const total = cgst + sgst + igst + cess;

  // Apply rounding
  return {
    cgst: this.roundAmount(cgst),
    sgst: this.roundAmount(sgst),
    igst: this.roundAmount(igst),
    cess: this.roundAmount(cess),
    total: this.roundAmount(total),
    taxableAmount: itemPrice
  };
};

// Round amount based on settings
taxSettingsSchema.methods.roundAmount = function(amount) {
  const precision = this.calculationRules.roundingPrecision;
  const multiplier = Math.pow(10, precision);
  
  switch(this.calculationRules.roundingMethod) {
    case 'Round':
      return Math.round(amount * multiplier) / multiplier;
    case 'Floor':
      return Math.floor(amount * multiplier) / multiplier;
    case 'Ceil':
      return Math.ceil(amount * multiplier) / multiplier;
    default:
      return Math.round(amount * multiplier) / multiplier;
  }
};

// Calculate tax on delivery fee
taxSettingsSchema.methods.calculateDeliveryTax = function(deliveryFee, isInterState = false) {
  if (!this.serviceTax.deliveryFee.enabled) {
    return { cgst: 0, sgst: 0, igst: 0, total: 0 };
  }

  const { cgst, sgst } = this.serviceTax.deliveryFee;
  let cgstAmount = 0, sgstAmount = 0, igstAmount = 0;

  if (isInterState) {
    igstAmount = (deliveryFee * (cgst + sgst)) / 100;
  } else {
    cgstAmount = (deliveryFee * cgst) / 100;
    sgstAmount = (deliveryFee * sgst) / 100;
  }

  return {
    cgst: this.roundAmount(cgstAmount),
    sgst: this.roundAmount(sgstAmount),
    igst: this.roundAmount(igstAmount),
    total: this.roundAmount(cgstAmount + sgstAmount + igstAmount)
  };
};

// Generate next invoice number
taxSettingsSchema.methods.generateInvoiceNumber = async function() {
  // Check if annual reset needed
  if (this.invoice.resetAnnually && this.invoice.lastResetDate) {
    const now = new Date();
    const lastReset = new Date(this.invoice.lastResetDate);
    
    if (now.getFullYear() > lastReset.getFullYear()) {
      this.invoice.currentNumber = this.invoice.startingNumber;
      this.invoice.lastResetDate = now;
    }
  }

  const invoiceNumber = `${this.invoice.prefix}${this.invoice.currentNumber}`;
  this.invoice.currentNumber += 1;
  await this.save();

  return invoiceNumber;
};

// Check if category is tax exempt
taxSettingsSchema.methods.isCategoryExempt = function(categoryName) {
  if (!this.exemptions.enableExemptions) return false;
  
  return this.exemptions.exemptCategories.some(
    exempt => exempt.categoryName === categoryName && 
              exempt.isActive &&
              (!exempt.validUntil || exempt.validUntil >= new Date())
  );
};

// Check if restaurant is tax exempt
taxSettingsSchema.methods.isRestaurantExempt = function(restaurantId) {
  if (!this.exemptions.enableExemptions) return false;
  
  return this.exemptions.exemptRestaurants.some(
    exempt => exempt.restaurantId.equals(restaurantId) && 
              exempt.isActive &&
              (!exempt.validUntil || exempt.validUntil >= new Date())
  );
};

// Add tax rate for category
taxSettingsSchema.methods.addTaxRate = async function(rateData, adminId) {
  // Calculate IGST
  rateData.igst = rateData.cgst + rateData.sgst;
  
  this.taxRates.push(rateData);
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Update tax rate
taxSettingsSchema.methods.updateTaxRate = async function(categoryName, updates, adminId) {
  const rateIndex = this.taxRates.findIndex(r => r.categoryName === categoryName);
  
  if (rateIndex >= 0) {
    this.taxRates[rateIndex] = { ...this.taxRates[rateIndex].toObject(), ...updates };
    
    // Recalculate IGST if CGST or SGST changed
    if (updates.cgst || updates.sgst) {
      this.taxRates[rateIndex].igst = this.taxRates[rateIndex].cgst + this.taxRates[rateIndex].sgst;
    }
    
    this.lastUpdatedBy = adminId;
    await this.save();
  }
  
  return this;
};

// ============================================
// STATICS
// ============================================

// Get tax settings (singleton)
taxSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({
      taxRates: [
        { categoryName: 'Food Items', cgst: 2.5, sgst: 2.5, igst: 5, hsnCode: '9963' },
        { categoryName: 'Restaurant Service', cgst: 2.5, sgst: 2.5, igst: 5, hsnCode: '9963' },
        { categoryName: 'Packaged Food', cgst: 6, sgst: 6, igst: 12, hsnCode: '2106' },
        { categoryName: 'Bakery Items', cgst: 2.5, sgst: 2.5, igst: 5, hsnCode: '1905' },
        { categoryName: 'Ice Cream', cgst: 9, sgst: 9, igst: 18, hsnCode: '2105' }
      ]
    });
  }
  return settings;
};

const TaxSettings = mongoose.model('TaxSettings', taxSettingsSchema);
module.exports = TaxSettings;