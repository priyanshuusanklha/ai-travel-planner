const Trip = require('../models/Trip');
const { generateItinerary } = require('../services/groqService');
const { v4: uuidv4 } = require('uuid');

const generateTrip = async (req, res) => {
  try {
    const { destination, startDate, endDate, budget, travelStyle, travelers, interests } = req.body;

    if (!destination || !startDate || !endDate || !budget || !travelStyle) {
      return res.status(400).json({ message: 'Missing required trip details' });
    }

    const itinerary = await generateItinerary(req.body);
    res.json(itinerary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to generate trip', error: error.message });
  }
};

const saveTrip = async (req, res) => {
  try {
    const { destination, startDate, endDate, budget, travelStyle, travelers, interests, itinerary } = req.body;

    if (!destination || !startDate || !endDate || !budget || !travelStyle || !itinerary) {
      return res.status(400).json({ message: 'Missing required fields to save trip' });
    }

    const trip = await Trip.create({
      user: req.user._id,
      destination,
      startDate,
      endDate,
      budget,
      travelStyle,
      travelers,
      interests,
      itinerary,
      shareId: uuidv4()
    });

    res.status(201).json(trip);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to save trip' });
  }
};

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch trips' });
  }
};

const getTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    res.json(trip);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch trip' });
  }
};

const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    res.json({ message: 'Trip removed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete trip' });
  }
};

const getSharedTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({ shareId: req.params.shareId });
    if (!trip) {
      return res.status(404).json({ message: 'Shared trip not found' });
    }
    res.json(trip);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch shared trip' });
  }
};

module.exports = {
  generateTrip,
  saveTrip,
  getTrips,
  getTrip,
  deleteTrip,
  getSharedTrip
};
