// import { useEffect, useMemo, useState } from 'react';
// import { api, assetUrl } from '../api/api.js';

// export default function Projects() {
//   const [projects, setProjects] = useState([]);
//   const [state, setState] = useState('loading');
//   const [query, setQuery] = useState('');
//   const [tech, setTech] = useState('All');

//   useEffect(() => {
//     api.getProjects()
//       .then((p) => { setProjects(p); setState('ready'); })
//       .catch(() => setState('error'));
//   }, []);

//   const techs = useMemo(
//     () => ['All', ...new Set(projects.flatMap((p) => p.tech))],
//     [projects]
//   );

//   const visible = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     return projects.filter((p) => {
//       const matchesTech = tech === 'All' || p.tech.includes(tech);
//       const matchesText =
//         !q ||
//         p.title.toLowerCase().includes(q) ||
//         p.description.toLowerCase().includes(q) ||
//         p.tech.some((t) => t.toLowerCase().includes(q));
//       return matchesTech && matchesText;
//     });
//   }, [projects, query, tech]);

//   return (
//     <section id="projects" className="section section--alt">
//       <div className="container">
//         <h2>Projects</h2>

//         {state === 'ready' && projects.length > 0 && (
//           <div className="filters">
//             <input
//               type="search"
//               className="filters__search"
//               placeholder="Search projects…"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               aria-label="Search projects"
//             />
//             <div className="filters__tags">
//               {techs.map((t) => (
//                 <button
//                   key={t}
//                   className={`tag ${tech === t ? 'tag--active' : ''}`}
//                   onClick={() => setTech(t)}
//                 >
//                   {t}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {state === 'loading' && <p className="muted">Loading projects…</p>}
//         {state === 'error' && <p className="muted">Couldn't load projects. Is the API running?</p>}
//         {state === 'ready' && projects.length === 0 && <p className="muted">No projects yet.</p>}
//         {state === 'ready' && projects.length > 0 && visible.length === 0 && (
//           <p className="muted">No projects match your search.</p>
//         )}

//         <div className="grid grid--3">
//           {visible.map((p) => (
//             <article key={p._id} className="card project">
//               {p.image && <img src={assetUrl(p.image)} alt={p.title} loading="lazy" />}
//               <h3>{p.title} {p.featured && <span className="badge">Featured</span>}</h3>
//               <p>{p.description}</p>
//               <ul className="chips">
//                 {p.tech.map((t) => <li key={t}>{t}</li>)}
//               </ul>
//               <div className="project__links">
//                 {p.liveUrl && p.liveUrl !== '#' && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live ↗</a>}
//                 {p.githubUrl && p.githubUrl !== '#' && <a href={p.githubUrl} target="_blank" rel="noreferrer">Code ↗</a>}
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from 'react';
import { api, assetUrl } from '../api/api.js';

// Shown when the server is off or has no projects.
// Put your real links in liveUrl and githubUrl.
const myProjects = [
  {
    _id: 'lms',
    title: 'Leave Management System',
    description:
      'A web platform that automates employee leave requests and approvals. Employees apply for leave, track their history and get real-time notifications, while administrators manage user activations and approvals. Built with MVC architecture and secure session-based authentication.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    featured: true,
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    _id: 'portfolio',
    title: 'MERN Portfolio Website',
    description:
      'My personal portfolio with a projects section, blog, contact form and admin panel.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [tech, setTech] = useState('All');

  useEffect(() => {
    api.getProjects()
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  const list = projects.length ? projects : myProjects;
  const techs = ['All', ...new Set(list.flatMap((p) => p.tech || []))];
  const q = query.trim().toLowerCase();
  const visible = list.filter(
    (p) =>
      (tech === 'All' || (p.tech || []).includes(tech)) &&
      [p.title, p.description, ...(p.tech || [])].join(' ').toLowerCase().includes(q)
  );

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <h2>Projects</h2>

        {loading ? (
          <p className="muted">Loading projects…</p>
        ) : (
          <>
            <div className="filters">
              <input
                type="search"
                className="filters__search"
                placeholder="Search projects…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search projects"
              />
              <div className="filters__tags">
                {techs.map((t) => (
                  <button
                    key={t}
                    className={`tag ${tech === t ? 'tag--active' : ''}`}
                    onClick={() => setTech(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {visible.length === 0 && <p className="muted">No projects match your search.</p>}

            <div className="grid grid--3">
              {visible.map((p) => (
                <article key={p._id} className="card project">
                  {p.image && <img src={assetUrl(p.image)} alt={p.title} loading="lazy" />}
                  <h3>{p.title} {p.featured && <span className="badge">Featured</span>}</h3>
                  <p>{p.description}</p>
                  <ul className="chips">
                    {(p.tech || []).map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <div className="project__links">
                    {p.liveUrl && p.liveUrl !== '#' && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live ↗</a>}
                    {p.githubUrl && p.githubUrl !== '#' && <a href={p.githubUrl} target="_blank" rel="noreferrer">Code ↗</a>}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}