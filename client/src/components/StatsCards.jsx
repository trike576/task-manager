function StatsCards({ tasks }) {
    const stats = [
        {
            label: 'Total Tasks',
            value: tasks.length,
            icon: '▦',
            color: 'blue'
        },
        {
            label: 'Pending',
            value: tasks.filter(t => t.status === 'Pending').length,
            icon: '◷',
            color: 'orange'
        },
        {
            label: 'In Progress',
            value: tasks.filter(t => t.status === 'In Progress').length,
            icon: '↗',
            color: 'purple'
        },
        {
            label: 'Completed',
            value: tasks.filter(t => t.status === 'Completed').length,
            icon: '✓',
            color: 'green'
        }
    ];

    return (
        <div className="stats-grid">
            {stats.map(stat => (
                <div className="stat-card" key={stat.label}>
                    <div className={`stat-icon ${stat.color}`}>
                        {stat.icon}
                    </div>

                    <p>{stat.label}</p>
                    <h2>{stat.value}</h2>
                </div>
            ))}
        </div>
    );
}

export default StatsCards;