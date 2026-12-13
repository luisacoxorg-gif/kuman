import { Link } from 'react-router-dom';
import { assetUrl } from '../api/api.js';

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' });

export default function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="card post-card">
      {post.cover && <img src={assetUrl(post.cover)} alt="" loading="lazy" />}
      <p className="muted post-card__date">{formatDate(post.createdAt)}</p>
      <h3>{post.title}</h3>
      {post.excerpt && <p className="post-card__excerpt">{post.excerpt}</p>}
      {post.tags?.length > 0 && (
        <ul className="chips">
          {post.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
    </Link>
  );
}
