const userModel = require('../models/userModel.js');
const authService = require('../services/authentication');

//-------------------------------------------------------USER INFO-------------------------------------------------------
async function registerUser(req, res, next) {
    const userData = req.body; //we get this from the frontend API request

    // If file was uploaded, add the path to userData
    if (req.file) {
        // Store relative path for frontend use
        userData.profile_pic = req.file.filename;
    } else {
        userData.profile_pic = null;
    }

    try {
        // Step 1: Check if user already exists
        const existingUser = await userModel.getUserByEmail(userData.email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Step 2: Hash the password
        //Is it better to hash it here or in the model? - for michael
       userData.password = await authService.hashPassword(userData.password);

        // Step 3: Create new user in the database
        const newUser = await userModel.createUser(userData);

        // Step 4: Generate JWT and send back
        const token = authService.generateToken(newUser);
        res.status(201).json({
            token,
            userId: newUser.id,
            email: newUser.email,
            name: newUser.name, // optional if you need
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

const loginUser = async (req, res) => {
    console.log('here');
    const userData = req.body; //we get this from the frontend API request

    try {
        // Step 1: Find user in database
        const user = await userModel.getUserByEmail(userData.email);

        if (!user) {
            return res.status(401).json({ message: 'user not found' });
        }

        // Step 2: Check if password matches
        const passwordMatch = await authService.comparePasswords(userData.password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Step 3: Generate JWT and send back
        const token = authService.generateToken(user);
        console.log('Login attempt:', req.body);
        res.status(200).json({
            token,
            userId: user.id,
            email: user.email,
            name: user.name, // optional if you need
        }); //sending a response with the token and user info

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

async function getUsers(req, res, next) {
    try {
        const users = await userModel.getUsers();
        res.json(users);
    } catch (err) {
        next(err);
    }
}

async function getUser(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    try {
        const user = await userModel.getUserById(userId); // Assuming you have a method to get user by ID
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        next(err);
    }
}

async function getCurrentUser(req, res, next) {
    try {
        const userId = req.user.id; // Extract user ID from the token
        const user = await userModel.getUserById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        next(err);
    }
}

async function editUser(req, res, next){
    const userId = parseInt(req.params.id);
    const updatedData = req.body;

    // If file uploaded, update profile_pic path
    if (req.file) {
        updatedData.profile_pic = req.file.filename;
    }

    try {
        if(updatedData.password) {
            updatedData.password = await authService.hashPassword(updatedData.password);
        }
        const updatedUser = await userModel.updateUser(userId, updatedData);
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found or update failed' });
        }
        res.json(updatedUser);
    } catch (err) {
        next(err);
    }
}

async function deleteUser(req, res, next){
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    try {
        const deletedUser = await userModel.deleteUser(userId); // Assuming you have a method to delete user by ID
        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found or deletion failed' });
        }
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        next(err);
    }
}


//-------------------------------------------USER PLANTS INFO-------------------------------------------------------
async function getUserPlants(req, res, next) {
    const userId = parseInt(req.params.id); // Get the user ID from the request parameters
    try {
        const plants = await userModel.getUserPlants(userId); // Assuming you have a method to get user's plants
        if (!plants) {
            return res.status(404).json({ message: 'Plants not found for this user' });
        }
        res.json(plants);
    } catch (err) {
        next(err);
    }
}

module.exports = {
    loginUser,
    getUsers,
    getUser,
    getUserPlants,
    registerUser,
    editUser,
    deleteUser,
    getCurrentUser,

};