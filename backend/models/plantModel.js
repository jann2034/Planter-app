const db = require('../services/database');

const getPlants = async (req, res) => {
    try {
        const [plants] = await db.query("SELECT * FROM plants");
        return plants;
    } catch (err) {
        console.error('Database error in getPlants:', err);
        throw err;
    }
}

const createPlant = async (plantData, picture, userId) => {
    try {
        const { name, species, water_times, unit, amount, other } = plantData;

        const query = `
            INSERT INTO plants (name, species, water_times, unit, amount, other, picture, user_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [name, species, water_times, unit, amount, other, picture, userId];

        const [result] = await db.execute(query, values);

        return {
            id: result.insertId,
            name,
            species,
            picture,
            user_id: userId,
        };
    } catch (error) {
        console.error('Error creating plant:', error);
        throw error; // Rethrow so the controller can handle the error response
    }
};

const updatePlant = async (plantId, updatedData, userId) => {
    try {
        const { name, species, water_times, unit, amount, other, picture } = updatedData;

        const query = `
            UPDATE plants
            SET name = ?, species = ?, water_times = ?, unit = ?, amount = ?, other = ?, picture = ?
            WHERE id = ? AND user_id = ?
        `;
        const values = [name, species, water_times, unit, amount, other, picture || null, plantId, userId];

        const [result] = await db.execute(query, values);

        if (result.affectedRows === 0) {
            return null; // No rows updated means plant not found or not owned by user
        }

        return {
            id: plantId,
            name,
            species,
            picture,
            user_id: userId,
        };
    } catch (error) {
        console.error('Error updating plant:', error);
        throw error; // Rethrow so the controller can handle the error response
    }
}

const deletePlant = async (plantId) => {
    try {
        const [result] = await db.query('DELETE FROM plants WHERE id = ?', [plantId]);
        return result;
    } catch (error) {
        console.error('Error deleting plant:', error);
        throw error; // So the controller can handle the error response
    }
};

module.exports = {
    createPlant,
    getPlants,
    deletePlant,
    updatePlant
};