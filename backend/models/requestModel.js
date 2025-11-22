const db = require('../services/database');

const getRequests = async () => {
    try {
        const [requests] = await db.query("SELECT * FROM requests");
        return requests;
    } catch (err) {
        console.error('Database error in getRequests:', err);
        throw err;
    }
};

const createRequest = async (requestData, user_id) => {
    try {
        const { creation_date, start_date, end_date, pref_location, display_plant_id, other } = requestData;

        const query = `
            INSERT INTO requests (user_id, creation_date, start_date, end_date, pref_location, display_plant_id, other)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [user_id, creation_date, start_date, end_date, pref_location, display_plant_id, other];

        const [result] = await db.execute(query, values);

        return {
            id: result.insertId,
            user_id: user_id,
            creation_date,
            start_date,
            end_date,
            pref_location,
            display_plant_id,
            other
        };
    } catch (error) {
        console.error('Error creating request:', error);
        throw error;
    }
};

const updateRequest = async (requestId, updatedData, userId) => {
    try {
        const { creation_date, start_date, end_date, pref_location, display_plant_id, other, status } = updatedData;

        const query = `
            UPDATE requests
            SET creation_date = ?, start_date = ?, end_date = ?, pref_location = ?, display_plant_id = ?, other = ?, status = ?
            WHERE id = ? AND user_id = ?
        `;
        const values = [creation_date, start_date, end_date, pref_location, display_plant_id, other, status, requestId, userId];

        const [result] = await db.execute(query, values);

        if (result.affectedRows === 0) return null;

        return {
            id: requestId,
            user_id: userId,
            creation_date,
            start_date,
            end_date,
            pref_location,
            display_plant_id,
            other,
            status
        };
    } catch (error) {
        console.error('Error updating request:', error);
        throw error;
    }
}

const deleteRequest = async (requestId) => {
    try {
        const [result] = await db.query('DELETE FROM requests WHERE id = ?', [requestId]);
        return result;
    } catch (error) {
        console.error('Error deleting request:', error);
        throw error;
    }
};

module.exports = {
    getRequests,
    createRequest,
    updateRequest,
    deleteRequest
};
