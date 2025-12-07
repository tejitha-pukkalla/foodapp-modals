const mongoose = require('mongoose');

const platformHealthSchema = new mongoose.Schema({
  // ============================================
  // HEALTH CHECK IDENTIFIER
  // ============================================
  healthCheckId: {
    type: String,
    required: true,
    unique: true,
    default: function() {
      return `HLT${Date.now().toString().slice(-8)}${Math.floor(Math.random() * 1000)}`;
    }
  },

  // ============================================
  // CHECK TIMESTAMP
  // ============================================
  timestamp: {
    type: Date,
    default: Date.now,
    required: true,
    index: true
  },

  // For hourly/daily aggregations
  hour: {
    type: Number,
    min: 0,
    max: 23,
    default: function() {
      return new Date().getHours();
    }
  },

  date: {
    type: Date,
    default: function() {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    },
    index: true
  },

  // ============================================
  // OVERALL HEALTH STATUS
  // ============================================
  overallStatus: {
    type: String,
    enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
    required: true,
    default: 'Healthy',
    index: true
  },

  healthScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 100
  },

  // ============================================
  // API SERVER HEALTH
  // ============================================
  apiServer: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    responseTime: {
      average: { type: Number, default: 0 }, // in ms
      p50: { type: Number, default: 0 },
      p95: { type: Number, default: 0 },
      p99: { type: Number, default: 0 },
      max: { type: Number, default: 0 }
    },

    requestsPerMinute: {
      type: Number,
      default: 0
    },

    successRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    errorRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    activeConnections: {
      type: Number,
      default: 0
    },

    cpuUsage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    memoryUsage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // DATABASE HEALTH
  // ============================================
  database: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    connectionPool: {
      active: { type: Number, default: 0 },
      idle: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      waiting: { type: Number, default: 0 }
    },

    queryPerformance: {
      averageTime: { type: Number, default: 0 }, // in ms
      slowQueries: { type: Number, default: 0 },
      failedQueries: { type: Number, default: 0 }
    },

    replication: {
      status: {
        type: String,
        enum: ['Healthy', 'Lagging', 'Error', 'Unknown'],
        default: 'Healthy'
      },
      lag: { type: Number, default: 0 } // in seconds
    },

    storage: {
      used: { type: Number, default: 0 }, // in MB
      total: { type: Number, default: 0 }, // in MB
      percentage: { type: Number, default: 0 },
      available: { type: Number, default: 0 }
    },

    operations: {
      reads: { type: Number, default: 0 },
      writes: { type: Number, default: 0 },
      updates: { type: Number, default: 0 },
      deletes: { type: Number, default: 0 }
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // CACHE/REDIS HEALTH
  // ============================================
  cache: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    hitRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    missRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    evictionRate: {
      type: Number,
      default: 0
    },

    memoryUsage: {
      used: { type: Number, default: 0 }, // in MB
      max: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 }
    },

    connectedClients: {
      type: Number,
      default: 0
    },

    commandsPerSecond: {
      type: Number,
      default: 0
    },

    lastError: {
      timestamp: Date,
      message: String
    }
  },

  // ============================================
  // PAYMENT GATEWAY HEALTH
  // ============================================
  paymentGateway: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    gateways: [{
      name: {
        type: String,
        enum: ['Razorpay', 'Paytm', 'PhonePe', 'Stripe', 'Other']
      },
      status: {
        type: String,
        enum: ['Online', 'Offline', 'Degraded'],
        default: 'Online'
      },
      successRate: {
        type: Number,
        default: 100
      },
      failureRate: {
        type: Number,
        default: 0
      },
      averageResponseTime: {
        type: Number,
        default: 0
      },
      transactionsProcessed: {
        type: Number,
        default: 0
      },
      lastChecked: {
        type: Date,
        default: Date.now
      }
    }],

    overallSuccessRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    failedTransactions: {
      type: Number,
      default: 0
    },

    pendingTransactions: {
      type: Number,
      default: 0
    },

    lastError: {
      timestamp: Date,
      gateway: String,
      message: String,
      code: String
    }
  },

  // ============================================
  // SMS SERVICE HEALTH
  // ============================================
  smsService: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    deliveryRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    failureRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    sent: {
      type: Number,
      default: 0
    },

    delivered: {
      type: Number,
      default: 0
    },

    failed: {
      type: Number,
      default: 0
    },

    pending: {
      type: Number,
      default: 0
    },

    averageDeliveryTime: {
      type: Number,
      default: 0 // in seconds
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // EMAIL SERVICE HEALTH
  // ============================================
  emailService: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    deliveryRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    bounceRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    sent: {
      type: Number,
      default: 0
    },

    delivered: {
      type: Number,
      default: 0
    },

    bounced: {
      type: Number,
      default: 0
    },

    opened: {
      type: Number,
      default: 0
    },

    clicked: {
      type: Number,
      default: 0
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // PUSH NOTIFICATION SERVICE
  // ============================================
  pushNotificationService: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    deliveryRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    sent: {
      type: Number,
      default: 0
    },

    delivered: {
      type: Number,
      default: 0
    },

    failed: {
      type: Number,
      default: 0
    },

    opened: {
      type: Number,
      default: 0
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // MAP SERVICE HEALTH (Google Maps)
  // ============================================
  mapService: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    averageResponseTime: {
      type: Number,
      default: 0 // in ms
    },

    requestsPerMinute: {
      type: Number,
      default: 0
    },

    successRate: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    failedRequests: {
      type: Number,
      default: 0
    },

    apiQuotaUsed: {
      type: Number,
      default: 0
    },

    apiQuotaLimit: {
      type: Number,
      default: 0
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // STORAGE SERVICE (S3/Cloud Storage)
  // ============================================
  storageService: {
    status: {
      type: String,
      enum: ['Healthy', 'Degraded', 'Critical', 'Down'],
      default: 'Healthy'
    },

    used: {
      type: Number,
      default: 0 // in GB
    },

    available: {
      type: Number,
      default: 0 // in GB
    },

    uploadSpeed: {
      type: Number,
      default: 0 // in MB/s
    },

    downloadSpeed: {
      type: Number,
      default: 0 // in MB/s
    },

    operations: {
      uploads: { type: Number, default: 0 },
      downloads: { type: Number, default: 0 },
      deletes: { type: Number, default: 0 }
    },

    lastError: {
      timestamp: Date,
      message: String,
      code: String
    }
  },

  // ============================================
  // EXTERNAL INTEGRATIONS
  // ============================================
  externalIntegrations: [{
    name: String,
    type: {
      type: String,
      enum: ['Payment', 'SMS', 'Email', 'Analytics', 'Other']
    },
    status: {
      type: String,
      enum: ['Online', 'Offline', 'Degraded'],
      default: 'Online'
    },
    lastChecked: {
      type: Date,
      default: Date.now
    },
    responseTime: Number,
    errorCount: {
      type: Number,
      default: 0
    }
  }],

  // ============================================
  // SYSTEM RESOURCES
  // ============================================
  systemResources: {
    cpu: {
      usage: { type: Number, default: 0 },
      cores: { type: Number, default: 0 },
      loadAverage: [Number]
    },

    memory: {
      used: { type: Number, default: 0 }, // in MB
      total: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      free: { type: Number, default: 0 }
    },

    disk: {
      used: { type: Number, default: 0 }, // in GB
      total: { type: Number, default: 0 },
      percentage: { type: Number, default: 0 },
      free: { type: Number, default: 0 }
    },

    network: {
      inbound: { type: Number, default: 0 }, // in MB/s
      outbound: { type: Number, default: 0 },
      activeConnections: { type: Number, default: 0 }
    }
  },

  // ============================================
  // UPTIME & AVAILABILITY
  // ============================================
  uptime: {
    currentUptime: {
      type: Number,
      default: 0 // in seconds
    },

    uptimePercentage: {
      type: Number,
      default: 100,
      min: 0,
      max: 100
    },

    // Uptime tracking
    last24Hours: {
      type: Number,
      default: 100
    },

    last7Days: {
      type: Number,
      default: 100
    },

    last30Days: {
      type: Number,
      default: 100
    },

    lastDowntime: {
      timestamp: Date,
      duration: Number, // in minutes
      reason: String
    }
  },

  // ============================================
  // INCIDENTS
  // ============================================
  activeIncidents: [{
    incidentId: String,
    severity: {
      type: String,
      enum: ['Minor', 'Major', 'Critical']
    },
    component: String,
    description: String,
    startedAt: {
      type: Date,
      default: Date.now
    }
  }],

  recentIncidents: [{
    incidentId: String,
    severity: String,
    component: String,
    description: String,
    startedAt: Date,
    resolvedAt: Date,
    duration: Number // in minutes
  }],

  // ============================================
  // PERFORMANCE METRICS
  // ============================================
  performance: {
    requestsPerSecond: {
      type: Number,
      default: 0
    },

    averageLatency: {
      type: Number,
      default: 0 // in ms
    },

    throughput: {
      type: Number,
      default: 0 // requests/hour
    },

    concurrentUsers: {
      type: Number,
      default: 0
    },

    activeOrders: {
      type: Number,
      default: 0
    },

    queuedJobs: {
      type: Number,
      default: 0
    },

    processingJobs: {
      type: Number,
      default: 0
    }
  },

  // ============================================
  // ERROR TRACKING
  // ============================================
  errors: {
    last5Minutes: {
      type: Number,
      default: 0
    },

    lastHour: {
      type: Number,
      default: 0
    },

    today: {
      type: Number,
      default: 0
    },

    errorRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    topErrors: [{
      errorCode: String,
      errorMessage: String,
      count: Number,
      lastOccurred: Date
    }]
  },

  // ============================================
  // HEALTH CHECK METADATA
  // ============================================
  checkDuration: {
    type: Number,
    default: 0 // in ms
  },

  isManualCheck: {
    type: Boolean,
    default: false
  },

  triggeredBy: {
    type: String,
    enum: ['Automated', 'Manual', 'Alert', 'Incident'],
    default: 'Automated'
  },

  notes: String,

  // ============================================
  // ALERTS GENERATED
  // ============================================
  alertsGenerated: [{
    alertId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Alert'
    },
    component: String,
    severity: String,
    message: String,
    generatedAt: {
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
platformHealthSchema.index({ timestamp: -1 });
platformHealthSchema.index({ date: -1, hour: -1 });
platformHealthSchema.index({ overallStatus: 1, timestamp: -1 });
platformHealthSchema.index({ 'uptime.uptimePercentage': 1 });

// TTL index - keep health checks for 90 days
platformHealthSchema.index({ 
  timestamp: 1 
}, { 
  expireAfterSeconds: 90 * 24 * 60 * 60 
});

// ============================================
// VIRTUALS
// ============================================

// Is system healthy
platformHealthSchema.virtual('isHealthy').get(function() {
  return this.overallStatus === 'Healthy';
});

// Critical components count
platformHealthSchema.virtual('criticalComponentsCount').get(function() {
  let count = 0;
  if (this.apiServer.status === 'Critical') count++;
  if (this.database.status === 'Critical') count++;
  if (this.paymentGateway.status === 'Critical') count++;
  return count;
});

// Health percentage
platformHealthSchema.virtual('healthPercentage').get(function() {
  const components = [
    this.apiServer.status,
    this.database.status,
    this.cache.status,
    this.paymentGateway.status,
    this.smsService.status,
    this.emailService.status,
    this.pushNotificationService.status,
    this.mapService.status
  ];

  const healthyCount = components.filter(s => s === 'Healthy').length;
  return (healthyCount / components.length) * 100;
});

// ============================================
// METHODS
// ============================================

// Calculate overall health score
platformHealthSchema.methods.calculateHealthScore = function() {
  let score = 100;
  
  // API Server (20 points)
  if (this.apiServer.status === 'Critical') score -= 20;
  else if (this.apiServer.status === 'Degraded') score -= 10;
  else if (this.apiServer.errorRate > 5) score -= 5;

  // Database (25 points)
  if (this.database.status === 'Critical') score -= 25;
  else if (this.database.status === 'Degraded') score -= 12;
  
  // Payment Gateway (20 points)
  if (this.paymentGateway.status === 'Critical') score -= 20;
  else if (this.paymentGateway.overallSuccessRate < 95) score -= 10;

  // Cache (10 points)
  if (this.cache.status === 'Critical') score -= 10;
  else if (this.cache.status === 'Degraded') score -= 5;

  // Other services (25 points total)
  const services = [
    this.smsService.status,
    this.emailService.status,
    this.pushNotificationService.status,
    this.mapService.status,
    this.storageService.status
  ];

  services.forEach(status => {
    if (status === 'Critical') score -= 5;
    else if (status === 'Degraded') score -= 2;
  });

  this.healthScore = Math.max(0, score);
  return this.healthScore;
};

// Determine overall status
platformHealthSchema.methods.determineOverallStatus = function() {
  const criticalComponents = [
    this.apiServer.status,
    this.database.status,
    this.paymentGateway.status
  ];

  if (criticalComponents.includes('Down')) {
    this.overallStatus = 'Down';
  } else if (criticalComponents.includes('Critical')) {
    this.overallStatus = 'Critical';
  } else if (criticalComponents.some(s => s === 'Degraded')) {
    this.overallStatus = 'Degraded';
  } else {
    this.overallStatus = 'Healthy';
  }

  return this.overallStatus;
};

// ============================================
// STATICS
// ============================================

// Get latest health check
platformHealthSchema.statics.getLatest = function() {
  return this.findOne()
    .sort({ timestamp: -1 });
};

// Get health checks by date range
platformHealthSchema.statics.getByDateRange = function(startDate, endDate) {
  return this.find({
    timestamp: {
      $gte: startDate,
      $lte: endDate
    }
  }).sort({ timestamp: -1 });
};

// Get today's health checks
platformHealthSchema.statics.getToday = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  return this.find({
    timestamp: {
      $gte: today,
      $lt: tomorrow
    }
  }).sort({ timestamp: -1 });
};

// Get critical health checks
platformHealthSchema.statics.getCritical = function(limit = 50) {
  return this.find({
    overallStatus: { $in: ['Critical', 'Down'] }
  })
  .sort({ timestamp: -1 })
  .limit(limit);
};

// Get uptime statistics
platformHealthSchema.statics.getUptimeStats = async function(days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const checks = await this.find({
    timestamp: { $gte: startDate }
  }).sort({ timestamp: 1 });

  if (checks.length === 0) {
    return {
      averageUptime: 100,
      totalChecks: 0,
      healthyChecks: 0,
      incidents: 0
    };
  }

  const healthyChecks = checks.filter(c => c.overallStatus === 'Healthy').length;
  const averageUptime = (healthyChecks / checks.length) * 100;

  return {
    averageUptime,
    totalChecks: checks.length,
    healthyChecks,
    incidents: checks.filter(c => c.activeIncidents.length > 0).length
  };
};

// Get component status history
platformHealthSchema.statics.getComponentHistory = async function(component, hours = 24) {
  const startDate = new Date();
  startDate.setHours(startDate.getHours() - hours);

  const checks = await this.find({
    timestamp: { $gte: startDate }
  }).sort({ timestamp: 1 });

  return checks.map(check => ({
    timestamp: check.timestamp,
    status: check[component]?.status || 'Unknown',
    metrics: check[component] || {}
  }));
};

// Create health check
platformHealthSchema.statics.createHealthCheck = async function(data) {
  const healthCheck = new this(data);
  
  healthCheck.calculateHealthScore();
  healthCheck.determineOverallStatus();

  return await healthCheck.save();
};

const PlatformHealth = mongoose.model('PlatformHealth', platformHealthSchema);

module.exports = PlatformHealth;