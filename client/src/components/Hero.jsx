import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import myPhoto from '../../photo/me.jpg';

// Edit your details here
const NAME = 'Aniruddha Samal';
const ROLE = 'MERN Stack Developer';
const BIO =
  'I build fast, responsive and secure web applications, from clean React interfaces to REST APIs and MongoDB databases.';
const GITHUB = 'https://github.com/aniruddhasamal';
const LINKEDIN = 'https://www.linkedin.com/in/aniruddha-samal-b31075302?utm_source=share_via&utm_content=profile&utm_medium=member_android';
const INSTAGRAM = 'https://www.instagram.com/aniruddha_samal04';
const WHATSAPP = 'https://wa.me/917735123532?text=Hello!%20I%20saw%20your%20portfolio.';
const EMAIL = 'aniruddhasamal321@gmail.com';
// The CV file lives in client/public/Aniruddha_Samal.pdf
const RESUME = '/Aniruddha_Samal.pdf';

const SOCIALS = [
  { label: 'GitHub', href: GITHUB, icon: <FaGithub /> },
  { label: 'LinkedIn', href: LINKEDIN, icon: <FaLinkedinIn /> },
  { label: 'Instagram', href: INSTAGRAM, icon: <FaInstagram /> },
  { label: 'WhatsApp', href: WHATSAPP, icon: <FaWhatsapp /> },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: <FaEnvelope />, same: true },
];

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
          <ul className="socials socials--icons">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.same ? {} : { target: '_blank', rel: 'noreferrer' })}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__photo">
          <img src={myPhoto} alt={NAME} />
        </div>
      </div>
    </section>
  );
}
