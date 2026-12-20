import { profile } from "../data/profile";

export default function Results() {
  const r = profile.results;
  return (
    <section id="resultados" className="section wrap" aria-labelledby="resultados-t">
      <div className="ledger">
        <div className="ledger-head" data-reveal>
          <h2 id="resultados-t" className="h-sec">
            <span>Base de conhecimento</span> feita do zero
          </h2>
          <p>{r.context}. {r.note}</p>
        </div>
        <ul className="ledger-rows" data-reveal>
          {r.items.map((it) => (
            <li key={it.caption}>
              <span className="fig tnum">{it.value}</span>
              <span className="cap">{it.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
