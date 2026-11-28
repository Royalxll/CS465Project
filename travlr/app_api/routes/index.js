const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/tripsAPI');

router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

module.exports = router;