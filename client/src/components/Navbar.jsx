import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx';
import profile from '../config/profile.js';

const LOGO = profile.initials;

const links = [
  ['About', '/#about'],
  ['Skills', '/#skills'],
  ['Experience', '/#experience'],
  ['Projects', '/#projects'],
  ['Contact', '/#contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <Link to="/" className="nav__logo">{LOGO}<span>.</span></Link>
      <div className="nav__right">
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <Link to="/blog" onClick={() => setOpen(false)}>Blog</Link>
        </nav>
        <ThemeToggle />
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>
    </header>
  );
}
