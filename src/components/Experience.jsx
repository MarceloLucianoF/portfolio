import { profile } from "../data/profile";

export default function Experience() {
  return (
    <section id="experiencia" className="section wrap" aria-labelledby="experiencia-t">
      <div className="exp">
        <div className="exp-head" data-reveal>
          <h2 id="experiencia-t" className="h-sec">Experiência</h2>
          <p className="soft">Quatro cargos na mesma empresa, da bancada à análise de sistemas.</p>
        </div>
        <div className="exp-body">
          {profile.experience.map((c) => (
            <article key={c.company} className="company" data-reveal>
              <h3>{c.company}</h3>
              <p className="meta small soft">{c.location} · {c.span}</p>
              <ol className="roles" reversed>
                {c.roles.map((r) => (
                  <li key={r.title} className={`role${r.current ? " is-current" : ""}`}>
                    <span className="dot" aria-hidden="true" />
                    <h4>{r.title}</h4>
                    <span className="period tnum">{r.period}</span>
                    <p className="desc">{r.summary}</p>
                    {r.bullets.length > 0 && (
                      <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                    )}
                    {r.promotion && <p className="promo">{r.promotion}</p>}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
