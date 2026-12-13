import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { formatDate } from '../components/PostCard.jsx';
import { api, assetUrl } from '../api/api.js';

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [state, setState] = useState('loading');

  useEffect(() => {
    setState('loading');
    api.getPost(slug)
      .then((p) => { setPost(p); setState('ready'); document.title = p.title; })
      .catch(() => setState('missing'));
  }, [slug]);

  // content is rendered as plain text paragraphs (blank line = new paragraph), never as raw HTML
  const paragraphs = post ? post.content.split(/\n{2,}/).filter(Boolean) : [];

  return (
    <>
      <Navbar />
      <main className="page">
        <article className="container post">
          <Link to="/blog" className="link-arrow">← All posts</Link>
          {state === 'loading' && <p className="muted">Loading…</p>}
          {state === 'missing' && <p className="muted">This post doesn't exist.</p>}
          {state === 'ready' && (
            <>
              <h1 className="page__title">{post.title}</h1>
              <p className="muted">{formatDate(post.createdAt)}</p>
              {post.tags?.length > 0 && (
                <ul className="chips post__tags">
                  {post.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
              {post.cover && <img className="post__cover" src={assetUrl(post.cover)} alt="" />}
              <div className="post__body">
                {paragraphs.map((para, i) => <p key={i}>{para}</p>)}
              </div>
            </>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
