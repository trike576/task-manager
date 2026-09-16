const express = require('express');
const path = require('path');

require('dotenv').config();

const app = express();

const createTaskRouter = require('./routes/taskRoutes');
const taskStore = require('./modules/taskStore');

const port = process.env.PORT || 3000;
let tasks;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');

async function startServer() {
    try {
        tasks = await taskStore.loadTasks();

        app.use('/', createTaskRouter(() => tasks));

        app.use((req, res) => {
            res.status(404).send('Page not found.');
        });

        app.use((err, req, res, next) => {
            console.log(err.message);
            res.status(err.statusCode || 500).send(err.message);
        });

        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
    } catch (err) {
        console.log(`Failed to start server: ${err.message}`);
    }
}

startServer();