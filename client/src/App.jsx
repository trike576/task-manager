import { useCallback, useEffect, useMemo, useState } from 'react';
import api from './services/api';

import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCards from './components/StatsCards';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import EditTaskModal from './components/EditTaskModal';

import './App.css';

const initialForm = {
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Pending'
};

function App() {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({ ...initialForm });
    const [editingTask, setEditingTask] = useState(null);
    const [editForm, setEditForm] = useState({ ...initialForm });

    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const [adding, setAdding] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const fetchTasks = useCallback(async () => {
        setLoading(true);

        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to fetch tasks.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Restore an existing login session
    useEffect(() => {
        let cancelled = false;

        async function restoreSession() {
            const token = localStorage.getItem('taskflow_token');

            if (!token) {
                setAuthLoading(false);
                return;
            }

            try {
                const response = await api.get('/auth/me');

                if (!cancelled) {
                    setUser(response.data.user);
                }
            } catch (err) {
                localStorage.removeItem('taskflow_token');

                if (!cancelled) {
                    setUser(null);
                }
            } finally {
                if (!cancelled) {
                    setAuthLoading(false);
                }
            }
        }

        restoreSession();

        return () => {
            cancelled = true;
        };
    }, []);

    // Fetch tasks only after authentication
    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user, fetchTasks]);

    function handleAuthenticated(data) {
        localStorage.setItem('taskflow_token', data.token);
        setUser(data.user);
        setError('');
    }

    function handleLogout() {
        localStorage.removeItem('taskflow_token');

        setUser(null);
        setTasks([]);
        setEditingTask(null);
        setFormData({ ...initialForm });
        setSearch('');
        setFilter('All');
        setError('');
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleEditChange(e) {
        const { name, value } = e.target;

        setEditForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function addTask(e) {
        e.preventDefault();

        if (!formData.title.trim()) {
            setError('Task title cannot be empty.');
            return;
        }

        setAdding(true);

        try {
            const response = await api.post('/tasks', {
                ...formData,
                title: formData.title.trim()
            });

            setTasks(prev => [response.data, ...prev]);
            setFormData({ ...initialForm });
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to add task.'
            );
        } finally {
            setAdding(false);
        }
    }

    function openEditModal(task) {
        setEditingTask(task);

        setEditForm({
            title: task.title,
            description: task.description || '',
            priority: task.priority,
            status: task.status
        });
    }

    async function saveTask(e) {
        e.preventDefault();

        if (!editForm.title.trim()) {
            setError('Task title cannot be empty.');
            return;
        }

        setSaving(true);

        try {
            const response = await api.patch(
                `/tasks/${editingTask._id}`,
                {
                    ...editForm,
                    title: editForm.title.trim()
                }
            );

            setTasks(prev =>
                prev.map(task =>
                    task._id === editingTask._id
                        ? response.data
                        : task
                )
            );

            setEditingTask(null);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to update task.'
            );
        } finally {
            setSaving(false);
        }
    }

    async function deleteTask(taskId) {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        setDeletingId(taskId);

        try {
            await api.delete(`/tasks/${taskId}`);

            setTasks(prev => prev.filter(task => task._id !== taskId));
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message || 'Failed to delete task.'
            );
        } finally {
            setDeletingId(null);
        }
    }

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => {
            const query = search.toLowerCase();

            const matchesSearch =
                task.title.toLowerCase().includes(query) ||
                (task.description || '').toLowerCase().includes(query);

            const matchesFilter =
                filter === 'All' || task.status === filter;

            return matchesSearch && matchesFilter;
        });
    }, [tasks, search, filter]);

    if (authLoading) {
        return (
            <div className="auth-loading">
                Checking your session...
            </div>
        );
    }

    if (!user) {
        return (
            <AuthPage onAuthenticated={handleAuthenticated} />
        );
    }

    return (
        <div className="app-layout">
            <Sidebar
                username={user.name}
                onLogout={handleLogout}
            />

            <main className="main-content">
                <Header
                    search={search}
                    setSearch={setSearch}
                />

                {error && (
                    <div className="error-message">
                        {error}
                        <button onClick={() => setError('')}>×</button>
                    </div>
                )}

                <section id="dashboard">
                    <StatsCards tasks={tasks} />
                </section>

                <section className="content-grid">
                    <div className="panel create-panel">
                        <div className="section-heading">
                            <div>
                                <h2>Create a Task</h2>
                                <p>Add something to your workflow.</p>
                            </div>
                        </div>

                        <TaskForm
                            formData={formData}
                            onChange={handleChange}
                            onSubmit={addTask}
                            saving={adding}
                        />
                    </div>

                    <div className="panel tasks-panel" id="tasks">
                        <div className="section-heading">
                            <div>
                                <h2>Your Tasks</h2>
                                <p>{filteredTasks.length} tasks found</p>
                            </div>
                        </div>

                        <div className="filter-tabs">
                            {[
                                'All',
                                'Pending',
                                'In Progress',
                                'Completed'
                            ].map(item => (
                                <button
                                    key={item}
                                    className={
                                        filter === item
                                            ? 'filter-tab active'
                                            : 'filter-tab'
                                    }
                                    onClick={() => setFilter(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {loading ? (
                            <div className="loading-state">
                                Loading tasks...
                            </div>
                        ) : (
                            <TaskList
                                tasks={filteredTasks}
                                onEdit={openEditModal}
                                onDelete={deleteTask}
                                deletingId={deletingId}
                            />
                        )}
                    </div>
                </section>

                <footer className="footer">
                    TaskFlow · Stay organized. Get things done.
                </footer>
            </main>

            <EditTaskModal
                task={editingTask}
                formData={editForm}
                onChange={handleEditChange}
                onSubmit={saveTask}
                onClose={() => setEditingTask(null)}
                saving={saving}
            />
        </div>
    );
}

export default App;