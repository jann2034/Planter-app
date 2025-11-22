const express = require("express");
const router = express.Router();

const upload = require('../services/multerConfig');  // <-- multer
const authentication = require('../services/authentication');

const userController = require('../controllers/userController');
const addressController = require('../controllers/addressController');
const paymentController = require('../controllers/paymentController');


//router for general routes

router.post('/login', userController.loginUser);
router.post('/register', upload.single('profile_pic'), userController.registerUser); // multer middleware

router.use(authentication.authenticateToken);
router.get('/addresses', addressController.getAddresses);
router.get('/payments', paymentController.getPayments);

module.exports = router;
