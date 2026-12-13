import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/api.js';
import ImageUpload from '../components/ImageUpload.jsx';

const empty = { title: '', description: '', image: '', tech: '', liveUrl: '', githubUrl: '', featured: false };

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setProjects(await api.getProjects());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const reset = () => { setForm(empty); setEditingId(null); };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = { ...form, tech: form.tech.split(',').map((t) => t.trim()).filter(Boolean) };
    try {
      if (editingId) await api.updateProject(editingId, payload);
      else await api.createProject(payload);
      reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setForm({ ...empty, ...p, tech: p.tech.join(', ') });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await api.deleteProject(id);
      if (editingId === id) reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="form card">
        <h3>{editingId ? 'Edit project' : 'Add project'}</h3>
        <input placeholder="Title" value={form.title} onChange={set('title')} required />
        <textarea placeholder="Description" rows="3" value={form.description} onChange={set('description')} required />
        <ImageUpload value={form.image} onChange={(image) => setForm((f) => ({ ...f, image }))} />
        <input placeholder="Tech (comma separated)" value={form.tech} onChange={set('tech')} />
        <input placeholder="Live URL" value={form.liveUrl} onChange={set('liveUrl')} />
        <input placeholder="GitHub URL" value={form.githubUrl} onChange={set('githubUrl')} />
        <label className="check"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Featured</label>
        <div>
          <button className="btn btn--primary">{editingId ? 'Update' : 'Add'}</button>{' '}
          {editingId && <button type="button" className="btn btn--ghost" onClick={reset}>Cancel</button>}
        </div>
        {error && <p className="status status--err">{error}</p>}
      </form>

      <h3>Projects ({projects.length})</h3>
      <div className="list">
        {projects.map((p) => (
          <div key={p._id} className="card row">
            <div><strong>{p.title}</strong><p className="muted">{p.tech.join(' · ')}</p></div>
            <div>
              <button className="btn btn--ghost" onClick={() => startEdit(p)}>Edit</button>{' '}
              <button className="btn btn--danger" onClick={() => remove(p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
