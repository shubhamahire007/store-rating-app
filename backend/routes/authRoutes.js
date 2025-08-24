
const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { signup, login } = require('../controllers/authController');

router.post(
    '/signup',
    [
        check('name', 'Name must be between 20 and 60 characters').isLength({ min: 20, max: 60 }),
        check('email', 'Please include a valid email').isEmail(),
        check('address', 'Address cannot exceed 400 characters').isLength({ max: 400 }),
        check('password', 'Password must be 8-16 characters, with one uppercase and one special character')
            .isLength({ min: 8, max: 16 })
            .matches(/^(?=.*[A-Z])(?=.*[!@#$&*]).*$/),
    ],
    signup
);

router.post('/login', login);

module.exports = router;