const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authenticate = require('../middleware/authMiddleware');

const router = express.Router();

function createToken(userId) {
    return jwt.sign(
        { sub: userId.toString() },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
}

function publicUser(user) {
    return {
        id: user._id,
        name: user.name,
        email: user.email
    };
}

// Register
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body || {};

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Please provide your name, email and password.'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            message: 'Password must contain at least 8 characters.'
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        return res.status(409).json({
            message: 'An account with this email already exists.'
        });
    }

    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password
    });

    res.status(201).json({
        message: 'Account created successfully.',
        token: createToken(user._id),
        user: publicUser(user)
    });
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body || {};

    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({
            message: 'Please provide your email and password.'
        });
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({
            message: 'Invalid email or password.'
        });
    }

    res.json({
        message: 'Login successful.',
        token: createToken(user._id),
        user: publicUser(user)
    });
});

// Get current logged-in user
router.get('/me', authenticate, async (req, res) => {
    const user = await User.findById(req.user.id).select('name email');

    if (!user) {
        return res.status(401).json({
            message: 'User account not found.'
        });
    }

    res.json({
        user: publicUser(user)
    });
});

module.exports = router;