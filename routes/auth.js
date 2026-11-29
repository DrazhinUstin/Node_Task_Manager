const express = require('express');
const { register, login, getUser, updateUser } = require('../controllers/auth');
const verifyUser = require('../middleware/verify-user');

const router = express.Router();

router.post('/register', register);

router.post('/login', login);

router.route('/user').all(verifyUser).get(getUser).post(updateUser);

module.exports = router;
