const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const adminAuth = require('../middleware/adminAuth');   

router.get('/login', adminAuth.isLogin, adminController.loadLogin);

router.post('/login', adminController.logIn);

router.get('/dashboard', adminAuth.checkSession, adminController.loadDashboard);

router.post('/edit-user', adminAuth.checkSession, adminController.editUser);

router.delete('/deleteUser/:id', adminAuth.checkSession, adminController.deleteUser);

router.post('/addUser', adminAuth.checkSession, adminController.addUser);

router.post('/search', adminAuth.checkSession, adminController.searchUser);

router.get('/logout', adminAuth.checkSession, adminController.logout)

module.exports = router;