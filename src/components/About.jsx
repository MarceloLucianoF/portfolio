import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="sobre" className="section wrap" aria-labelledby="sobre-t">
      <h2 id="sobre-t" className="sr-only">Sobre mim, competências e formação</h2>
      <div className="about-row" data-reveal>
        <dl className="facts">
          {profile.facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <p className="about-text">{profile.about}</p>
      </div>

      <div className="records">
        <span aria-hidden="true" />
        <div className="records-cols" data-reveal>
          <div>
            <h3>Competências técnicas</h3>
            <ul>{profile.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3>Formação</h3>
            <ul>
              {profile.education.map((e) => (
                <li key={e.course} className="stacked">
                  <span>{e.course}</span>
                  <span className="soft small">{e.institution} · <span className="tnum">{e.period}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Certificações</h3>
            <ul>{profile.certifications.map((c) => <li key={c}>{c}</li>)}</ul>
            <h3 style={{ marginTop: 32 }}>Idiomas</h3>
            <ul>{profile.languages.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
