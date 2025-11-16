const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide a campaign name'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['search', 'display', 'shopping', 'video', 'app', 'performance-max'],
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'ended', 'draft'],
    default: 'draft',
  },
  budget: {
    daily: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
    },
  },
  targeting: {
    locations: [String],
    keywords: [String],
    demographics: {
      age: [String],
      gender: String,
    },
  },
  performance: {
    impressions: {
      type: Number,
      default: 0,
    },
    clicks: {
      type: Number,
      default: 0,
    },
    conversions: {
      type: Number,
      default: 0,
    },
    spend: {
      type: Number,
      default: 0,
    },
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update updatedAt on save
campaignSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Campaign', campaignSchema);