
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const { getDashboardData } = require('../controllers/storeOwnerController');


router.use(auth, role('Store Owner'));

router.get('/dashboard', getDashboardData);

module.exports = router;