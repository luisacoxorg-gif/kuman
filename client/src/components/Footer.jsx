//import { Link } from 'react-router-dom';
import profile from '../config/profile.js';

export default function Footer() {
  const { github, linkedin } = profile.socials;
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}. Built with the MERN stack.</span>
        <span className="footer__links">
          {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
          {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          {/* <Link to="/login">Admin</Link> */}
        </span>
      </div>
    </footer>
  );
}
