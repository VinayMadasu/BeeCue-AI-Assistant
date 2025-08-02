import './Sidebar.css';

function Sidebar({ sessions, onSelect }) {
    return (
        <div className="sidebar">
            <h2 className="sidebar-title">🕒 BeeCue History</h2>
            <ul className="session-list">
                {sessions.map((s) => (
                    <li
                        key={s.id}
                        onClick={() => onSelect(s.id)}
                        className="session-item"
                    >
                        {s.title}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Sidebar;
