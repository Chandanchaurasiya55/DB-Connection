const express = require('express');
const router = express.Router();
const User = require('../models/userModel'); // Use same name as model

// GET all users
router.get('/users', async (req, res) => {
    try {
        const users = await User.find(); // use User here
        res.status(200).json(users);     // same variable name
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

// POST create new user
router.post('/users', async (req, res) => {
    try {
        const { name, age, weight } = req.body;
        const newUser = new User({ name, age, weight });
        await newUser.save();
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: newUser
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

router.put('/user/:id', async (req, res) => {
    const { id } = req.params;
    const { name, age, weight } = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, age, weight },
            { new: true } // return updated document
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        else{
             res.status(200).json({
            success: true,
            message: "User data updated successfully",
            user: updatedUser
        });
    }

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

router.delete('/user/:id', async (req, res) => {
    const { id } = req.params;
    const { name, age, weight } = req.body;
    try{
        const deletedUser = await User.findByIdAndDelete(
            id,
            { name, age, weight },
            { new: true } // return updated document
        );

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        else{
             res.status(200).json({
            success: true,
            message: "User data deleted successfully",
            user: deletedUser
        });
    }
}
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
})

module.exports = router;
