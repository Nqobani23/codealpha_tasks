import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="card product-card">
      <div className="product-img" style={{ backgroundImage: `url(${product.image_url})` }} />
      <div className="product-body">
        <div className="muted small">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price">${Number(product.price).toFixed(2)}</div>
      </div>
    </Link>
  );
}
