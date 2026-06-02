import { useEffect, useState } from 'react';
import { api } from '../api';

export default function TaskModal({ task, users, onClose, onChanged }) {
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState('');
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [assigneeIds, setAssigneeIds] = useState((task.assignees || []).map(a => a.id));

  function loadComments() { api(`/tasks/${task.id}/comments`).then(setComments); }
  useEffect(() => { loadComments(); }, [task.id]);

  function toggle(id) {
    setAssigneeIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }
  async function save() {
    await api(`/tasks/${task.id}`, { method: 'PUT', body: { title, description, assignee_ids: assigneeIds } });
    onChanged();
  }
  async function addComment(e) {
    e.preventDefault();
    if (!body.trim()) return;
    await api(`/tasks/${task.id}/comments`, { method: 'POST', body: { body } });
    setBody('');
    loadComments();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="row between">
          <h2>Task #{task.id}</h2>
          <button className="btn-link" onClick={onClose}>✕</button>
        </div>
        <label>Title</label>
        <input className="input" value={title} onChange={e => setTitle(e.target.value)} />
        <label>Description</label>
        <textarea className="input" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
        <label>Assignees</label>
        <div className="chips">
          {users.map(u => (
            <button type="button" key={u.id}
              className={`chip ${assigneeIds.includes(u.id) ? 'active' : ''}`}
              onClick={() => toggle(u.id)}>{u.name}</button>
          ))}
        </div>
        <button className="btn btn-primary" style={{ marginTop: 10 }} onClick={save}>Save changes</button>

        <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
        <h3>Comments</h3>
        <div className="comments">
          {comments.length === 0 && <p className="muted small">No comments yet.</p>}
          {comments.map(c => (
            <div key={c.id} className="comment">
              <div className="row between">
                <strong>{c.user_name}</strong>
                <span className="muted small">{new Date(c.created_at).toLocaleString()}</span>
              </div>
              <div>{c.body}</div>
            </div>
          ))}
        </div>
        <form onSubmit={addComment} style={{ marginTop: 10 }}>
          <textarea className="input" rows={2} placeholder="Add a comment..." value={body} onChange={e => setBody(e.target.value)} />
          <button className="btn" style={{ marginTop: 8 }}>Post</button>
        </form>
      </div>
    </div>
  );
}
