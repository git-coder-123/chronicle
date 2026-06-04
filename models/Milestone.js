const mongoose = require('mongoose');

const MilestoneSchema = new mongoose.Schema({
  year: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  description: { type: String, required: true },
  questStatus: { 
    type: String, 
    enum: ['locked', 'in-progress', 'completed'], 
    default: 'locked' 
  },
  badgeIcon: { type: String, default: '🏆' }
});

module.exports = mongoose.model('Milestone', MilestoneSchema);
