
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const { getStores, submitRating } = require('../controllers/userController');

router.use(auth, role('Normal User'));

router.get('/stores', getStores);
router.post('/ratings', submitRating);

module.exports = router;