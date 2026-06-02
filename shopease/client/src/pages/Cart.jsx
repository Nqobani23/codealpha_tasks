import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  function load() { api('/cart', { auth: true }).then(setItems); }
  useEffect(() => { load(); }, []);

  async function updateQty(id, quantity) {
    if (quantity < 1) return;
    await api(`/cart/${id}`, { method: 'PUT', auth: true, body: { quantity } });
    load();
  }
  async function remove(id) {
    await api(`/cart/${id}`, { method: 'DELETE', auth: true });
    load();
  }
  async function checkout(e) {
    e.preventDefault();
    setMsg('');
    try {
      await api('/orders', { method: 'POST', auth: true, body: { shipping_address: address } });
      nav('/orders');
    } catch (err) { setMsg(err.message); }
  }

  const total = items.reduce((s, i) => s + Number(i.price) * i.quantity, 0);

  return (
    <>
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {items.map(i => (
              <div key={i.id} className="cart-row">
                <div className="cart-img" style={{ backgroundImage: `url(${i.image_url})` }} />
                <div className="cart-info">
                  <div className="product-name">{i.name}</div>
                  <div className="muted">${Number(i.price).toFixed(2)} each</div>
                </div>
                <div className="row">
                  <button className="btn" onClick={() => updateQty(i.id, i.quantity - 1)}>−</button>
                  <span>{i.quantity}</span>
                  <button className="btn" onClick={() => updateQty(i.id, i.quantity + 1)}>+</button>
                </div>
                <div className="product-price">${(Number(i.price) * i.quantity).toFixed(2)}</div>
                <button className="btn-link" onClick={() => remove(i.id)}>Remove</button>
              </div>
            ))}
          </div>
          <div className="cart-total">Total: <strong>${total.toFixed(2)}</strong></div>
          <form onSubmit={checkout} className="card pad">
            <h3>Shipping Address</h3>
            <textarea className="input" required value={address}
              onChange={e => setAddress(e.target.value)}
              placeholder="Street, City, Country" rows={3} />
            <button className="btn btn-primary" style={{ marginTop: 12 }}>Place Order</button>
            {msg && <div className="notice error">{msg}</div>}
          </form>
        </>
      )}
    </>
  );
}
