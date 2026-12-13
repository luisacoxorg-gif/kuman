import profile from '../config/profile.js';

const LABELS = { github: 'GitHub', linkedin: 'LinkedIn', twitter: 'Twitter', instagram: 'Instagram' };

export default function Socials() {
  const links = Object.entries(profile.socials).filter(([, url]) => url);
  if (!links.length) return null;

  return (
    <ul className="socials">
      {links.map(([key, url]) => (
        <li key={key}>
          <a href={url} target="_blank" rel="noreferrer">{LABELS[key] || key} ↗</a>
        </li>
      ))}
    </ul>
  );
}
