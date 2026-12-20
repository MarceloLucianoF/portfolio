import { useId, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { profile } from "../data/profile";

const norm = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function Areas() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(profile.areas[0].key);
  const listId = useId();

  const rows = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return profile.areas;
    return profile.areas.filter((a) => norm(`${a.name} ${a.text} ${a.where}`).includes(q));
  }, [query]);

  const current = rows.find((a) => a.key === selected) ? selected : rows[0]?.key;

  const move = (delta) => {
    if (!rows.length) return;
    const i = Math.max(0, rows.findIndex((a) => a.key === current));
    setSelected(rows[(i + delta + rows.length) % rows.length].key);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); move(-1); return; }
    // Atalhos A–E quando o foco não está no campo de busca.
    if (e.target.tagName !== "INPUT" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const hit = profile.areas.find((a) => a.key === e.key.toUpperCase());
      if (hit && rows.includes(hit)) setSelected(hit.key);
    }
  };

  return (
    <section id="atuacao" className="section wrap" aria-labelledby="atuacao-t" onKeyDown={onKeyDown}>
      <h2 id="atuacao-t" className="sr-only">Áreas de atuação</h2>
      <div data-reveal>
        <label className="cmd-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Filtrar áreas de atuação</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Onde eu atuo"
            aria-controls={listId}
            autoComplete="off"
          />
        </label>
        <p className="cmd-hint small soft">
          Escolha uma área para ver como ela aparece no trabalho. Dá para filtrar por palavra, como Odoo ou Docker.
        </p>
      </div>

      <ul id={listId} className="cmd-list" data-reveal>
        {rows.map((a) => {
          const on = a.key === current;
          return (
            <li key={a.key} className={`cmd-row${on ? " is-on" : ""}`}>
              <button type="button" aria-expanded={on} onClick={() => setSelected(a.key)} onMouseEnter={() => setSelected(a.key)}>
                <span>{a.name}</span>
                <span className="keycap" aria-hidden="true">{a.key}</span>
              </button>
              {on && (
                <div className="cmd-detail">
                  <p>{a.text}</p>
                  <p className="where">{a.where}</p>
                </div>
              )}
            </li>
          );
        })}
        {!rows.length && <li className="cmd-empty soft">Nada com “{query}”. Tente Python, SQL ou React.</li>}
      </ul>
    </section>
  );
}
