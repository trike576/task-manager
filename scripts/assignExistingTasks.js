require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');
const Task = require('../models/Task');

async function migrateTasks() {
    const email = process.argv[2]?.trim().toLowerCase();

    if (!email) {
        throw new Error('Please provide the registered user email.');
    }

    await mongoose.connect(process.env.MONGODB_URI);

    try {
        const user = await User.findOne({ email });

        if (!user) {
            throw new Error('User not found. Register first.');
        }

        const result = await Task.updateMany(
            {
                $or: [
                    { user: { $exists: false } },
                    { user: null }
                ]
            },
            {
                $set: { user: user._id }
            }
        );

        console.log(`Tasks matched: ${result.matchedCount}`);
        console.log(`Tasks assigned: ${result.modifiedCount}`);

    } finally {
        await mongoose.disconnect();
    }
}

migrateTasks().catch(error => {
    console.error('Migration failed:', error.message);
    process.exitCode = 1;
});