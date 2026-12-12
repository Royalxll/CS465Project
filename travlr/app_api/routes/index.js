const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/tripsAPI');
const authController = require('../controllers/authentication');
const jwt = require('jsonwebtoken');

// Authenticate JSON Web Token
function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header required'
        });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({
            message: 'Invalid authorization header'
        });
    }

    try {
        req.auth = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
}

router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);
router.post('/trips', authenticateJWT, tripsController.tripsAddTrip);
router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);
router.delete('/trips/:tripCode', authenticateJWT, tripsController.tripsDeleteTrip);
// Authentication routes
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;