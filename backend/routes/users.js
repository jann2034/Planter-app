const express = require("express");
const router = express.Router();

const upload = require('../services/multerConfig');
const authentication = require('../services/authentication');

const userController = require('../controllers/userController');
const addressController = require('../controllers/addressController');
const paymentController = require('../controllers/paymentController');


//User-related router
router.post('/:id/address', addressController.addAddress);
router.post('/:id/payment', paymentController.addPaymentInfo);


router.use(authentication.authenticateToken);
router.get('/', userController.getUsers);
router.get('/me', userController.getCurrentUser);

router.get('/:id', userController.getUser);
router.patch('/:id', upload.single('profile_pic'), userController.editUser);
router.delete('/:id', userController.deleteUser);

router.get('/:id/plants', userController.getUserPlants);

// Address
router.get('/:id/address', addressController.getUserAddress);

router.patch('/:id/address', addressController.editAddress);

// Payment
router.get('/:id/payment', paymentController.getUserPaymentInfo);
router.patch('/:id/payment', paymentController.editPaymentInfo);
router.delete('/:id/payment', paymentController.deletePaymentInfo);

module.exports = router;