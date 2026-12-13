// import { useEffect, useState } from 'react';
// import { api } from '../api/api.js';

// export const formatMonth = (v) => {
//   if (!v) return 'Present';
//   const [y, m] = v.split('-');
//   const d = new Date(Number(y), (Number(m) || 1) - 1);
//   return Number.isNaN(d.getTime()) ? v : d.toLocaleDateString('en', { month: 'short', year: 'numeric' });
// };

// function Column({ title, items }) {
//   if (!items.length) return null;
//   return (
//     <div className="timeline">
//       <h3>{title}</h3>
//       <ol>
//         {items.map((it) => (
//           <li key={it._id} className="timeline__item">
//             <span className="timeline__dot" aria-hidden="true" />
//             <p className="timeline__date">{formatMonth(it.startDate)} – {formatMonth(it.endDate)}</p>
//             <h4>{it.title}</h4>
//             <p className="timeline__org">
//               {it.organization}{it.location ? ` · ${it.location}` : ''}
//             </p>
//             {it.description && <p className="timeline__desc">{it.description}</p>}
//           </li>
//         ))}
//       </ol>
//     </div>
//   );
// }

// export default function Timeline() {
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     api.getTimeline().then(setItems).catch(() => setItems([]));
//   }, []);

//   if (!items.length) return null; // hidden until you add entries from the admin page

//   return (
//     <section id="experience" className="section">
//       <div className="container">
//         <h2>Experience &amp; Education</h2>
//         <div className="timeline-grid">
//           <Column title="Experience" items={items.filter((i) => i.type === 'experience')} />
//           <Column title="Education" items={items.filter((i) => i.type === 'education')} />
//         </div>
//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from 'react';
import { api } from '../api/api.js';

export const formatMonth = (v) => {
  if (!v) return 'Present';
  const [y, m] = v.split('-');
  const d = new Date(Number(y), (Number(m) || 1) - 1);
  return Number.isNaN(d.getTime()) ? v : d.toLocaleDateString('en', { month: 'short', year: 'numeric' });
};

// Shown when the server is off or has no entries
const myItems = [
  {
    _id: 'exp1',
    type: 'experience',
    period: '1.5 year',
    title: 'PCF Executive',
    organization: 'SAIntellect Solution',
    description: 'Handled client email communication and discussions to support smooth project operations and coordination.',
  },
  {
    _id: 'edu1',
    type: 'education',
    period: '2025',
    title: 'Master of Computer Application',
    organization: 'Trident Academy of Creative Technology',
    location: 'Bhubaneswar',
    description: 'CGPA: 7.5',
  },
  {
    _id: 'edu2',
    type: 'education',
    period: '2022',
    title: 'Bachelor of Science (Physics)',
    organization: 'Utkal University',
  },
  {
    _id: 'edu3',
    type: 'education',
    period: '2019',
    title: 'Higher Secondary (Science)',
    organization: 'CHSE, Odisha',
  },
];

function Column({ title, items }) {
  if (!items.length) return null;
  return (
    <div className="timeline">
      <h3>{title}</h3>
      <ol>
        {items.map((it) => (
          <li key={it._id} className="timeline__item">
            <span className="timeline__dot" aria-hidden="true" />
            <p className="timeline__date">
              {it.period || `${formatMonth(it.startDate)} – ${formatMonth(it.endDate)}`}
            </p>
            <h4>{it.title}</h4>
            <p className="timeline__org">
              {it.organization}{it.location ? ` · ${it.location}` : ''}
            </p>
            {it.description && <p className="timeline__desc">{it.description}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Timeline() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.getTimeline().then(setItems).catch(() => setItems([]));
  }, []);

  const list = items.length ? items : myItems;

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2>Experience &amp; Education</h2>
        <div className="timeline-grid">
          <Column title="Experience" items={list.filter((i) => i.type === 'experience')} />
          <Column title="Education" items={list.filter((i) => i.type === 'education')} />
        </div>
      </div>
    </section>
  );
}