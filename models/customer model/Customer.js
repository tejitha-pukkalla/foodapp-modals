const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const customerSchema = new mongoose.Schema({
  // ============================================
  // BASIC INFORMATION
  // ============================================
  customerId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `CUS${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000)}`;
    }
  },
  
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
  },
  
  alternatePhone: {
    type: String,
    default: null,
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
  },
  
  profileImage: {
    type: String,
    default: null
  },
  
  // ============================================
  // PERSONAL DETAILS
  // ============================================
  dateOfBirth: {
    type: Date,
    default: null
  },
  
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    default: null
  },
  
  // ============================================
  // ACCOUNT INFORMATION
  // ============================================
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false // Don't include in queries by default
  },
  
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  
  isPhoneVerified: {
    type: Boolean,
    default: false
  },
  
  emailVerificationToken: {
    type: String,
    select: false
  },
  
  phoneVerificationOTP: {
    type: String,
    select: false
  },
  
  otpExpiresAt: {
    type: Date,
    select: false
  },
  
  accountStatus: {
    type: String,
    enum: ['Active', 'Inactive', 'Blocked', 'Suspended'],
    default: 'Active'
  },
  
  blockReason: {
    type: String,
    default: null
  },
  
  blockedAt: {
    type: Date,
    default: null
  },
  
  blockedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    default: null
  },
  
  // ============================================
  // REGISTRATION DETAILS
  // ============================================
  registrationDate: {
    type: Date,
    default: Date.now,
    immutable: true
  },
  
  registrationSource: {
    type: String,
    enum: ['Web', 'Android', 'iOS', 'Facebook', 'Google'],
    default: 'Web'
  },
  
  // ============================================
  // LAST ACTIVITY
  // ============================================
  lastLoginDate: {
    type: Date,
    default: null
  },
  
  lastLoginIP: {
    type: String,
    default: null
  },
  
  lastOrderDate: {
    type: Date,
    default: null
  },
  
  // ============================================
  // PREFERENCES
  // ============================================
  preferences: {
    language: {
      type: String,
      enum: ['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Bengali', 'Marathi'],
      default: 'English'
    },
    
    dietaryPreference: {
      type: String,
      enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'Eggetarian', 'No Preference'],
      default: 'No Preference'
    },
    
    favoriteCuisines: [{
      type: String
    }],
    
    spiceLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Spicy', 'Extra Spicy'],
      default: 'Medium'
    },
    
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      whatsapp: { type: Boolean, default: false },
      promotional: { type: Boolean, default: true }
    }
  },
  
  // ============================================
  // STATISTICS (Cached for quick access)
  // ============================================
  stats: {
    totalOrders: {
      type: Number,
      default: 0,
      min: 0
    },
    
    completedOrders: {
      type: Number,
      default: 0,
      min: 0
    },
    
    cancelledOrders: {
      type: Number,
      default: 0,
      min: 0
    },
    
    totalSpent: {
      type: Number,
      default: 0,
      min: 0
    },
    
    averageOrderValue: {
      type: Number,
      default: 0,
      min: 0
    },
    
    lifetimeValue: {
      type: Number,
      default: 0,
      min: 0
    },
    
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    
    totalReviews: {
      type: Number,
      default: 0,
      min: 0
    },
    
    cancellationRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  
  // ============================================
  // CUSTOMER SEGMENT
  // ============================================
  segment: {
    type: String,
    enum: ['VIP', 'Regular', 'Occasional', 'New', 'At-Risk', 'Dormant'],
    default: 'New'
  },
  
  isVIP: {
    type: Boolean,
    default: false
  },
  
  vipSince: {
    type: Date,
    default: null
  },
  
  // ============================================
  // WALLET & CREDITS
  // ============================================
  walletBalance: {
    type: Number,
    default: 0,
    min: 0
  },
  
  loyaltyPoints: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ============================================
  // REFERRAL
  // ============================================
  referralCode: {
    type: String,
    unique: true,
    sparse: true,
    uppercase: true
  },
  
  referredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    default: null
  },
  
  totalReferrals: {
    type: Number,
    default: 0,
    min: 0
  },
  
  referralEarnings: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ============================================
  // PAYMENT METHODS
  // ============================================
  defaultPaymentMethod: {
    type: String,
    enum: ['COD', 'Online', 'Wallet', 'UPI'],
    default: 'COD'
  },
  
  savedCards: [{
    cardToken: {
      type: String,
      required: true
    },
    last4Digits: {
      type: String,
      required: true,
      match: [/^[0-9]{4}$/, 'Invalid card digits']
    },
    cardType: {
      type: String,
      enum: ['Visa', 'Mastercard', 'Rupay', 'Amex'],
      required: true
    },
    cardNetwork: String,
    expiryMonth: {
      type: Number,
      required: true,
      min: 1,
      max: 12
    },
    expiryYear: {
      type: Number,
      required: true
    },
    isDefault: {
      type: Boolean,
      default: false
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  savedUPI: [{
    upiId: {
      type: String,
      required: true
    },
    isDefault: {
      type: Boolean,
      default: false
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // ============================================
  // FCM TOKENS (Push Notifications)
  // ============================================
  fcmTokens: [{
    token: {
      type: String,
      required: true
    },
    device: {
      type: String,
      enum: ['Android', 'iOS', 'Web'],
      required: true
    },
    deviceModel: String,
    appVersion: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // ============================================
  // ADMIN NOTES
  // ============================================
  adminNotes: [{
    note: {
      type: String,
      required: true
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true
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
  },
  
  deletionReason: {
    type: String,
    default: null
  }
  
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// ============================================
// INDEXES
// ============================================
customerSchema.index({ email: 1 });
customerSchema.index({ phone: 1 });
customerSchema.index({ customerId: 1 });
customerSchema.index({ accountStatus: 1 });
customerSchema.index({ segment: 1 });
customerSchema.index({ isVIP: 1 });
customerSchema.index({ 'stats.totalOrders': -1 });
customerSchema.index({ 'stats.lifetimeValue': -1 });
customerSchema.index({ lastOrderDate: -1 });
customerSchema.index({ registrationDate: -1 });
customerSchema.index({ referralCode: 1 });
customerSchema.index({ isDeleted: 1, accountStatus: 1 });

// ============================================
// VIRTUALS
// ============================================
customerSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

customerSchema.virtual('age').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

customerSchema.virtual('daysSinceLastOrder').get(function() {
  if (!this.lastOrderDate) return null;
  const diffTime = Math.abs(new Date() - new Date(this.lastOrderDate));
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

customerSchema.virtual('membershipDuration').get(function() {
  const diffTime = Math.abs(new Date() - new Date(this.registrationDate));
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// ============================================
// MIDDLEWARE
// ============================================

// Hash password before saving
customerSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Generate referral code before saving
customerSchema.pre('save', function(next) {
  if (!this.referralCode && this.isNew) {
    this.referralCode = `${this.firstName.substring(0, 3).toUpperCase()}${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  }
  next();
});

// ============================================
// METHODS
// ============================================

// Compare password
customerSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error(error);
  }
};

// Check if customer is active
customerSchema.methods.isActive = function() {
  return this.accountStatus === 'Active' && !this.isDeleted;
};

// Block customer
customerSchema.methods.blockCustomer = async function(reason, adminId) {
  this.accountStatus = 'Blocked';
  this.blockReason = reason;
  this.blockedAt = new Date();
  this.blockedBy = adminId;
  await this.save();
  return this;
};

// Unblock customer
customerSchema.methods.unblockCustomer = async function() {
  this.accountStatus = 'Active';
  this.blockReason = null;
  this.blockedAt = null;
  this.blockedBy = null;
  await this.save();
  return this;
};

// Update segment based on orders
customerSchema.methods.updateSegment = function() {
  const { totalOrders, lifetimeValue } = this.stats;
  const daysSinceLastOrder = this.daysSinceLastOrder;
  
  // VIP: LTV >= ₹5000
  if (lifetimeValue >= 5000) {
    this.segment = 'VIP';
    this.isVIP = true;
    if (!this.vipSince) {
      this.vipSince = new Date();
    }
  }
  // Regular: 5-20 orders
  else if (totalOrders >= 5 && totalOrders <= 20) {
    this.segment = 'Regular';
    this.isVIP = false;
  }
  // Occasional: 1-5 orders
  else if (totalOrders > 0 && totalOrders < 5) {
    this.segment = 'Occasional';
    this.isVIP = false;
  }
  // New: 0 orders or first order within 30 days
  else if (totalOrders === 0) {
    this.segment = 'New';
    this.isVIP = false;
  }
  
  // At-Risk: No order in last 60-90 days
  if (daysSinceLastOrder && daysSinceLastOrder >= 60 && daysSinceLastOrder < 90) {
    this.segment = 'At-Risk';
  }
  
  // Dormant: No order in last 90+ days
  if (daysSinceLastOrder && daysSinceLastOrder >= 90) {
    this.segment = 'Dormant';
  }
  
  return this.segment;
};

// Update statistics after order
customerSchema.methods.updateStats = function(orderData) {
  this.stats.totalOrders += 1;
  
  if (orderData.status === 'Delivered') {
    this.stats.completedOrders += 1;
    this.stats.totalSpent += orderData.totalAmount;
    this.lastOrderDate = new Date();
  }
  
  if (orderData.status === 'Cancelled') {
    this.stats.cancelledOrders += 1;
  }
  
  // Calculate average order value
  if (this.stats.completedOrders > 0) {
    this.stats.averageOrderValue = this.stats.totalSpent / this.stats.completedOrders;
  }
  
  // Calculate cancellation rate
  if (this.stats.totalOrders > 0) {
    this.stats.cancellationRate = (this.stats.cancelledOrders / this.stats.totalOrders) * 100;
  }
  
  // Update LTV (same as total spent for now)
  this.stats.lifetimeValue = this.stats.totalSpent;
  
  // Update segment
  this.updateSegment();
  
  return this;
};

// Add admin note
customerSchema.methods.addAdminNote = function(note, adminId) {
  this.adminNotes.push({
    note,
    addedBy: adminId,
    addedAt: new Date()
  });
  return this;
};

// Add FCM token
customerSchema.methods.addFCMToken = function(token, device, deviceModel, appVersion) {
  // Check if token already exists
  const existingToken = this.fcmTokens.find(t => t.token === token);
  
  if (!existingToken) {
    this.fcmTokens.push({
      token,
      device,
      deviceModel,
      appVersion,
      addedAt: new Date()
    });
  }
  
  return this;
};

// Remove FCM token
customerSchema.methods.removeFCMToken = function(token) {
  this.fcmTokens = this.fcmTokens.filter(t => t.token !== token);
  return this;
};

// ============================================
// STATICS
// ============================================

// Find active customers
customerSchema.statics.findActive = function() {
  return this.find({ accountStatus: 'Active', isDeleted: false });
};

// Find VIP customers
customerSchema.statics.findVIP = function() {
  return this.find({ isVIP: true, accountStatus: 'Active', isDeleted: false });
};

// Find by segment
customerSchema.statics.findBySegment = function(segment) {
  return this.find({ segment, accountStatus: 'Active', isDeleted: false });
};

// Search customers
customerSchema.statics.searchCustomers = function(searchTerm) {
  return this.find({
    $or: [
      { firstName: new RegExp(searchTerm, 'i') },
      { lastName: new RegExp(searchTerm, 'i') },
      { email: new RegExp(searchTerm, 'i') },
      { phone: new RegExp(searchTerm, 'i') },
      { customerId: new RegExp(searchTerm, 'i') }
    ],
    isDeleted: false
  });
};

const Customer = mongoose.model('Customer', customerSchema);

module.exports = Customer;