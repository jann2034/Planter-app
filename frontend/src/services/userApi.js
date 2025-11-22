import {API_BASE_URL} from "./apiConfig.js";
//user related api service

//--------------------------------------------------AUTH-----------------------------------------------
const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
};


const loginUser = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Login failed');
        }

        return await response.json();
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
};

const logoutUser = () => {
    localStorage.removeItem('token'); // Remove token from localStorage
};

const isTokenExpired = (token) => {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Math.floor(Date.now() / 1000); // in seconds
        return payload.exp < currentTime;
    } catch (e) {
        console.error('Error decoding token:', e);
        return true; // Treat as expired if invalid
    }
};


////-----------------------------------------------USER-----------------------------------------------

const fetchUsers = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/users`, {
            headers: getAuthHeaders(),
        });;

        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
}

const fetchUser = async (token, userId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: 'GET',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}

const fetchCurrentUser = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/users/me`, {
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user data');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching current user:', error);
        throw error;
    }
};


const registerUser = async (formData) => {
    const response = await fetch(`${API_BASE_URL}/api/register`, {
        method: 'POST',
        body: formData // Don't set content-type; browser will handle it
    });
    if (!response.ok) throw new Error("Register failed");
    return await response.json(); // expecting { token, userId }
};

const updateUser = async (formData) => {
    const userId = localStorage.getItem('userId');
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${token}` // no Content-Type!
        },
        body: formData
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error("Update user failed");
    }

    return await response.json();
};

const deleteUser = async (userId) => {
    try{
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to delete user');
        }

        return await response.json(); // Assuming the server returns some confirmation
    }catch(error){
        console.error('Error deleting user:', error);
        throw error;
    }
}

//-----------------------------------------------ADDRESS-----------------------------------------------
const submitAddress = async (userId, addressData) => {

    const response = await fetch(`${API_BASE_URL}/users/${userId}/address`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(addressData)
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error("Address submit failed");
    }
};

const fetchUserAddress = async (token, userId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}/address`, {
            method: 'GET',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user Address');
        }

        return await response.json(); // <-- THIS LINE WAS MISSING
    } catch (error) {
        console.error('Error fetching user address:', error);
        throw error;
    }
};

const updateAddress = async (userId, addressData) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/address`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(addressData)
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error("Address update failed");
    }

    return await response.json(); // Return updated address data
}

//-----------------------------------------------PAYMENT-----------------------------------------------
const fetchUserPaymentInfo = async (token, userId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}/payment`, {
            method: 'GET',
            headers: getAuthHeaders(),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch user payment info');
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching user payment info:', error);
        throw error;
    }
}

const submitPayment = async (userId, paymentData) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/payment`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(paymentData)
    });
    if (!response.ok) throw new Error("Payment submit failed");
};

const updatePayment = async (userId, paymentData) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/payment`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(paymentData)
    });
    if (!response.ok) throw new Error("Payment update failed");
};

export default {
    registerUser,
    submitAddress,
    submitPayment,
    fetchUserPaymentInfo,
    loginUser,
    fetchCurrentUser,
    logoutUser,
    isTokenExpired,
    fetchUser,
    fetchUsers,
    fetchUserAddress,
    updateUser,
    updateAddress,
    updatePayment,
    deleteUser
}