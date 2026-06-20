const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  matchScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  matchingSkills: [{
    type: String
  }],
  missingSkills: [{
    type: String
  }],
  missingKeywords: [{
    type: String
  }],
  suggestions: [{
    type: {
      type: String,
      enum: ['success', 'warning', 'critical', 'info']
    },
    message: String
  }],
  resumeText: {
    type: String
  },
  jobDescription: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);
