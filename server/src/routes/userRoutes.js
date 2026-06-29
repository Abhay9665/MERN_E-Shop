const express = require('express');
const { signUp, login } = require('../controllers/userController');

// Routes for user signup and login
const router = express.Router();

router.post('/signup', signUp);
router.post('/login', login);

module.exports = router;
