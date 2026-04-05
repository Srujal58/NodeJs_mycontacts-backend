const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//@desc Register an user
//@route POST /api/users/register
//@access Public

const registerUser = asyncHandler(async(req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400).json({ message: "Please fill all the fields" });
        throw new Error("Please fill all the fields");
    }   
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400).json({ message: "User already exists" });
        throw new Error("User already exists");
    }                   
    // Hash the password before saving the user
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log(" The hashed password is: ", hashedPassword);
    const user = await User.create({
        username,
        email,
        password: hashedPassword
    });

    res.status(201).json({'message': 'User registered successfully'});
});

//@desc Login an user
//@route POST /api/users/login
//@access Public

const loginUser = asyncHandler(async(req, res) => {
        const { email, password } = req.body;       
        if (!email || !password) {
            res.status(400).json({ message: "Please fill all the fields" });
            throw new Error("Please fill all the fields");
        }   
        const user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ message: "Invalid credentials" });
            throw new Error("Invalid credentials");
        }   
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            res.status(400).json({ message: "Invalid credentials" });
            throw new Error("Invalid credentials");
        }       
            
        
        const accessToken = jwt.sign(
            {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                },
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({ accessToken });
});
  

//@desc Get current user
//@route GET /api/users/current
//@access Private


const getCurrentUser = asyncHandler(async(req, res) => {
  res.json({'message': 'Get current user'});
});     



module.exports = {
  registerUser, loginUser, getCurrentUser       
};
