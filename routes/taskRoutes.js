const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

const allowedFields = [
    'title',
    'description',
    'status',
    'priority',
    'dueDate'
];

function validateId(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: 'Invalid task ID.'
        });
    }

    next();
}

function validateFields(req, res, next) {
    if (
        !req.body ||
        typeof req.body !== 'object' ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            message: 'A valid request body is required.'
        });
    }

    const invalidFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            message: `Invalid fields: ${invalidFields.join(', ')}`
        });
    }

    next();
}

// Get all tasks belonging to the logged-in user
router.get('/', async (req, res) => {
    const tasks = await Task.find({
        user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(tasks);
});

// Get one task
router.get('/:id', validateId, async (req, res) => {
    const task = await Task.findOne({
        _id: req.params.id,
        user: req.user.id
    });

    if (!task) {
        return res.status(404).json({
            message: 'Task not found.'
        });
    }

    res.json(task);
});

// Create task
router.post('/', validateFields, async (req, res) => {
    const task = await Task.create({
        ...req.body,
        user: req.user.id
    });

    res.status(201).json(task);
});

// Update task
router.patch('/:id', validateId, validateFields, async (req, res) => {
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: 'No fields provided for update.'
        });
    }

    const task = await Task.findOneAndUpdate(
        {
            _id: req.params.id,
            user: req.user.id
        },
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!task) {
        return res.status(404).json({
            message: 'Task not found.'
        });
    }

    res.json(task);
});

// Delete task
router.delete('/:id', validateId, async (req, res) => {
    const task = await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id
    });

    if (!task) {
        return res.status(404).json({
            message: 'Task not found.'
        });
    }

    res.json({
        message: 'Task deleted successfully.'
    });
});

module.exports = router;