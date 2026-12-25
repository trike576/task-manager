import { useState } from 'react';

function Sidebar({ username, onLogout }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const initial = username?.trim().charAt(0).toUpperCase() || 'U';

    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">T</div>
                <span>TaskFlow</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>

                <a href="#dashboard" className="nav-link active">
                    <span>▦</span> Dashboard
                </a>

                <a href="#tasks" className="nav-link">
                    <span>☑</span> My Tasks
                </a>
            </div>

            <div className={`sidebar-bottom ${menuOpen ? 'menu-open' : ''}`}>
                <div className="profile-menu">
                    <button
                        type="button"
                        className="logout-button"
                        onClick={onLogout}
                    >
                        <span>↪</span> Logout
                    </button>
                </div>

                <button
                    type="button"
                    className="profile profile-trigger"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-expanded={menuOpen}
                >
                    <div className="avatar">{initial}</div>

                    <div className="profile-details">
                        <strong>{username}</strong>
                        <small>Personal account</small>
                    </div>

                    <span className="profile-arrow">
                        {menuOpen ? '⌄' : '⌃'}
                    </span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;