const db = require("../services/database");
const getPayments = async ()=> {
    try {
        const [payments] = await db.query("SELECT * FROM payment");
        return payments;
    } catch (err) {
        console.error('Database error in getPayments:', err);
        throw err;
    }
}

const getUserPaymentInfo = async (id) => {
    try {
        const [results] = await db.query('SELECT * FROM payment WHERE user_id = ?', [id]);
        return results[0]; // Return first payment info if found
    } catch (err) {
        console.error('Database error in getUserPaymentInfo:', err);
        throw err;
    }
};

const addPaymentInfo = async (id, paymentInfo) => {
    try {
        let { daily_rate, pref_pay_method } = paymentInfo;
        const [result] = await db.query('INSERT INTO payment (user_id, daily_rate, pref_pay_method) VALUES (?, ?, ?)', [id, daily_rate, pref_pay_method]);
        return result.insertId; // Return the ID of the newly created payment info
    } catch (err) {
        console.error('Database error in addPaymentInfo:', err);
        throw err;
    }
}

const updatePaymentInfo = async (id, updatedPaymentInfo) => {
    try {
        let { daily_rate, pref_pay_method } = updatedPaymentInfo;
        const [result] = await db.query('UPDATE payment SET daily_rate = ?, pref_pay_method = ? WHERE user_id = ?', [daily_rate, pref_pay_method, id]);
        return result.affectedRows > 0; // Return true if update was successful
    } catch (err) {
        console.error('Database error in updatePaymentInfo:', err);
        throw err;
    }
}

const deletePaymentInfo = async (id) => {
    try {
        const [result] = await db.query('DELETE FROM payment WHERE user_id = ?', [id]);
        return result.affectedRows > 0; // Return true if deletion was successful
    } catch (err) {
        console.error('Database error in deletePaymentInfo:', err);
        throw err;
    }
}

module.exports = {
    getPayments,
    getUserPaymentInfo,
    addPaymentInfo,
    updatePaymentInfo,
    deletePaymentInfo
};