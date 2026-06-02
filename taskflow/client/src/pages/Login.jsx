import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  async function onSubmit(e) {
    e.preventDefault();
    setErr('');
    try { await login(email, password); nav('/'); } catch (e) { setErr(e.message); }
  }
  return (
    <div className="auth-card card pad">
      <h1>Welcome back</h1>
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input className="input" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
        <label>Password</label>
        <input className="input" type="password" required value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn btn-primary" style={{ marginTop: 12 }}>Login</button>
        {err && <div className="notice error">{err}</div>}
      </form>
      <p className="muted small">No account? <Link to="/register">Sign up</Link></p>
    </div>
  );
}
