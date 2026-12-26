import { useEffect, useState } from 'react';
import myPhoto from '../../photo/me.jpg';

// Edit your details here
const NAME = 'Aniruddha Samal';
const ROLE = 'MERN Stack Developer';
const BIO =
  'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.';
const GITHUB = 'https://github.com/aniruddhasamal';
const LINKEDIN = 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android';
// The CV file lives in client/public/resume.pdf
//const RESUME = '/resume.pdf';
const RESUME = '/Aniruddha_Samal.pdf';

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
            <a className="btn btn--ghost" href={RESUME} download="Aniruddha-Samal-Resume.pdf">Download CV</a>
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
