import profile from '../config/profile.js';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div>
          <h2>About me</h2>
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="stats">
          {profile.stats.map(([n, l]) => (
            <div key={l} className="stat">
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
