const express = require("express");
const router = express.Router();
const requestController = require('../controllers/requestController');
const authentication = require('../services/authentication');

//Router for requests
router.use(authentication.authenticateToken);

router.get('/', requestController.getRequests);
router.post('/new', requestController.createRequest);
router.patch('/:id', requestController.editRequest);
router.delete('/:id', requestController.deleteRequest);

module.exports = router;