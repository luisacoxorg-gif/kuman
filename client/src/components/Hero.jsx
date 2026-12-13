// // // import profile from '../config/profile.js';
// // // import Typing from './Typing.jsx';
// // // import Socials from './Socials.jsx';

// // // export default function Hero() {
// // //   return (
// // //     <section id="top" className="hero">
// // //       <div className="container hero__inner">
// // //         <div className="hero__text">
// // //           <p className="eyebrow">Hello, I'm</p>
// // //           <h1>
// // //             {profile.name}
// // //             <br />
// // //             <span className="gradient">{profile.title}</span>
// // //           </h1>
// // //           <p className="hero__roles">
// // //             I am a <Typing words={profile.roles} />
// // //           </p>
// // //           <p className="hero__sub">{profile.tagline}</p>
// // //           <div className="hero__cta">
// // //             <a href="#projects" className="btn btn--primary">View my work</a>
// // //             <a href="#contact" className="btn btn--ghost">Get in touch</a>
// // //             {profile.resume && (
// // //               <a href={profile.resume} className="btn btn--ghost" download>Download CV</a>
// // //             )}
// // //           </div>
// // //           <Socials />
// // //         </div>

// // //         <div className="hero__photo" aria-hidden={!profile.photo}>
// // //           {profile.photo ? (
// // //             <img src={profile.photo} alt={profile.name} />
// // //           ) : (
// // //             <span>{profile.initials}</span>
// // //           )}
// // //         </div>
// // //       </div>
// // //       <div className="hero__glow" aria-hidden="true" />
// // //     </section>
// // //   );
// // // }
// // import { useEffect, useState } from 'react';
// // import myPhoto from '../../photo/me.jpg';

// // // Edit your details here
// // const NAME = 'Aniruddha Samal';
// // const ROLE = 'MERN Stack Developer';
// // const BIO =
// //   'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.';
// // const GITHUB = 'https://github.com/aniruddhasamal';
// // const LINKEDIN = 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android';

// // export default function Hero() {
// //   const [count, setCount] = useState(0);

// //   // Typing effect
// //   useEffect(() => {
// //     const delay = count === ROLE.length ? 1500 : 100;
// //     const timer = setTimeout(
// //       () => setCount(count === ROLE.length ? 0 : count + 1),
// //       delay
// //     );
// //     return () => clearTimeout(timer);
// //   }, [count]);

// //   return (
// //     <section
// //       id="home"
// //       style={{
// //         display: 'flex',
// //         flexWrap: 'wrap',
// //         alignItems: 'center',
// //         justifyContent: 'space-between',
// //         gap: '3rem',
// //         maxWidth: '1100px',
// //         minHeight: '90vh',
// //         margin: '0 auto',
// //         padding: '6rem 1.5rem 3rem',
// //       }}
// //     >
// //       <div style={{ flex: '1 1 320px', maxWidth: '520px' }}>
// //         <p style={{ color: '#0f807a', letterSpacing: '2px' }}>HELLO, I'M</p>
// //         <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', margin: 0 }}>{NAME}</h1>
// //         <h2 style={{ color: '#6a4cf0', fontSize: '2rem' }}>{ROLE}</h2>
// //         <p>
// //           I am a <span style={{ color: '#0f807a' }}>{ROLE.slice(0, count)}</span>
// //         </p>
// //         <p style={{ lineHeight: 1.7, opacity: 0.8 }}>{BIO}</p>

// //         <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
// //           <a className="btn" href="#projects">View my work</a>
// //           <a className="btn btn--ghost" href="#contact">Get in touch</a>
// //         </div>

// //         <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
// //           <a className="btn btn--ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
// //           <a className="btn btn--ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
// //         </div>
// //       </div>

// //       <div
// //         style={{
// //           width: 'min(320px, 80vw)',
// //           aspectRatio: '1',
// //           borderRadius: '50%',
// //           padding: '5px',
// //           margin: '0 auto',
// //           background: 'linear-gradient(135deg, #6a4cf0, #0f807a)',
// //           boxShadow: '0 20px 50px rgba(106, 76, 240, 0.25)',
// //         }}
// //       >
// //         <img
// //           src={myPhoto}
// //           alt={NAME}
// //           style={{
// //             display: 'block',
// //             width: '100%',
// //             height: '100%',
// //             objectFit: 'cover',
// //             borderRadius: '50%',
// //           }}
// //         />
// //       </div>
// //     </section>
// //   );
// // }

// import { useEffect, useState } from 'react';
// import myPhoto from '../../photo/me.jpg';

// // Edit your details here
// const NAME = 'Aniruddha Samal';
// const ROLE = 'MERN Stack Developer';
// const BIO =
//   'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.';
// const GITHUB = 'https://github.com/aniruddhasamal';
// const LINKEDIN = 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android';

// export default function Hero() {
//   const [count, setCount] = useState(0);

//   // Typing effect
//   useEffect(() => {
//     const delay = count === ROLE.length ? 1500 : 100;
//     const timer = setTimeout(
//       () => setCount(count === ROLE.length ? 0 : count + 1),
//       delay
//     );
//     return () => clearTimeout(timer);
//   }, [count]);

//   return (
//     <section id="home" className="hero">
//       <div className="hero__inner">
//         <div className="hero__text">
//           <p className="eyebrow">HELLO, I'M</p>
//           <h1>
//             {NAME}
//             <br />
//             <span className="gradient">{ROLE}</span>
//           </h1>
//           <p className="hero__roles">
//             I am a <span className="typing">{ROLE.slice(0, count)}</span>
//           </p>
//           <p className="hero__bio">{BIO}</p>
//           <div className="hero__buttons">
//             <a className="btn btn--primary" href="#projects">View my work</a>
//             <a className="btn btn--ghost" href="#contact">Get in touch</a>
//           </div>
//           <ul className="socials">
//             <li><a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a></li>
//             <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
//           </ul>
//         </div>
//         <div className="hero__photo">
//           <img src={myPhoto} alt={NAME} />
//         </div>
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from 'react';
import myPhoto from '../../photo/me.jpg';

// Edit your details here
const NAME = 'Aniruddha Samal';
const ROLE = 'MERN Stack Developer';
const BIO =
  'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.';
const GITHUB = 'https://github.com/aniruddhasamal';
const LINKEDIN = 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android';

export default function Hero() {
  const [count, setCount] = useState(0);

  // Typing effect
  useEffect(() => {
    const delay = count === ROLE.length ? 1500 : 100;
    const timer = setTimeout(
      () => setCount(count === ROLE.length ? 0 : count + 1),
      delay
    );
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="eyebrow">HELLO, I'M</p>
          <h1>
            {NAME}
            <br />
            <span className="gradient">{ROLE}</span>
          </h1>
          <p className="hero__roles">
            I am a <span className="typing">{ROLE.slice(0, count)}</span>
          </p>
          <p className="hero__bio">{BIO}</p>
          <div className="hero__buttons">
            <a className="btn btn--primary" href="#projects">View my work</a>
            <a className="btn btn--ghost" href="#contact">Get in touch</a>
          </div>
          <ul className="socials">
            <li><a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
          </ul>
        </div>
        <div className="hero__photo">
          <img src={myPhoto} alt={NAME} />
        </div>
      </div>
    </section>
  );
}