const express = require('express');
const router = express.Router();
const Signup = require('../controllers/user.controller').Signup;
const Login = require('../controllers/user.controller').Login;

router.post('/signup', Signup);
router.post('/login', Login);
module.exports = router;