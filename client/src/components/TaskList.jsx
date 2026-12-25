function TaskList({ tasks, onEdit, onDelete, deletingId }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">☑</div>
                <h3>No tasks found</h3>
                <p>Try changing your search or create a new task.</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <article className="task-card" key={task._id}>
                    <div className="task-main">

                        <div className="task-top-row">
                            <div className="task-title-row">
                                <h3>{task.title}</h3>

                                <span className={`priority priority-${task.priority.toLowerCase()}`}>
                                    {task.priority}
                                </span>
                            </div>

                            <div className="task-inline-meta">
                                <span className={`status status-${task.status.toLowerCase().replace(' ', '-')}`}>
                                    {task.status}
                                </span>

                                <span className="task-date">
                                    {new Date(task.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>

                        <p className="task-description">
                            {task.description || 'No description provided.'}
                        </p>

                    </div>

                    <div className="task-actions">
                        <button
                            type="button"
                            className="edit-button"
                            onClick={() => onEdit(task)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            className="delete-button"
                            onClick={() => onDelete(task._id)}
                            disabled={deletingId === task._id}
                        >
                            {deletingId === task._id
                                ? 'Deleting...'
                                : 'Delete'}
                        </button>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default TaskList;