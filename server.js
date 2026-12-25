require('dotenv').config();

const express = require('express');
const connectDB = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const authenticate = require('./middleware/authMiddleware');

const app = express();
const cors = require('cors');

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Server and database are running.'
    });
});

app.use('/api/auth', authRoutes);

// All task endpoints require authentication
app.use('/api/tasks', authenticate, taskRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found.'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    if (err.code === 11000) {
        return res.status(409).json({
            message: 'An account with this email already exists.'
        });
    }

    if (
        err.name === 'ValidationError' ||
        err.name === 'CastError' ||
        err.name === 'StrictModeError'
    ) {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: 'Internal server error.'
    });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing from .env');
        }

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer();