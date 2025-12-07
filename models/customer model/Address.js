const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  // ============================================
  // CUSTOMER REFERENCE
  // ============================================
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: [true, 'Customer ID is required']
  },
  
  // ============================================
  // ADDRESS TYPE
  // ============================================
  addressType: {
    type: String,
    enum: ['Home', 'Office', 'Other'],
    required: [true, 'Address type is required']
  },
  
  label: {
    type: String,
    default: function() {
      return this.addressType;
    }
  },
  
  isDefault: {
    type: Boolean,
    default: false
  },
  
  // ============================================
  // ADDRESS DETAILS
  // ============================================
  flatNumber: {
    type: String,
    required: [true, 'Flat/House number is required'],
    trim: true
  },
  
  buildingName: {
    type: String,
    default: null,
    trim: true
  },
  
  street: {
    type: String,
    required: [true, 'Street is required'],
    trim: true
  },
  
  locality: {
    type: String,
    required: [true, 'Locality is required'],
    trim: true
  },
  
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true
  },
  
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true
  },
  
  pincode: {
    type: String,
    required: [true, 'Pincode is required'],
    match: [/^[0-9]{6}$/, 'Please enter a valid 6-digit pincode']
  },
  
  country: {
    type: String,
    default: 'India'
  },
  
  landmark: {
    type: String,
    default: null,
    trim: true
  },
  
  // ============================================
  // CONTACT FOR THIS ADDRESS
  // ============================================
  contactName: {
    type: String,
    default: null,
    trim: true
  },
  
  contactPhone: {
    type: String,
    required: [true, 'Contact phone is required'],
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
  },
  
  // ============================================
  // LOCATION COORDINATES
  // ============================================
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Location coordinates are required'],
      validate: {
        validator: function(v) {
          return v.length === 2;
        },
        message: 'Coordinates must contain exactly 2 values: [longitude, latitude]'
      }
    }
  },
  
  // ============================================
  // DELIVERY INSTRUCTIONS
  // ============================================
  deliveryInstructions: {
    type: String,
    default: null,
    maxlength: 500
  },
  
  // ============================================
  // ADDRESS VERIFICATION
  // ============================================
  isVerified: {
    type: Boolean,
    default: false
  },
  
  verifiedAt: {
    type: Date,
    default: null
  },
  
  // ============================================
  // USAGE STATISTICS
  // ============================================
  totalOrdersFromThisAddress: {
    type: Number,
    default: 0,
    min: 0
  },
  
  lastUsedAt: {
    type: Date,
    default: null
  },
  
  // ============================================
  // SERVICEABILITY
  // ============================================
  isServiceable: {
    type: Boolean,
    default: true
  },
  
  serviceabilityCheckedAt: {
    type: Date,
    default: null
  },
  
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
  }
  
}, {
  timestamps: true
});

// ============================================
// INDEXES
// ============================================
addressSchema.index({ location: '2dsphere' });
addressSchema.index({ customerId: 1, isDefault: -1 });
addressSchema.index({ customerId: 1, isDeleted: 1 });
addressSchema.index({ pincode: 1 });
addressSchema.index({ city: 1 });

// ============================================
// VIRTUALS
// ============================================
addressSchema.virtual('fullAddress').get(function() {
  let address = `${this.flatNumber}`;
  
  if (this.buildingName) {
    address += `, ${this.buildingName}`;
  }
  
  address += `, ${this.street}, ${this.locality}, ${this.city}, ${this.state} - ${this.pincode}`;
  
  if (this.landmark) {
    address += ` (Near ${this.landmark})`;
  }
  
  return address;
});

// ============================================
// MIDDLEWARE
// ============================================

// Before saving, ensure only one default address per customer
addressSchema.pre('save', async function(next) {
  if (this.isDefault && this.isModified('isDefault')) {
    await this.constructor.updateMany(
      { 
        customerId: this.customerId, 
        _id: { $ne: this._id },
        isDeleted: false
      },
      { $set: { isDefault: false } }
    );
  }
  next();
});

// ============================================
// METHODS
// ============================================

// Set as default address
addressSchema.methods.setAsDefault = async function() {
  // Remove default from all other addresses
  await this.constructor.updateMany(
    { 
      customerId: this.customerId, 
      _id: { $ne: this._id },
      isDeleted: false
    },
    { $set: { isDefault: false } }
  );
  
  this.isDefault = true;
  await this.save();
  return this;
};

// Mark address as used
addressSchema.methods.markAsUsed = async function() {
  this.totalOrdersFromThisAddress += 1;
  this.lastUsedAt = new Date();
  await this.save();
  return this;
};

// Verify address
addressSchema.methods.verifyAddress = async function() {
  this.isVerified = true;
  this.verifiedAt = new Date();
  await this.save();
  return this;
};

// Check serviceability
addressSchema.methods.checkServiceability = async function(serviceable = true) {
  this.isServiceable = serviceable;
  this.serviceabilityCheckedAt = new Date();
  await this.save();
  return this;
};

// ============================================
// STATICS
// ============================================

// Find default address for customer
addressSchema.statics.findDefault = function(customerId) {
  return this.findOne({ 
    customerId, 
    isDefault: true, 
    isDeleted: false 
  });
};

// Find all addresses for customer
addressSchema.statics.findByCustomer = function(customerId) {
  return this.find({ 
    customerId, 
    isDeleted: false 
  }).sort({ isDefault: -1, lastUsedAt: -1 });
};

// Find addresses by pincode
addressSchema.statics.findByPincode = function(pincode) {
  return this.find({ 
    pincode, 
    isDeleted: false 
  });
};

// Find serviceable addresses
addressSchema.statics.findServiceable = function(customerId) {
  return this.find({ 
    customerId, 
    isServiceable: true,
    isDeleted: false 
  });
};

const Address = mongoose.model('Address', addressSchema);

module.exports = Address;