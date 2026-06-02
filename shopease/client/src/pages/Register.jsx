import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setErr('');
    try { await register(name, email, password); nav('/'); }
    catch (e) { setErr(e.message); }
  }

  return (
    <div className="auth-card card pad">
      <h1>Create Account</h1>
      <form onSubmit={onSubmit}>
        <label>Name</label>
        <input className="input" required value={name} onChange={e => setName(e.target.value)} />
        <label>Email</label>
        <input className="input" type="email" required value={email} onChange={e => setEmail(e.target.value)} />
        <label>Password (min 6)</label>
        <input className="input" type="password" minLength={6} required value={password} onChange={e => setPassword(e.target.value)} />
        <button className="btn btn-primary" style={{ marginTop: 12 }}>Sign Up</button>
        {err && <div className="notice error">{err}</div>}
      </form>
      <p className="muted small">Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
