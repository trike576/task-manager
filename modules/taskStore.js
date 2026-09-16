const fs = require('fs').promises;
const path = require('path');

const AppError = require('./AppError');

const tasksFile = path.join(__dirname, '../tasks.json');

async function loadTasks(){
    try{
        const data = await fs.readFile(tasksFile, 'utf-8');
        return JSON.parse(data);
    }catch(err){
        throw new AppError('Failed to load tasks.', 500);
    }
}

async function saveTasks(tasks){
    try{
        await fs.writeFile(tasksFile, JSON.stringify(tasks, null, 2));
    }catch(err){
        throw new AppError('Failed to save tasks.', 500);
    }
}

module.exports = {
    loadTasks,
    saveTasks
};