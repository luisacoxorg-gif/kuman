import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/api.js';
import { formatMonth } from '../components/Timeline.jsx';

const empty = {
  type: 'experience',
  title: '',
  organization: '',
  location: '',
  startDate: '',
  endDate: '',
  description: '',
};

export default function TimelineAdmin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setItems(await api.getTimeline());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const reset = () => { setForm(empty); setEditingId(null); };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) await api.updateTimeline(editingId, form);
      else await api.createTimeline(form);
      reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (it) => {
    setEditingId(it._id);
    setForm({ ...empty, ...it });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!confirm('Delete this entry?')) return;
    try {
      await api.deleteTimeline(id);
      if (editingId === id) reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="form card">
        <h3>{editingId ? 'Edit entry' : 'Add experience or education'}</h3>
        <select value={form.type} onChange={set('type')}>
          <option value="experience">Experience</option>
          <option value="education">Education</option>
        </select>
        <input
          placeholder={form.type === 'experience' ? 'Job title (e.g. MERN Developer Intern)' : 'Degree (e.g. B.Tech Computer Science)'}
          value={form.title}
          onChange={set('title')}
          required
        />
        <input
          placeholder={form.type === 'experience' ? 'Company' : 'College / University'}
          value={form.organization}
          onChange={set('organization')}
          required
        />
        <input placeholder="Location (optional)" value={form.location} onChange={set('location')} />
        <div className="form__2col">
          <label className="field">
            <span className="muted">Start</span>
            <input type="month" value={form.startDate} onChange={set('startDate')} />
          </label>
          <label className="field">
            <span className="muted">End (leave empty = Present)</span>
            <input type="month" value={form.endDate} onChange={set('endDate')} />
          </label>
        </div>
        <textarea placeholder="Description (optional)" rows="3" value={form.description} onChange={set('description')} />
        <div>
          <button className="btn btn--primary">{editingId ? 'Update' : 'Add'}</button>{' '}
          {editingId && <button type="button" className="btn btn--ghost" onClick={reset}>Cancel</button>}
        </div>
        {error && <p className="status status--err">{error}</p>}
      </form>

      <h3>Entries ({items.length})</h3>
      <div className="list">
        {items.length === 0 && <p className="muted">Nothing added yet. The section stays hidden on your site until you add one.</p>}
        {items.map((it) => (
          <div key={it._id} className="card row">
            <div>
              <strong>{it.title}</strong> <span className="badge badge--soft">{it.type}</span>
              <p className="muted">{it.organization} · {formatMonth(it.startDate)} – {formatMonth(it.endDate)}</p>
            </div>
            <div>
              <button className="btn btn--ghost" onClick={() => startEdit(it)}>Edit</button>{' '}
              <button className="btn btn--danger" onClick={() => remove(it._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
