import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api';
import TaskCard from '../components/TaskCard.jsx';
import NewTaskForm from '../components/NewTaskForm.jsx';
import TaskModal from '../components/TaskModal.jsx';

const COLUMNS = [
  { key: 'todo', label: 'To Do' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
];

export default function ProjectBoard() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [users, setUsers] = useState([]);
  const [openTaskId, setOpenTaskId] = useState(null);
  const [showNew, setShowNew] = useState(false);

  function load() { api(`/projects/${id}`).then(setProject); }
  useEffect(() => { load(); api('/users').then(setUsers); }, [id]);

  async function moveTask(taskId, status) {
    await api(`/tasks/${taskId}`, { method: 'PUT', body: { status } });
    load();
  }
  async function deleteTask(taskId) {
    await api(`/tasks/${taskId}`, { method: 'DELETE' });
    load();
  }

  if (!project) return <p className="muted">Loading...</p>;

  const openTask = project.tasks.find(t => t.id === openTaskId);

  return (
    <>
      <Link to="/" className="muted small">← Back to projects</Link>
      <div className="row between" style={{ marginTop: 6 }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>{project.name}</h1>
          <p className="muted">{project.description}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(v => !v)}>
          {showNew ? 'Cancel' : '+ Add Task'}
        </button>
      </div>

      {showNew && (
        <NewTaskForm
          users={users}
          onCreate={async (data) => {
            await api(`/projects/${id}/tasks`, { method: 'POST', body: data });
            setShowNew(false);
            load();
          }}
        />
      )}

      <div className="board">
        {COLUMNS.map(col => (
          <div key={col.key} className="board-col">
            <div className="board-col-header">{col.label} ({project.tasks.filter(t => t.status === col.key).length})</div>
            <div className="board-col-body">
              {project.tasks.filter(t => t.status === col.key).map(t => (
                <TaskCard
                  key={t.id}
                  task={t}
                  onOpen={() => setOpenTaskId(t.id)}
                  onMove={(s) => moveTask(t.id, s)}
                  onDelete={() => deleteTask(t.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {openTask && (
        <TaskModal
          task={openTask}
          users={users}
          onClose={() => setOpenTaskId(null)}
          onChanged={load}
        />
      )}
    </>
  );
}
