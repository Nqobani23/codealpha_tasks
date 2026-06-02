import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">📋 TaskFlow</Link>
        <div className="nav-links">
          {user ? (
            <>
              <span className="muted">{user.name}</span>
              <button className="btn-link" onClick={() => { logout(); nav('/login'); }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
