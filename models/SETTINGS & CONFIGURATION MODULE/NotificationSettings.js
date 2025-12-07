const mongoose = require('mongoose');

const notificationSettingsSchema = new mongoose.Schema({
  // ============================================
  // EMAIL CONFIGURATION
  // ============================================
  email: {
    provider: {
      type: String,
      enum: ['SendGrid', 'AWS SES', 'Mailgun', 'Custom SMTP'],
      default: 'SendGrid'
    },
    sendgrid: {
      apiKey: { type: String, default: null },
      fromEmail: { type: String, default: 'noreply@foodexpress.com' },
      fromName: { type: String, default: 'FoodExpress' },
      replyToEmail: { type: String, default: null }
    },
    awsSes: {
      accessKeyId: { type: String, default: null },
      secretAccessKey: { type: String, default: null },
      region: { type: String, default: 'us-east-1' },
      fromEmail: { type: String, default: null }
    },
    mailgun: {
      apiKey: { type: String, default: null },
      domain: { type: String, default: null },
      fromEmail: { type: String, default: null }
    },
    customSmtp: {
      host: { type: String, default: null },
      port: { type: Number, default: 587 },
      username: { type: String, default: null },
      password: { type: String, default: null },
      secure: { type: Boolean, default: true }
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    },
    dailyLimit: {
      type: Number,
      default: 10000
    },
    currentUsage: {
      type: Number,
      default: 0
    },
    lastResetDate: {
      type: Date,
      default: Date.now
    }
  },

  // ============================================
  // SMS CONFIGURATION
  // ============================================
  sms: {
    provider: {
      type: String,
      enum: ['Twilio', 'AWS SNS', 'MSG91', 'TextLocal', 'Custom Gateway'],
      default: 'Twilio'
    },
    twilio: {
      accountSid: { type: String, default: null },
      authToken: { type: String, default: null },
      fromNumber: { type: String, default: null }
    },
    awsSns: {
      accessKeyId: { type: String, default: null },
      secretAccessKey: { type: String, default: null },
      region: { type: String, default: 'ap-south-1' }
    },
    msg91: {
      authKey: { type: String, default: null },
      senderId: { type: String, default: null },
      route: { type: String, default: 'transactional' }
    },
    textLocal: {
      apiKey: { type: String, default: null },
      sender: { type: String, default: null }
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    },
    dailyLimit: {
      type: Number,
      default: 5000
    },
    currentUsage: {
      type: Number,
      default: 0
    },
    costPerMessage: {
      type: Number,
      default: 0.25 // ₹0.25
    },
    lastResetDate: {
      type: Date,
      default: Date.now
    }
  },

  // ============================================
  // PUSH NOTIFICATION CONFIGURATION
  // ============================================
  push: {
    provider: {
      type: String,
      enum: ['Firebase', 'OneSignal', 'AWS SNS'],
      default: 'Firebase'
    },
    firebase: {
      serverKey: { type: String, default: null },
      senderId: { type: String, default: null },
      projectId: { type: String, default: null }
    },
    oneSignal: {
      appId: { type: String, default: null },
      apiKey: { type: String, default: null }
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    },
    dailyLimit: {
      type: Number,
      default: -1 // Unlimited
    },
    currentUsage: {
      type: Number,
      default: 0
    },
    lastResetDate: {
      type: Date,
      default: Date.now
    }
  },

  // ============================================
  // WHATSAPP CONFIGURATION
  // ============================================
  whatsapp: {
    enabled: {
      type: Boolean,
      default: false
    },
    provider: {
      type: String,
      enum: ['Twilio Business API', 'Gupshup', 'Interakt', '360Dialog'],
      default: 'Twilio Business API'
    },
    twilio: {
      accountSid: { type: String, default: null },
      authToken: { type: String, default: null },
      whatsappNumber: { type: String, default: null }
    },
    gupshup: {
      apiKey: { type: String, default: null },
      appName: { type: String, default: null }
    },
    isConnected: {
      type: Boolean,
      default: false
    },
    lastTested: {
      type: Date,
      default: null
    },
    dailyLimit: {
      type: Number,
      default: 1000
    },
    currentUsage: {
      type: Number,
      default: 0
    }
  },

  // ============================================
  // NOTIFICATION TEMPLATES
  // ============================================
  templates: [{
    name: {
      type: String,
      required: true,
      unique: true
    },
    type: {
      type: String,
      enum: ['Order', 'Payment', 'Delivery', 'Marketing', 'System'],
      required: true
    },
    channels: {
      email: { type: Boolean, default: false },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: false },
      whatsapp: { type: Boolean, default: false }
    },
    email: {
      subject: { type: String, default: null },
      body: { type: String, default: null },
      htmlBody: { type: String, default: null }
    },
    sms: {
      content: { type: String, maxlength: 160, default: null }
    },
    push: {
      title: { type: String, maxlength: 65, default: null },
      body: { type: String, maxlength: 240, default: null },
      icon: { type: String, default: null },
      clickAction: { type: String, default: null }
    },
    whatsapp: {
      templateId: { type: String, default: null },
      content: { type: String, default: null }
    },
    variables: [{
      type: String // {customer_name}, {order_id}, etc.
    }],
    isActive: {
      type: Boolean,
      default: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    }
  }],

  // ============================================
  // USER NOTIFICATION PREFERENCES
  // ============================================
  defaultPreferences: {
    customer: {
      orderUpdates: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
        whatsapp: { type: Boolean, default: false }
      },
      promotional: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        push: { type: Boolean, default: true },
        whatsapp: { type: Boolean, default: false }
      },
      newsletter: {
        email: { type: Boolean, default: true }
      }
    },
    restaurant: {
      newOrders: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: true },
        push: { type: Boolean, default: true }
      },
      payouts: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: true }
      },
      reports: {
        email: { type: Boolean, default: true }
      }
    },
    deliveryPartner: {
      newDeliveries: {
        sms: { type: Boolean, default: true },
        push: { type: Boolean, default: true }
      },
      earnings: {
        push: { type: Boolean, default: true }
      }
    }
  },

  // ============================================
  // NOTIFICATION TRIGGERS
  // ============================================
  triggers: {
    orderPlaced: { enabled: true, delay: 0 },
    orderConfirmed: { enabled: true, delay: 0 },
    orderPreparing: { enabled: true, delay: 0 },
    orderOutForDelivery: { enabled: true, delay: 0 },
    orderDelivered: { enabled: true, delay: 0 },
    orderCancelled: { enabled: true, delay: 0 },
    paymentSuccess: { enabled: true, delay: 0 },
    paymentFailed: { enabled: true, delay: 0 },
    refundProcessed: { enabled: true, delay: 0 },
    restaurantPayout: { enabled: true, delay: 0 },
    partnerPayout: { enabled: true, delay: 0 },
    lowBalance: { enabled: true, delay: 0 },
    newRestaurantSignup: { enabled: true, delay: 0 },
    newPartnerSignup: { enabled: true, delay: 0 }
  },

  // ============================================
  // RATE LIMITING
  // ============================================
  rateLimiting: {
    emailPerUser: {
      maxPerHour: { type: Number, default: 10 },
      maxPerDay: { type: Number, default: 50 }
    },
    smsPerUser: {
      maxPerHour: { type: Number, default: 5 },
      maxPerDay: { type: Number, default: 20 }
    },
    pushPerUser: {
      maxPerHour: { type: Number, default: 20 },
      maxPerDay: { type: Number, default: 100 }
    }
  },

  // ============================================
  // RETRY POLICY
  // ============================================
  retryPolicy: {
    enabled: {
      type: Boolean,
      default: true
    },
    maxRetries: {
      type: Number,
      default: 3
    },
    retryDelay: {
      type: Number,
      default: 5 // minutes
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
notificationSettingsSchema.index({ 'templates.name': 1 });
notificationSettingsSchema.index({ 'templates.type': 1 });

// ============================================
// METHODS
// ============================================

// Get template by name
notificationSettingsSchema.methods.getTemplate = function(templateName) {
  return this.templates.find(t => t.name === templateName && t.isActive);
};

// Add or update template
notificationSettingsSchema.methods.upsertTemplate = async function(templateData, adminId) {
  const existingIndex = this.templates.findIndex(t => t.name === templateData.name);
  
  if (existingIndex >= 0) {
    this.templates[existingIndex] = { ...this.templates[existingIndex].toObject(), ...templateData };
  } else {
    templateData.createdBy = adminId;
    this.templates.push(templateData);
  }
  
  await this.save();
  return this;
};

// Check if user can receive notification (rate limiting)
notificationSettingsSchema.methods.canSendNotification = function(userId, channel, userStats) {
  const limits = this.rateLimiting[`${channel}PerUser`];
  if (!limits) return true;

  const hourlyCount = userStats.hourly || 0;
  const dailyCount = userStats.daily || 0;

  return hourlyCount < limits.maxPerHour && dailyCount < limits.maxPerDay;
};

// Check daily usage and reset if needed
notificationSettingsSchema.methods.checkAndResetDailyUsage = function() {
  const now = new Date();
  const lastReset = new Date(this.email.lastResetDate);
  
  // Check if it's a new day
  if (now.getDate() !== lastReset.getDate() || 
      now.getMonth() !== lastReset.getMonth() || 
      now.getFullYear() !== lastReset.getFullYear()) {
    
    this.email.currentUsage = 0;
    this.email.lastResetDate = now;
    this.sms.currentUsage = 0;
    this.sms.lastResetDate = now;
    this.push.currentUsage = 0;
    this.push.lastResetDate = now;
    this.whatsapp.currentUsage = 0;
  }
};

// Increment usage counter
notificationSettingsSchema.methods.incrementUsage = async function(channel) {
  this.checkAndResetDailyUsage();
  
  if (channel === 'email') {
    this.email.currentUsage += 1;
  } else if (channel === 'sms') {
    this.sms.currentUsage += 1;
  } else if (channel === 'push') {
    this.push.currentUsage += 1;
  } else if (channel === 'whatsapp') {
    this.whatsapp.currentUsage += 1;
  }
  
  await this.save();
};

// Test connection for a provider
notificationSettingsSchema.methods.testConnection = async function(channel, adminId) {
  try {
    // Mock test - In real implementation, call actual API
    if (channel === 'email') {
      this.email.isConnected = true;
      this.email.lastTested = new Date();
    } else if (channel === 'sms') {
      this.sms.isConnected = true;
      this.sms.lastTested = new Date();
    } else if (channel === 'push') {
      this.push.isConnected = true;
      this.push.lastTested = new Date();
    } else if (channel === 'whatsapp') {
      this.whatsapp.isConnected = true;
      this.whatsapp.lastTested = new Date();
    }
    
    this.lastUpdatedBy = adminId;
    await this.save();
    
    return { success: true, message: `${channel} connection successful` };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// STATICS
// ============================================

// Get notification settings (singleton)
notificationSettingsSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Get active templates by type
notificationSettingsSchema.statics.getTemplatesByType = async function(type) {
  const settings = await this.getSettings();
  return settings.templates.filter(t => t.type === type && t.isActive);
};

const NotificationSettings = mongoose.model('NotificationSettings', notificationSettingsSchema);
module.exports = NotificationSettings;