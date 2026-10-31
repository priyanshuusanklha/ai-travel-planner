const express = require('express');
const router = express.Router();
const {
  generateTrip,
  saveTrip,
  getTrips,
  getTrip,
  deleteTrip,
  getSharedTrip
} = require('../controllers/tripController');
const { protect } = require('../middleware/authMiddleware');

router.post('/generate', generateTrip);
router.post('/save', protect, saveTrip);
router.get('/', protect, getTrips);
router.get('/shared/:shareId', getSharedTrip);
router.get('/:id', protect, getTrip);
router.delete('/:id', protect, deleteTrip);

module.exports = router;
