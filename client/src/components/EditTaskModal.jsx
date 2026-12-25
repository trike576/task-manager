function EditTaskModal({
    task,
    formData,
    onChange,
    onSubmit,
    onClose,
    saving
}) {
    if (!task) return null;

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div
                className="modal"
                onMouseDown={e => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div>
                        <h2>Edit Task</h2>
                        <p>Update your task details.</p>
                    </div>

                    <button className="close-button" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Task title</label>
                        <input
                            name="title"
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
                            value={formData.description}
                            onChange={onChange}
                            rows={4}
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

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditTaskModal;