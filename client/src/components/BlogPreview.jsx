import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api.js';
import samplePosts from '../config/samplePosts.js';
import PostCard from './PostCard.jsx';

export default function BlogPreview() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.getPosts('?limit=3').then(setPosts).catch(() => setPosts([]));
  }, []);

  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section__head">
          <h2>Latest from the blog</h2>
          <Link to="/blog" className="link-arrow">All posts →</Link>
        </div>
        <div className="grid grid--3">
          {posts.length
            ? posts.map((p) => <PostCard key={p._id} post={p} />)
            : samplePosts.map((p) => (
                <article key={p._id} className="card post-card">
                  <h3>{p.title}</h3>
                  <p className="post-card__excerpt">{p.excerpt}</p>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}