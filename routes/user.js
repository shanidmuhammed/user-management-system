const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const auth = require('../middleware/auth');

router.get('/login', auth.isLogin, userController.loadLogin);

router.post('/login', userController.logIn)

router.get('/signUp', auth.isLogin, userController.loadSignUp);

// router.post('/signUp', auth.signUpMidd, userController.singUp);

router.get('/home', auth.checkSession, userController.loadHome);

router.get('/logout', auth.checkSession, userController.logout);


module.exports = router;