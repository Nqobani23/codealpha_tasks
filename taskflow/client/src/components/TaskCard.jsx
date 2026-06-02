export default function TaskCard({ task, onOpen, onMove, onDelete }) {
  return (
    <div className="task-card" onClick={onOpen}>
      <div className="task-title">{task.title}</div>
      {task.description && <div className="muted small">{task.description.slice(0, 80)}{task.description.length > 80 ? '...' : ''}</div>}
      <div className="task-meta">
        {task.assignees && task.assignees.map(a => (
          <span key={a.id} className="avatar" title={a.name}>{a.name[0]}</span>
        ))}
      </div>
      <div className="row task-actions" onClick={e => e.stopPropagation()}>
        <select value={task.status} onChange={e => onMove(e.target.value)} className="input small-input">
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button className="btn-link error" onClick={onDelete}>×</button>
      </div>
    </div>
  );
}
