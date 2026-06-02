const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

router.put('/:id', async (req, res) => {
  const { title, description, status, assignee_ids } = req.body;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const fields = [];
    const params = [];
    if (title !== undefined) { params.push(title); fields.push(`title=$${params.length}`); }
    if (description !== undefined) { params.push(description); fields.push(`description=$${params.length}`); }
    if (status !== undefined) { params.push(status); fields.push(`status=$${params.length}`); }
    if (fields.length) {
      params.push(req.params.id);
      await client.query(`UPDATE tasks SET ${fields.join(', ')} WHERE id=$${params.length}`, params);
    }
    if (Array.isArray(assignee_ids)) {
      await client.query('DELETE FROM task_assignments WHERE task_id=$1', [req.params.id]);
      for (const uid of assignee_ids) {
        await client.query(
          'INSERT INTO task_assignments (task_id, user_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
          [req.params.id, uid]
        );
      }
    }
    await client.query('COMMIT');
    const { rows } = await pool.query('SELECT * FROM tasks WHERE id=$1', [req.params.id]);
    res.json(rows[0]);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  } finally { client.release(); }
});

router.delete('/:id', async (req, res) => {
  await pool.query('DELETE FROM tasks WHERE id=$1', [req.params.id]);
  res.json({ ok: true });
});

router.get('/:id/comments', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT c.*, u.name AS user_name FROM comments c
     JOIN users u ON u.id=c.user_id
     WHERE c.task_id=$1 ORDER BY c.created_at`,
    [req.params.id]
  );
  res.json(rows);
});

router.post('/:id/comments', async (req, res) => {
  const { body } = req.body;
  if (!body) return res.status(400).json({ error: 'Body required' });
  const { rows } = await pool.query(
    'INSERT INTO comments (task_id, user_id, body) VALUES ($1,$2,$3) RETURNING *',
    [req.params.id, req.user.id, body]
  );
  res.json(rows[0]);
});

module.exports = router;
