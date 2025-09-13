const express = require('express');
const router = express.Router();

const UsersController = require('../controller/UsersController');

// login route
router.post('/login', UsersController.login);

// signup route
router.post('/signup', UsersController.signup);

module.exports = router;