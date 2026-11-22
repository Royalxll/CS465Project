const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/tripsAPI');

router.get('/trips', tripsController.tripsList);

module.exports = router;