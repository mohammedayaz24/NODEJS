const express = require('express')
const router = express.Router();
const authController = require('../controllers/auth.controller');

//POST - RESGISTER
router.post('/register', authController.registerUser);






module.exports = router;