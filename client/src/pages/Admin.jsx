import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ProjectsAdmin from '../admin/ProjectsAdmin.jsx';
import TimelineAdmin from '../admin/TimelineAdmin.jsx';
import PostsAdmin from '../admin/PostsAdmin.jsx';
import MessagesAdmin from '../admin/MessagesAdmin.jsx';

const TABS = [
  ['projects', 'Projects', ProjectsAdmin],
  ['timeline', 'Experience & Education', TimelineAdmin],
  ['blog', 'Blog', PostsAdmin],
  ['messages', 'Messages', MessagesAdmin],
];

export default function Admin() {
  const nav = useNavigate();
  const [tab, setTab] = useState(() => localStorage.getItem('adminTab') || 'projects');

  const logout = () => {
    localStorage.removeItem('token');
    nav('/login');
  };

  const choose = (id) => {
    setTab(id);
    localStorage.setItem('adminTab', id);
  };

  const Active = (TABS.find(([id]) => id === tab) || TABS[0])[2];

  return (
    <div className="container admin">
      <div className="admin__bar">
        <h2>Dashboard</h2>
        <span>
          <Link to="/" className="btn btn--ghost">View site</Link>{' '}
          <button className="btn btn--ghost" onClick={logout}>Log out</button>
        </span>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={`tab ${tab === id ? 'tab--active' : ''}`}
            onClick={() => choose(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <Active />
    </div>
  );
}
