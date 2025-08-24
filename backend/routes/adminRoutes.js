
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { 
    addUser, 
    addStore, 
    getUsers, 
    getStores 
} = require('../controllers/adminController');

router.use(authMiddleware, roleMiddleware('System Administrator'));

// User management
router.post('/users', addUser);
router.get('/users', getUsers);

// Store management
router.post('/stores', addStore);
router.get('/stores', getStores);

module.exports = router;