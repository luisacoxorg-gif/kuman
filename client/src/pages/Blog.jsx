import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import PostCard from '../components/PostCard.jsx';
import samplePosts from '../config/samplePosts.js';
import { api } from '../api/api.js';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');

  useEffect(() => {
    document.title = 'Blog';
    api.getPosts()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const isSample = posts.length === 0;
  const list = isSample ? samplePosts : posts;
  const tags = ['All', ...new Set(list.flatMap((p) => p.tags || []))];
  const q = query.trim().toLowerCase();
  const visible = list.filter(
    (p) =>
      (tag === 'All' || (p.tags || []).includes(tag)) &&
      (p.title.toLowerCase().includes(q) || (p.excerpt || '').toLowerCase().includes(q))
  );

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="container">
          <h1 className="page__title">Blog</h1>

          {loading ? (
            <p className="muted">Loading posts…</p>
          ) : (
            <>
              <div className="filters">
                <input
                  type="search"
                  className="filters__search"
                  placeholder="Search posts…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search posts"
                />
                <div className="filters__tags">
                  {tags.map((t) => (
                    <button key={t} className={`tag ${tag === t ? 'tag--active' : ''}`} onClick={() => setTag(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {visible.length === 0 && <p className="muted">No posts match your search.</p>}

              <div className="grid grid--3">
                {visible.map((p) =>
                  isSample ? (
                    <article key={p._id} className="card post-card">
                      <h3>{p.title}</h3>
                      <p className="post-card__excerpt">{p.excerpt}</p>
                    </article>
                  ) : (
                    <PostCard key={p._id} post={p} />
                  )
                )}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}