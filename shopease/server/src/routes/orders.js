const express = require('express');
const pool = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  const { rows: orders } = await pool.query(
    'SELECT * FROM orders WHERE user_id=$1 ORDER BY created_at DESC',
    [req.user.id]
  );
  const ids = orders.map(o => o.id);
  let items = [];
  if (ids.length) {
    const { rows } = await pool.query(
      `SELECT oi.*, p.name, p.image_url FROM order_items oi
       JOIN products p ON p.id=oi.product_id
       WHERE oi.order_id = ANY($1::int[])`,
      [ids]
    );
    items = rows;
  }
  const grouped = orders.map(o => ({ ...o, items: items.filter(i => i.order_id === o.id) }));
  res.json(grouped);
});

router.post('/', async (req, res) => {
  const { shipping_address } = req.body;
  if (!shipping_address) return res.status(400).json({ error: 'shipping_address required' });
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows: cart } = await client.query(
      `SELECT ci.product_id, ci.quantity, p.price, p.stock
       FROM cart_items ci JOIN products p ON p.id=ci.product_id
       WHERE ci.user_id=$1`,
      [req.user.id]
    );
    if (!cart.length) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Cart is empty' });
    }
    const total = cart.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
    const { rows: orderRows } = await client.query(
      'INSERT INTO orders (user_id, total, shipping_address) VALUES ($1,$2,$3) RETURNING *',
      [req.user.id, total.toFixed(2), shipping_address]
    );
    const order = orderRows[0];
    for (const item of cart) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1,$2,$3,$4)',
        [order.id, item.product_id, item.quantity, item.price]
      );
    }
    await client.query('DELETE FROM cart_items WHERE user_id=$1', [req.user.id]);
    await client.query('COMMIT');
    res.json(order);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
});

module.exports = router;
