import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState('');
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    api(`/products/${id}`).then(setProduct).catch(() => setProduct(null));
  }, [id]);

  async function addToCart() {
    if (!user) { nav('/login'); return; }
    try {
      await api('/cart', { method: 'POST', auth: true, body: { product_id: product.id, quantity: qty } });
      setMsg('Added to cart!');
      setTimeout(() => setMsg(''), 2000);
    } catch (e) {
      setMsg(e.message);
    }
  }

  if (!product) return <p className="muted">Loading...</p>;

  return (
    <div className="detail">
      <div className="detail-img" style={{ backgroundImage: `url(${product.image_url})` }} />
      <div className="detail-body">
        <div className="muted small">{product.category}</div>
        <h1>{product.name}</h1>
        <div className="product-price big">${Number(product.price).toFixed(2)}</div>
        <p>{product.description}</p>
        <div className="muted small">{product.stock} in stock</div>
        <div className="row" style={{ marginTop: 16 }}>
          <input type="number" min="1" max={product.stock} value={qty}
            onChange={e => setQty(Number(e.target.value))}
            className="input" style={{ width: 80 }} />
          <button className="btn btn-primary" onClick={addToCart}>Add to Cart</button>
        </div>
        {msg && <div className="notice">{msg}</div>}
      </div>
    </div>
  );
}
