import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api('/orders', { auth: true }).then(setOrders); }, []);
  if (!orders.length) return <><h1>Your Orders</h1><p className="muted">No orders yet.</p></>;
  return (
    <>
      <h1>Your Orders</h1>
      <div className="orders">
        {orders.map(o => (
          <div key={o.id} className="card pad">
            <div className="row between">
              <strong>Order #{o.id}</strong>
              <span className="badge">{o.status}</span>
            </div>
            <div className="muted small">{new Date(o.created_at).toLocaleString()}</div>
            <div className="order-items">
              {o.items.map(it => (
                <div key={it.id} className="order-item">
                  <div className="cart-img small" style={{ backgroundImage: `url(${it.image_url})` }} />
                  <div>{it.name}</div>
                  <div className="muted">×{it.quantity}</div>
                  <div>${(Number(it.price) * it.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="cart-total small">Total: ${Number(o.total).toFixed(2)}</div>
            <div className="muted small">Ship to: {o.shipping_address}</div>
          </div>
        ))}
      </div>
    </>
  );
}
