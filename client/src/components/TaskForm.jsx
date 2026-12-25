function TaskForm({ formData, onChange, onSubmit, saving }) {
    return (
        <form className="task-form" onSubmit={onSubmit}>
            <div className="form-group">
                <label>Task title</label>
                <input
                    type="text"
                    name="title"
                    placeholder="What needs to be done?"
                    value={formData.title}
                    onChange={onChange}
                    required
                    maxLength={100}
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    placeholder="Add some details..."
                    value={formData.description}
                    onChange={onChange}
                    rows={3}
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Priority</label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={onChange}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={onChange}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>

            <button className="primary-button" type="submit" disabled={saving}>
                {saving ? 'Adding...' : '+ Add Task'}
            </button>
        </form>
    );
}

export default TaskForm;