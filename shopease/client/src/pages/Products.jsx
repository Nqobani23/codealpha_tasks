import { useEffect, useState } from 'react';
import { api } from '../api';
import ProductCard from '../components/ProductCard.jsx';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    api(`/products?${params.toString()}`).then(setProducts).finally(() => setLoading(false));
  }, [q, category]);

  const categories = ['', 'Electronics', 'Accessories', 'Lifestyle', 'Home', 'Clothing'];

  return (
    <>
      <header className="hero">
        <h1>Find what you love</h1>
        <p>Curated products, fast delivery, easy returns.</p>
      </header>

      <div className="toolbar">
        <input className="input" placeholder="Search products..." value={q} onChange={e => setQ(e.target.value)} />
        <select className="input" value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c || 'All categories'}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="muted">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="grid">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </>
  );
}
