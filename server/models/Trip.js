const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const tripSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String,
    required: true
  },
  budget: {
    type: String,
    enum: ['budget', 'moderate', 'luxury'],
    required: true
  },
  travelStyle: {
    type: String,
    enum: ['adventure', 'relaxation', 'cultural', 'foodie', 'family', 'romantic'],
    required: true
  },
  travelers: {
    type: Number,
    default: 1
  },
  interests: {
    type: [String],
    default: []
  },
  itinerary: {
    type: mongoose.Schema.Types.Mixed
  },
  shareId: {
    type: String,
    unique: true,
    sparse: true,
    default: uuidv4
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

tripSchema.index({ user: 1 });
tripSchema.index({ shareId: 1 });

const Trip = mongoose.model('Trip', tripSchema);
module.exports = Trip;
