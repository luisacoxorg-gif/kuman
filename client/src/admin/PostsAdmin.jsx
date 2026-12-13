import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/api.js';
import ImageUpload from '../components/ImageUpload.jsx';
import { formatDate } from '../components/PostCard.jsx';

const empty = { title: '', excerpt: '', content: '', cover: '', tags: '', published: true };

export default function PostsAdmin() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setPosts(await api.getAllPostsAdmin());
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
    const payload = { ...form, tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean) };
    try {
      if (editingId) await api.updatePost(editingId, payload);
      else await api.createPost(payload);
      reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = async (p) => {
    try {
      const full = await api.getPostAdmin(p._id); // list view has no content body
      setEditingId(full._id);
      setForm({ ...empty, ...full, tags: (full.tags || []).join(', ') });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this post?')) return;
    try {
      await api.deletePost(id);
      if (editingId === id) reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="form card">
        <h3>{editingId ? 'Edit post' : 'Write a post'}</h3>
        <input placeholder="Title" value={form.title} onChange={set('title')} required />
        <input placeholder="Short summary (shown on the card, max 300 characters)" maxLength={300} value={form.excerpt} onChange={set('excerpt')} />
        <ImageUpload value={form.cover} onChange={(cover) => setForm((f) => ({ ...f, cover }))} />
        <input placeholder="Tags (comma separated, e.g. react, node)" value={form.tags} onChange={set('tags')} />
        <textarea
          placeholder="Write your post here. Leave a blank line between paragraphs."
          rows="10"
          value={form.content}
          onChange={set('content')}
          required
        />
        <label className="check">
          <input type="checkbox" checked={form.published} onChange={set('published')} /> Published (untick to save as draft)
        </label>
        <div>
          <button className="btn btn--primary">{editingId ? 'Update' : 'Publish'}</button>{' '}
          {editingId && <button type="button" className="btn btn--ghost" onClick={reset}>Cancel</button>}
        </div>
        {error && <p className="status status--err">{error}</p>}
      </form>

      <h3>Posts ({posts.length})</h3>
      <div className="list">
        {posts.length === 0 && <p className="muted">No posts yet.</p>}
        {posts.map((p) => (
          <div key={p._id} className="card row">
            <div>
              <strong>{p.title}</strong>{' '}
              {!p.published && <span className="badge badge--soft">Draft</span>}
              <p className="muted">{formatDate(p.createdAt)}{p.tags?.length ? ` · ${p.tags.join(', ')}` : ''}</p>
            </div>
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
