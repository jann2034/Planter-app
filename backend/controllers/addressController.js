const addressModel = require("../models/addressModel");

async function getAddresses(req, res, next) {
    try {
        const addresses = await addressModel.getAddresses(); // Assuming you have a method to get all addresses
        res.json(addresses);
    } catch (err) {
        next(err);
    }
}

async function getUserAddress(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    try {
        const address = await addressModel.getUserAddress(userId); // Assuming you have a method to get user's address
        if (!address) {
            return res.status(404).json({ message: 'Address not found for this user' });
        }
        res.json(address);
    } catch (err) {
        next(err);
    }
}

async function addAddress(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    const addressData = req.body; // Get the address data from the request body

    try {
        const newAddress = await addressModel.addAddress(userId, addressData); // Assuming you have a method to add address
        res.status(201).json(newAddress);
    } catch (err) {
        next(err);
    }
}

async function editAddress(req, res, next){
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    const updatedAddress = req.body; // Get the updated address from the request body

    try {
        const updatedAddr = await addressModel.updateAddress(userId, updatedAddress);
        if (!updatedAddr) {
            return res.status(404).json({ message: 'Address not found or update failed' });
        }
        res.json(updatedAddr);
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getAddresses,
    getUserAddress,
    addAddress,
    editAddress,
};