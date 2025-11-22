import {API_BASE_URL} from "./apiConfig.js";
// general api service
const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
};



const fetchAddresses = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/addresses`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch addresses');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching addresses:', error);
        throw error;
    }
}


const fetchPlants = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/plants`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch plants');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching plants:', error);
        throw error;
    }
}


const fetchPaymentInfo = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/payments`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch payment info');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching payment info:', error);
        throw error;
    }
}


// Delete Payment for switching to regular
const deletePayment = async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/payment`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
    });

    if (!response.ok) throw new Error("Payment delete failed");

    // 🛠 Only try to parse JSON if there's a body
    const text = await response.text();
    return text ? JSON.parse(text) : {}; // fallback to empty object if no content
};


const createNewPlant = async (plantData) => {
    const token = localStorage.getItem("token");
    const formData = new FormData();

    for (const key in plantData) {
        if (plantData[key] !== null) {
            formData.append(key, plantData[key]);
        }
    }

    try {
        const response = await fetch(`${API_BASE_URL}/plants/new`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`, // ✅ Don't set Content-Type; browser sets it automatically
            },
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Failed to create new plant');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating new plant:', error);
        throw error;
    }
};

const deletePlant = async (plantId) => {

    try {
        const response = await fetch(`${API_BASE_URL}/plants/${plantId}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to delete plant');
        }

        return await response.json();
    } catch (error) {
        console.error('Error deleting plant:', error);
        throw error;
    }
}


const fetchRequests = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/requests`, {
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch requests');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching requests:', error);
        throw error;
    }
}

const createNewRequest = async (requestData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/requests/new`, {
            method: 'POST',
            headers: {
                ...getAuthHeaders(), // includes token
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData),
        });

        if (!response.ok) {
            throw new Error('Failed to create new request');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating new request:', error);
        throw error;
    }
}

const updateRequest = async (requestId, requestData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/requests/${requestId}`, {
            method: 'PATCH',
            headers: getAuthHeaders(),
            body: JSON.stringify(requestData)
        });

        if (!response.ok) throw new Error('Failed to update request');
        return await response.json();
    } catch (error) {
        console.error('Error updating request:', error);
        throw error;
    }
};

const deleteRequest = async (requestId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/requests/${requestId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });

        if (!response.ok) throw new Error('Failed to delete request');
        return await response.json();
    } catch (error) {
        console.error('Error deleting request:', error);
        throw error;
    }
};


export default {

    fetchAddresses,
    fetchPaymentInfo,
    fetchPlants,
    createNewPlant,
    deletePlant,
    fetchRequests,
    createNewRequest,
    updateRequest,
    deleteRequest,
    deletePayment,
};