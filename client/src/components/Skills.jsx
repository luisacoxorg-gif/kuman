import profile from '../config/profile.js';

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <h2>Skills</h2>
        <div className="grid grid--4">
          {profile.skills.map((g) => (
            <div key={g.title} className="card">
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
