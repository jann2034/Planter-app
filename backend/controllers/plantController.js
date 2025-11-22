const plantModel = require('../models/plantModel');

const getPlants = async (req, res) => {
    try {
        const plants = await plantModel.getPlants();
        res.json(plants);

    } catch (error) {
        console.error('Error fetching plants:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

const createPlant = async (req, res) => {
    const plantData = req.body;
    const userId = req.user.id;
    const image = req.file ? req.file.filename : null;

    try {
        const result = await plantModel.createPlant(plantData, image, userId);
        res.status(201).json({ message: 'Plant created', plant: result });

    } catch (error) {
        console.error('Error creating plant:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const editPlant = async (req, res) => {
    const plantId = parseInt(req.params.id);
    const updatedData = req.body;
    const userId = req.user.id;

    // If file uploaded, update picture path
    if (req.file) {
        updatedData.picture = req.file.filename;
    }

    try {
        const updatedPlant = await plantModel.updatePlant(plantId, updatedData, userId);
        if (!updatedPlant) {
            return res.status(404).json({ message: 'Plant not found or update failed' });
        }
        res.json(updatedPlant);

    } catch (error) {
        console.error('Error updating plant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

const deletePlant = async (req, res) => {
    const plantId = parseInt(req.params.id);

    try {
        const result = await plantModel.deletePlant(plantId);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Plant not found' });
        }
        res.json({ message: 'Plant deleted successfully' });

    } catch (error) {
        console.error('Error deleting plant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    createPlant,
    getPlants,
    deletePlant,
    editPlant
};