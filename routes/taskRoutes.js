const express = require('express');

const taskManager = require('../modules/taskManager');
const AppError = require('../modules/AppError');
const taskStore = require('../modules/taskStore');

function createTaskRouter(getTasks) {
    const router = express.Router();

    function validateTask(req, res, next) {
        if (!req.body.title || req.body.title.trim().length === 0) {
            return res.status(400).send('Task title cannot be empty.');
        }

        req.body.title = req.body.title.trim();

        if (req.body.title.length > 100) {
            return res.status(400).send('Task title cannot exceed 100 characters.');
        }

        next();
    }

    router.get('/', (req, res) => {
        res.render('index', {
            tasks: getTasks()
        });
    });

    router.get('/tasks', (req, res) => {
        const tasks = getTasks();
        const titles = tasks.map(task => task.title);
        res.json(titles);
    });

    router.post('/tasks', validateTask, async (req, res, next) => {
        const tasks = getTasks();
        const newTask = taskManager.createTask(tasks, req.body.title);

        try {
            const updatedTasks = [...tasks, newTask];
            await taskStore.saveTasks(updatedTasks);
            tasks.push(newTask);
            res.status(201).json(newTask);
        } catch (err) {
            next(err);
        }
    });

    router.get('/api/tasks', (req, res) => {
        res.json(getTasks());
    });

    router.get('/api/tasks/:id', (req, res, next) => {
        const tasks = getTasks();
        const id = Number(req.params.id);
        const task = taskManager.findTask(tasks, id);

        if (task) {
            res.json(task);
        } else {
            next(new AppError('Task not found.', 404));
        }
    });

    router.delete('/api/tasks/:id', async (req, res, next) => {
        const tasks = getTasks();
        const id = Number(req.params.id);

        try {
            const updatedTasks = tasks.filter(task => task.id !== id);

            if (updatedTasks.length === tasks.length) {
                return next(new AppError('Task not found.', 404));
            }

            await taskStore.saveTasks(updatedTasks);
            tasks.splice(0, tasks.length, ...updatedTasks);
            res.status(200).json('Task deleted successfully.');
        } catch (err) {
            next(new AppError('Failed to delete task.', 500));
        }
    });

    function validateUpdate(req, res, next) {
        const allowedFields = ['title', 'completed'];
        const fields = Object.keys(req.body);

        // No fields provided
        if (fields.length === 0) {
            return res.status(400).send('No fields provided for update.');
        }

        // Unknown fields
        for (const field of fields) {
            if (!allowedFields.includes(field)) {
                return res.status(400).send(`Invalid field: ${field}`);
            }
        }

        // Validate title
        if ('title' in req.body) {
            if (typeof req.body.title !== 'string') {
                return res.status(400).send('Title must be a string.');
            }

            req.body.title = req.body.title.trim();

            if (req.body.title.length === 0) {
                return res.status(400).send('Task title cannot be empty.');
            }

            if (req.body.title.length > 100) {
                return res.status(400).send('A task title cannot exceed 100 characters.');
            }
        }

        // Validate completed
        if ('completed' in req.body && typeof req.body.completed !== 'boolean') {
            return res.status(400).send('Completed must be a boolean.');
        }

        next();
    }

    router.patch('/api/tasks/:id', validateUpdate, async (req, res, next) => {
        const tasks = getTasks();
        const id = Number(req.params.id);

        try {
            const updatedTasks = tasks.map(task => ({ ...task }));
            const updatedTask = taskManager.updateTask(updatedTasks, id, req.body);

            if (!updatedTask) {
                return next(new AppError('Task not found.', 404));
            }

            await taskStore.saveTasks(updatedTasks);
            tasks.splice(0, tasks.length, ...updatedTasks);

            res.json(updatedTask);
        } catch (err) {
            next(new AppError('Failed to update task.', 500));
        }
    });

    return router;
}

module.exports = createTaskRouter;