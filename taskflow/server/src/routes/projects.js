const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT DISTINCT p.* FROM projects p
     LEFT JOIN project_members pm ON pm.project_id=p.id
     WHERE p.owner_id=$1 OR pm.user_id=$1
     ORDER BY p.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'INSERT INTO projects (name, description, owner_id) VALUES ($1,$2,$3) RETURNING *',
      [name, description || '', req.user.id]
    );
    await client.query(
      'INSERT INTO project_members (project_id, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
      [rows[0].id, req.user.id]
    );
    await client.query('COMMIT');
    res.json(rows[0]);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  } finally { client.release(); }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const { rows: prows } = await pool.query('SELECT * FROM projects WHERE id=$1', [id]);
  const project = prows[0];
  if (!project) return res.status(404).json({ error: 'Not found' });

  const { rows: tasks } = await pool.query(
    `SELECT t.*, COALESCE(
       (SELECT json_agg(json_build_object('id', u.id, 'name', u.name))
        FROM task_assignments ta JOIN users u ON u.id=ta.user_id
        WHERE ta.task_id=t.id), '[]'::json) AS assignees
     FROM tasks t WHERE t.project_id=$1 ORDER BY t.created_at`,
    [id]
  );
  const { rows: members } = await pool.query(
    `SELECT u.id, u.name, u.email FROM project_members pm
     JOIN users u ON u.id=pm.user_id WHERE pm.project_id=$1`,
    [id]
  );
  res.json({ ...project, tasks, members });
});

router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM projects WHERE id=$1 AND owner_id=$2', [req.params.id, req.user.id]);
  res.json({ ok: true });
});

router.post('/:id/members', async (req, res) => {
  const { user_id } = req.body;
  await pool.query(
    'INSERT INTO project_members (project_id, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
    [req.params.id, user_id]
  );
  res.json({ ok: true });
});

router.post('/:id/tasks', async (req, res) => {
  const { title, description, status = 'todo', assignee_ids = [] } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'INSERT INTO tasks (project_id, title, description, status, created_by) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [req.params.id, title, description || '', status, req.user.id]
    );
    const task = rows[0];
    for (const uid of assignee_ids) {
      await client.query(
        'INSERT INTO task_assignments (task_id, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
        [task.id, uid]
      );
    }
    await client.query('COMMIT');
    res.json(task);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  } finally { client.release(); }
});

module.exports = router;
