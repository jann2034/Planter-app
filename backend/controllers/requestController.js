const requestModel = require('../models/requestModel');

const getRequests = async (req, res) => {
    try {
        const requests = await requestModel.getRequests();
        res.json(requests);
    } catch (error) {
        console.error('Error fetching requests:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const createRequest = async (req, res) => {
    const requestData = req.body;
    const userId = req.user.id;

    try {
        const result = await requestModel.createRequest(requestData, userId);
        res.status(201).json({ message: 'Request created', request: result });
    } catch (error) {
        console.error('Error creating request:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const editRequest = async (req, res) => {
    const requestId = parseInt(req.params.id);
    const updatedData = req.body;
    const userId = req.user.id;

    try {
        const updatedRequest = await requestModel.updateRequest(requestId, updatedData, userId);
        if (!updatedRequest) {
            return res.status(404).json({ message: 'Request not found or update failed' });
        }
        res.json(updatedRequest);
    } catch (error) {
        console.error('Error updating request:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteRequest = async (req, res) => {
    const requestId = parseInt(req.params.id);

    try {
        const result = await requestModel.deleteRequest(requestId);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.json({ message: 'Request deleted successfully' });
    } catch (error) {
        console.error('Error deleting request:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getRequests,
    createRequest,
    editRequest,
    deleteRequest
};
