function createTask(tasks, title) {
    let maxId = 0;
    for (let i = 0; i < tasks.length; i++) {
        maxId = Math.max(maxId, tasks[i].id);
    }
    const newTask = {
        id: maxId + 1,
        title: title,
        completed: false
    };
    return newTask;
}

function findTask(tasks, id) {
    return tasks.find(task => task.id === id);
}

function deleteTask(tasks, id) {
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }
    tasks.splice(index, 1);
    return true;
}

function updateTask(tasks, id, updates) {
    const task = findTask(tasks, id);
    if (!task) {
        return null;
    }
    if (updates.title !== undefined) {
        task.title = updates.title;
    }
    if (updates.completed !== undefined) {
        task.completed = updates.completed;
    }
    return task;
}

module.exports = {
    createTask,
    findTask,
    deleteTask,
    updateTask
};