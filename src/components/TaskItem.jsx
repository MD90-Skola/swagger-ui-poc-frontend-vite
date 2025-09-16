export default function TaskItem({ t, onApprove, onCancel, onDelete }) {
    return (
        <li className={`item ${t.status?.toLowerCase()}`}>
            <div style={{flex:1}}>
                <div className="row" style={{alignItems:'center', gap:8}}>
                    <strong>{t.title}</strong>
                    {t.status && <span className={`badge ${t.status.toLowerCase()}`}>{t.status.toLowerCase()}</span>}
                </div>
                <div className="muted">{t.description || 'No description'}</div>
                <div className="row muted" style={{gap:12, marginTop:4}}>
                    {t.assignee && <span>👤 {t.assignee}</span>}
                    {t.dueDate && <span>🗓 {String(t.dueDate).replace('T',' ')}</span>}
                </div>
            </div>
            <div className="row" style={{gap:8}}>
                <button onClick={() => onApprove(t.id)}>✔ Approve</button>
                <button className="warn" onClick={() => onCancel(t.id)}>✖ Cancel</button>
                <button className="danger" onClick={() => onDelete(t.id)}>🗑 Delete</button>
            </div>
        </li>
    )
}
