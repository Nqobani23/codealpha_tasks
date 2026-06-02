import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);

  function load() { api('/projects').then(setProjects); }
  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    await api('/projects', { method: 'POST', body: { name, description } });
    setName(''); setDescription(''); setShowForm(false); load();
  }
  async function remove(id) {
    if (!confirm('Delete this project?')) return;
    await api(`/projects/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <>
      <div className="row between" style={{ marginBottom: 18 }}>
        <h1>Your Projects</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(v => !v)}>
          {showForm ? 'Cancel' : '+ New Project'}
        </button>
      </div>

      {showForm && (
        <form className="card pad" onSubmit={create} style={{ marginBottom: 20 }}>
          <label>Project name</label>
          <input className="input" required value={name} onChange={e => setName(e.target.value)} />
          <label>Description</label>
          <textarea className="input" rows={2} value={description} onChange={e => setDescription(e.target.value)} />
          <button className="btn btn-primary" style={{ marginTop: 10 }}>Create</button>
        </form>
      )}

      {projects.length === 0 ? (
        <p className="muted">No projects yet. Create your first project above.</p>
      ) : (
        <div className="grid">
          {projects.map(p => (
            <div key={p.id} className="card pad project-card">
              <Link to={`/project/${p.id}`}><h3>{p.name}</h3></Link>
              <p className="muted small">{p.description || 'No description'}</p>
              <div className="row between">
                <span className="muted small">{new Date(p.created_at).toLocaleDateString()}</span>
                <button className="btn-link error" onClick={() => remove(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
