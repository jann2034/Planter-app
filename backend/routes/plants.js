const express = require("express");
const router = express.Router();
const upload = require('../services/multerConfig');
const plantController = require('../controllers/plantController');
const authentication = require('../services/authentication');

//plant-related router
router.use(authentication.authenticateToken);

router.get('/', plantController.getPlants);
router.post('/new', upload.single('picture'), plantController.createPlant);
router.patch('/:id', upload.single('picture'), plantController.editPlant);
router.delete('/:id', plantController.deletePlant);

module.exports = router;