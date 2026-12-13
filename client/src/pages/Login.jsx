import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../api/api.js';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api.login(form);
      localStorage.setItem('token', token);
      nav('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth">
      <form onSubmit={onSubmit} className="form card">
        <h2>Admin login</h2>
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="btn btn--primary">Sign in</button>
        {error && <p className="status status--err">{error}</p>}
        <Link to="/" className="muted">← Back to site</Link>
      </form>
    </div>
  );
}
