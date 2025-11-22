const paymentModel = require("../models/paymentModel");

async function getPayments(req, res, next) {
    try {
        const payments = await paymentModel.getPayments(); // Assuming you have a method to get all payments
        res.json(payments);
    } catch (err) {
        next(err);
    }
}

async function getUserPaymentInfo(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    try {
        const paymentInfo = await paymentModel.getUserPaymentInfo(userId);
        if (!paymentInfo) {
            return res.status(404).json({ message: 'Payment info not found for this user' });
        }
        res.json(paymentInfo);
    } catch (err) {
        next(err);
    }
}

async function addPaymentInfo(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    const paymentData = req.body; // Get the payment data from the request body

    try {
        const newPaymentInfo = await paymentModel.addPaymentInfo(userId, paymentData); // Assuming you have a method to add payment info
        res.status(201).json(newPaymentInfo);
    } catch (err) {
        next(err);
    }
}

async function editPaymentInfo(req, res, next){
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    const updatedPaymentInfo = req.body; // Get the updated payment info from the request body

    try {
        const updatedInfo = await paymentModel.updatePaymentInfo(userId, updatedPaymentInfo);
        if (!updatedInfo) {
            return res.status(404).json({ message: 'Payment info not found or update failed' });
        }
        res.json(updatedInfo);
    } catch (err) {
        next(err);
    }
}

async function deletePaymentInfo(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters

    try {
        const result = await paymentModel.deletePaymentInfo(userId);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Payment info not found or already deleted' });
        }
        res.status(204).send(); // No content to send back
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getPayments,
    getUserPaymentInfo,
    addPaymentInfo,
    editPaymentInfo,
    deletePaymentInfo
}