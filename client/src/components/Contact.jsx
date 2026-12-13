// // import { useState } from 'react';
// // import { api } from '../api/api.js';
// // import profile from '../config/profile.js';
// // import Socials from './Socials.jsx';

// // export default function Contact() {
// //   const [form, setForm] = useState({ name: '', email: '', message: '' });
// //   const [status, setStatus] = useState({ type: '', text: '' });
// //   const [sending, setSending] = useState(false);

// //   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

// //   const onSubmit = async (e) => {
// //     e.preventDefault();
// //     setSending(true);
// //     setStatus({ type: '', text: '' });
// //     try {
// //       const res = await api.sendMessage(form);
// //       setStatus({ type: 'ok', text: res.message });
// //       setForm({ name: '', email: '', message: '' });
// //     } catch (err) {
// //       setStatus({ type: 'err', text: err.message });
// //     } finally {
// //       setSending(false);
// //     }
// //   };

// //   return (
// //     <section id="contact" className="section section--alt">
// //       <div className="container contact">
// //         <div>
// //           <h2>Let's work together</h2>
// //           <p>Have a project in mind or just want to say hi? Send a message and I'll get back to you.</p>
// //           <p>
// //             <a href={`mailto:${profile.email}`} className="link-arrow">{profile.email}</a>
// //           </p>
// //           <Socials />
// //         </div>
// //         <form onSubmit={onSubmit} className="form">
// //           <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
// //           <input name="email" type="email" placeholder="Your email" value={form.email} onChange={onChange} required />
// //           <textarea name="message" rows="5" placeholder="Your message" value={form.message} onChange={onChange} required maxLength={2000} />
// //           <button className="btn btn--primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
// //           {status.text && <p className={`status status--${status.type}`}>{status.text}</p>}
// //         </form>
// //       </div>
// //     </section>
// //   );
// // }
// import { useState } from 'react';
// import profile from '../config/profile.js';
// import Socials from './Socials.jsx';

// const FORM_URL = 'https://formsubmit.co/ajax/960af9bf741426224132312c23e6cd13';

// export default function Contact() {
//   const [form, setForm] = useState({ name: '', email: '', message: '' });
//   const [status, setStatus] = useState({ type: '', text: '' });
//   const [sending, setSending] = useState(false);

//   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     setSending(true);
//     setStatus({ type: '', text: '' });
//     try {
//       const res = await fetch(FORM_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//         body: JSON.stringify({
//           ...form,
//           _subject: `Portfolio message from ${form.name}`,
//           _template: 'table',
//         }),
//       });
//       const data = await res.json();
//       if (!res.ok || String(data.success) !== 'true') {
//         throw new Error(data.message || 'Message not sent');
//       }
//       setStatus({ type: 'ok', text: 'Thank you! Your message has been sent.' });
//       setForm({ name: '', email: '', message: '' });
//     } catch (err) {
//       setStatus({ type: 'err', text: err.message });
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <section id="contact" className="section section--alt">
//       <div className="container contact">
//         <div>
//           <h2>Let's work together</h2>
//           <p>Have a project in mind or just want to say hi? Send a message and I'll get back to you.</p>
//           <p>
//             <a href={`mailto:${profile.email}`} className="link-arrow">{profile.email}</a>
//           </p>
//           <Socials />
//         </div>
//         <form onSubmit={onSubmit} className="form">
//           <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
//           <input name="email" type="email" placeholder="Your email" value={form.email} onChange={onChange} required />
//           <textarea name="message" rows="5" placeholder="Your message" value={form.message} onChange={onChange} required maxLength={2000} />
//           <button className="btn btn--primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
//           {status.text && <p className={`status status--${status.type}`}>{status.text}</p>}
//         </form>
//       </div>
//     </section>
//   );
// }

import { useState } from 'react';
import profile from '../config/profile.js';
import Socials from './Socials.jsx';
import LocationMap from './LocationMap.jsx';

const FORM_URL = 'https://formsubmit.co/ajax/960af9bf741426224132312c23e6cd13';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...form,
          _subject: `Portfolio message from ${form.name}`,
          _template: 'table',
        }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== 'true') {
        throw new Error(data.message || 'Message not sent.');
      }
      setStatus({ type: 'ok', text: 'Thank you! Your message has been sent.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact">
        <div>
          <h2>Let's work together</h2>
          <p>Have a project in mind or just want to say hi? Send a message and I'll get back to you.</p>
          <p>
            <a href={`mailto:${profile.email}`} className="link-arrow">{profile.email}</a>
          </p>
          <Socials />
          <LocationMap />
        </div>
        <form onSubmit={onSubmit} className="form">
          <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
          <input name="email" type="email" placeholder="Your email" value={form.email} onChange={onChange} required />
          <textarea name="message" rows="5" placeholder="Your message" value={form.message} onChange={onChange} required maxLength={2000} />
          <button className="btn btn--primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
          {status.text && <p className={`status status--${status.type}`}>{status.text}</p>}
        </form>
      </div>
    </section>
  );
}