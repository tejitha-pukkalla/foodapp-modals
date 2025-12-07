const mongoose = require('mongoose');

const systemMaintenanceSchema = new mongoose.Schema({
  // ============================================
  // SYSTEM STATUS
  // ============================================
  systemStatus: {
    status: {
      type: String,
      enum: ['Active', 'Maintenance', 'Degraded', 'Outage'],
      default: 'Active'
    },
    statusMessage: {
      type: String,
      default: 'All systems operational',
      maxlength: 500
    },
    lastStatusChange: {
      type: Date,
      default: Date.now
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null
    }
  },

  // ============================================
  // UPTIME TRACKING
  // ============================================
  uptime: {
    currentUptime: {
      type: Number,
      default: 99.9 // percentage
    },
    last24Hours: {
      type: Number,
      default: 100
    },
    last7Days: {
      type: Number,
      default: 99.9
    },
    last30Days: {
      type: Number,
      default: 99.8
    },
    lastDowntime: {
      date: { type: Date, default: null },
      durationMinutes: { type: Number, default: 0 },
      reason: { type: String, default: null }
    }
  },

  // ============================================
  // MAINTENANCE MODE
  // ============================================
  maintenanceMode: {
    isEnabled: {
      type: Boolean,
      default: false
    },
    message: {
      title: {
        type: String,
        default: 'Under Maintenance',
        maxlength: 100
      },
      description: {
        type: String,
        default: 'We\'re upgrading our systems to serve you better! We\'ll be back online shortly.',
        maxlength: 500
      },
      estimatedDuration: {
        type: String,
        default: '2 hours'
      }
    },
    schedule: {
      startTime: {
        type: Date,
        default: null
      },
      endTime: {
        type: Date,
        default: null
      }
    },
    whitelistedIPs: [{
      ip: { type: String, required: true },
      description: { type: String, default: 'Admin IP' },
      addedAt: { type: Date, default: Date.now }
    }],
    whitelistedUsers: [{
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      userType: {
        type: String,
        enum: ['Admin', 'SuperAdmin', 'Developer'],
        required: true
      },
      addedAt: { type: Date, default: Date.now }
    }],
    affectedServices: [{
      type: String,
      enum: ['All', 'Customer App', 'Restaurant App', 'Partner App', 'Admin Panel', 'API', 'Website'],
      default: ['All']
    }],
    activatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null
    },
    activatedAt: {
      type: Date,
      default: null
    }
  },

  // ============================================
  // SCHEDULED MAINTENANCE
  // ============================================
  scheduledMaintenance: [{
    title: {
      type: String,
      required: true,
      maxlength: 100
    },
    description: {
      type: String,
      maxlength: 500
    },
    scheduledStart: {
      type: Date,
      required: true
    },
    scheduledEnd: {
      type: Date,
      required: true
    },
    estimatedDuration: {
      type: Number,
      required: true // in minutes
    },
    affectedServices: [{
      type: String,
      enum: ['All', 'Customer App', 'Restaurant App', 'Partner App', 'Admin Panel', 'API', 'Website']
    }],
    notifyUsers: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true },
      inApp: { type: Boolean, default: true }
    },
    notificationSent: {
      type: Boolean,
      default: false
    },
    notificationTime: {
      type: Date,
      default: null
    },
    status: {
      type: String,
      enum: ['Scheduled', 'In Progress', 'Completed', 'Cancelled'],
      default: 'Scheduled'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true
    },
    completedAt: {
      type: Date,
      default: null
    },
    actualDuration: {
      type: Number,
      default: null // in minutes
    }
  }],

  // ============================================
  // CACHE MANAGEMENT
  // ============================================
  cache: {
    lastCleared: {
      all: { type: Date, default: null },
      restaurants: { type: Date, default: null },
      users: { type: Date, default: null },
      orders: { type: Date, default: null },
      menus: { type: Date, default: null }
    },
    autoClearSchedule: {
      enabled: { type: Boolean, default: true },
      frequency: {
        type: String,
        enum: ['Hourly', 'Daily', 'Weekly', 'Never'],
        default: 'Daily'
      },
      time: {
        type: String,
        default: '03:00' // 3:00 AM
      }
    },
    cacheSize: {
      current: { type: Number, default: 0 }, // in MB
      maxAllowed: { type: Number, default: 1024 } // 1 GB
    }
  },

  // ============================================
  // DATABASE BACKUP
  // ============================================
  backup: {
    lastBackup: {
      date: { type: Date, default: null },
      size: { type: Number, default: 0 }, // in MB
      status: {
        type: String,
        enum: ['Success', 'Failed', 'In Progress'],
        default: 'Success'
      },
      location: { type: String, default: null },
      errorMessage: { type: String, default: null }
    },
    autoBackupSchedule: {
      enabled: { type: Boolean, default: true },
      frequency: {
        type: String,
        enum: ['Daily', 'Weekly', 'Monthly'],
        default: 'Daily'
      },
      time: {
        type: String,
        default: '03:00' // 3:00 AM
      },
      retentionDays: {
        type: Number,
        default: 30,
        min: 7,
        max: 365
      }
    },
    backupHistory: [{
      date: { type: Date, required: true },
      size: { type: Number, required: true },
      status: {
        type: String,
        enum: ['Success', 'Failed'],
        required: true
      },
      location: { type: String },
      triggeredBy: {
        type: String,
        enum: ['Auto', 'Manual'],
        default: 'Auto'
      },
      adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
      }
    }],
    storageProvider: {
      type: String,
      enum: ['AWS S3', 'Google Cloud', 'Azure', 'Local', 'FTP'],
      default: 'AWS S3'
    },
    encryptBackups: {
      type: Boolean,
      default: true
    }
  },

  // ============================================
  // SYSTEM HEALTH MONITORING
  // ============================================
  health: {
    lastChecked: {
      type: Date,
      default: Date.now
    },
    services: {
      database: {
        status: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
        responseTime: { type: Number, default: 0 }, // ms
        lastChecked: { type: Date, default: Date.now }
      },
      api: {
        status: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
        responseTime: { type: Number, default: 0 },
        lastChecked: { type: Date, default: Date.now }
      },
      paymentGateway: {
        status: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
        responseTime: { type: Number, default: 0 },
        lastChecked: { type: Date, default: Date.now }
      },
      notifications: {
        status: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
        lastChecked: { type: Date, default: Date.now }
      },
      storage: {
        status: { type: String, enum: ['Healthy', 'Degraded', 'Down'], default: 'Healthy' },
        usedSpace: { type: Number, default: 0 }, // GB
        totalSpace: { type: Number, default: 100 }, // GB
        lastChecked: { type: Date, default: Date.now }
      }
    },
    alerts: [{
      type: {
        type: String,
        enum: ['Critical', 'Warning', 'Info'],
        required: true
      },
      service: { type: String, required: true },
      message: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
      resolved: { type: Boolean, default: false },
      resolvedAt: { type: Date, default: null },
      resolvedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
      }
    }]
  },

  // ============================================
  // SYSTEM LOGS
  // ============================================
  logs: {
    enableLogging: {
      type: Boolean,
      default: true
    },
    logLevel: {
      type: String,
      enum: ['Error', 'Warning', 'Info', 'Debug'],
      default: 'Info'
    },
    retentionDays: {
      type: Number,
      default: 90,
      min: 7,
      max: 365
    },
    logTypes: {
      errorLogs: { type: Boolean, default: true },
      accessLogs: { type: Boolean, default: true },
      auditLogs: { type: Boolean, default: true },
      performanceLogs: { type: Boolean, default: false }
    }
  },

  // ============================================
  // VERSION CONTROL
  // ============================================
  version: {
    api: {
      current: { type: String, default: '1.0.0' },
      latest: { type: String, default: '1.0.0' },
      lastUpdated: { type: Date, default: Date.now }
    },
    customerApp: {
      android: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' },
        forceUpdate: { type: Boolean, default: false }
      },
      ios: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' },
        forceUpdate: { type: Boolean, default: false }
      }
    },
    restaurantApp: {
      android: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' }
      },
      ios: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' }
      }
    },
    partnerApp: {
      android: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' }
      },
      ios: {
        current: { type: String, default: '1.0.0' },
        minimum: { type: String, default: '1.0.0' }
      }
    }
  },

  // ============================================
  // EMERGENCY CONTROLS
  // ============================================
  emergency: {
    killSwitch: {
      enabled: { type: Boolean, default: false },
      reason: { type: String, default: null },
      activatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
      },
      activatedAt: { type: Date, default: null }
    },
    blockNewOrders: {
      enabled: { type: Boolean, default: false },
      reason: { type: String, default: null }
    },
    blockNewSignups: {
      enabled: { type: Boolean, default: false },
      reason: { type: String, default: null }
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
systemMaintenanceSchema.index({ 'systemStatus.status': 1 });
systemMaintenanceSchema.index({ 'maintenanceMode.isEnabled': 1 });
systemMaintenanceSchema.index({ 'scheduledMaintenance.status': 1 });
systemMaintenanceSchema.index({ 'health.alerts.resolved': 1 });

// ============================================
// METHODS
// ============================================

// Enable maintenance mode
systemMaintenanceSchema.methods.enableMaintenance = async function(config, adminId) {
  this.maintenanceMode.isEnabled = true;
  this.maintenanceMode.message = config.message || this.maintenanceMode.message;
  this.maintenanceMode.schedule = config.schedule || {};
  this.maintenanceMode.affectedServices = config.affectedServices || ['All'];
  this.maintenanceMode.activatedBy = adminId;
  this.maintenanceMode.activatedAt = new Date();
  
  this.systemStatus.status = 'Maintenance';
  this.systemStatus.lastStatusChange = new Date();
  this.systemStatus.changedBy = adminId;
  
  await this.save();
  return this;
};

// Disable maintenance mode
systemMaintenanceSchema.methods.disableMaintenance = async function(adminId) {
  this.maintenanceMode.isEnabled = false;
  this.maintenanceMode.activatedBy = null;
  this.maintenanceMode.activatedAt = null;
  
  this.systemStatus.status = 'Active';
  this.systemStatus.statusMessage = 'All systems operational';
  this.systemStatus.lastStatusChange = new Date();
  this.systemStatus.changedBy = adminId;
  
  await this.save();
  return this;
};

// Check if IP is whitelisted
systemMaintenanceSchema.methods.isIPWhitelisted = function(ip) {
  return this.maintenanceMode.whitelistedIPs.some(entry => entry.ip === ip);
};

// Check if user is whitelisted
systemMaintenanceSchema.methods.isUserWhitelisted = function(userId) {
  return this.maintenanceMode.whitelistedUsers.some(
    entry => entry.userId.equals(userId)
  );
};

// Add whitelisted IP
systemMaintenanceSchema.methods.addWhitelistedIP = async function(ip, description, adminId) {
  this.maintenanceMode.whitelistedIPs.push({ ip, description });
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Remove whitelisted IP
systemMaintenanceSchema.methods.removeWhitelistedIP = async function(ip, adminId) {
  this.maintenanceMode.whitelistedIPs = this.maintenanceMode.whitelistedIPs.filter(
    entry => entry.ip !== ip
  );
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Clear cache
systemMaintenanceSchema.methods.clearCache = async function(cacheType, adminId) {
  const now = new Date();
  
  if (cacheType === 'all') {
    this.cache.lastCleared.all = now;
    this.cache.lastCleared.restaurants = now;
    this.cache.lastCleared.users = now;
    this.cache.lastCleared.orders = now;
    this.cache.lastCleared.menus = now;
  } else {
    this.cache.lastCleared[cacheType] = now;
  }
  
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Trigger backup
systemMaintenanceSchema.methods.triggerBackup = async function(adminId) {
  const backupEntry = {
    date: new Date(),
    size: 0, // Will be updated after backup
    status: 'In Progress',
    triggeredBy: 'Manual',
    adminId: adminId
  };
  
  this.backupHistory.push(backupEntry);
  this.backup.lastBackup.status = 'In Progress';
  this.backup.lastBackup.date = new Date();
  
  await this.save();
  
  // Actual backup logic would go here
  // For now, mock success
  setTimeout(async () => {
    this.backup.lastBackup.status = 'Success';
    this.backup.lastBackup.size = Math.random() * 1000; // Mock size
    backupEntry.status = 'Success';
    backupEntry.size = this.backup.lastBackup.size;
    await this.save();
  }, 5000);
  
  return this;
};

// Schedule maintenance
systemMaintenanceSchema.methods.scheduleMaintenance = async function(maintenanceData, adminId) {
  maintenanceData.createdBy = adminId;
  this.scheduledMaintenance.push(maintenanceData);
  this.lastUpdatedBy = adminId;
  await this.save();
  return this;
};

// Update system health
systemMaintenanceSchema.methods.updateHealth = async function(service, status, responseTime) {
  if (this.health.services[service]) {
    this.health.services[service].status = status;
    if (responseTime !== undefined) {
      this.health.services[service].responseTime = responseTime;
    }
    this.health.services[service].lastChecked = new Date();
  }
  this.health.lastChecked = new Date();
  await this.save();
  return this;
};

// Add health alert
systemMaintenanceSchema.methods.addAlert = async function(alertData) {
  this.health.alerts.push(alertData);
  await this.save();
  return this;
};

// Resolve alert
systemMaintenanceSchema.methods.resolveAlert = async function(alertId, adminId) {
  const alert = this.health.alerts.id(alertId);
  if (alert) {
    alert.resolved = true;
    alert.resolvedAt = new Date();
    alert.resolvedBy = adminId;
    await this.save();
  }
  return this;
};

// Activate emergency kill switch
systemMaintenanceSchema.methods.activateKillSwitch = async function(reason, adminId) {
  this.emergency.killSwitch.enabled = true;
  this.emergency.killSwitch.reason = reason;
  this.emergency.killSwitch.activatedBy = adminId;
  this.emergency.killSwitch.activatedAt = new Date();
  
  this.systemStatus.status = 'Outage';
  this.systemStatus.statusMessage = reason;
  this.systemStatus.changedBy = adminId;
  
  await this.save();
  return this;
};

// Deactivate emergency kill switch
systemMaintenanceSchema.methods.deactivateKillSwitch = async function(adminId) {
  this.emergency.killSwitch.enabled = false;
  this.emergency.killSwitch.reason = null;
  this.emergency.killSwitch.activatedBy = null;
  this.emergency.killSwitch.activatedAt = null;
  
  this.systemStatus.status = 'Active';
  this.systemStatus.statusMessage = 'All systems operational';
  this.systemStatus.changedBy = adminId;
  
  await this.save();
  return this;
};

// ============================================
// STATICS
// ============================================

// Get system maintenance settings (singleton)
systemMaintenanceSchema.statics.getSettings = async function() {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

// Check if system is in maintenance
systemMaintenanceSchema.statics.isInMaintenance = async function() {
  const settings = await this.getSettings();
  return settings.maintenanceMode.isEnabled;
};

// Get upcoming scheduled maintenance
systemMaintenanceSchema.statics.getUpcomingMaintenance = async function() {
  const settings = await this.getSettings();
  const now = new Date();
  
  return settings.scheduledMaintenance.filter(
    m => m.status === 'Scheduled' && m.scheduledStart > now
  ).sort((a, b) => a.scheduledStart - b.scheduledStart);
};

const SystemMaintenance = mongoose.model('SystemMaintenance', systemMaintenanceSchema);
module.exports = SystemMaintenance;