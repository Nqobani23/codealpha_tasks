import { useState } from 'react';

export default function NewTaskForm({ users, onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('todo');
  const [assigneeIds, setAssigneeIds] = useState([]);

  function toggleAssignee(id) {
    setAssigneeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  async function submit(e) {
    e.preventDefault();
    await onCreate({ title, description, status, assignee_ids: assigneeIds });
    setTitle(''); setDescription(''); setAssigneeIds([]);
  }

  return (
    <form className="card pad" onSubmit={submit} style={{ margin: '16px 0' }}>
      <label>Title</label>
      <input className="input" required value={title} onChange={e => setTitle(e.target.value)} />
      <label>Description</label>
      <textarea className="input" rows={2} value={description} onChange={e => setDescription(e.target.value)} />
      <label>Status</label>
      <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <label>Assign to</label>
      <div className="chips">
        {users.map(u => (
          <button type="button" key={u.id}
            className={`chip ${assigneeIds.includes(u.id) ? 'active' : ''}`}
            onClick={() => toggleAssignee(u.id)}>
            {u.name}
          </button>
        ))}
      </div>
      <button className="btn btn-primary" style={{ marginTop: 12 }}>Create Task</button>
    </form>
  );
}
