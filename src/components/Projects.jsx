import { useEffect, useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { profile } from "../data/profile";

const HEIGHTS = ["80svh", "64svh", "88svh"];

function Loop({ video }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Só toca quando está na tela e quando o visitante não pediu menos movimento.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce.matches) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="media">
      <video ref={ref} src={video.src} poster={video.poster} muted loop playsInline preload="none" aria-label={video.alt} />
    </figure>
  );
}

function Project({ p, index }) {
  const paper = p.id === "portfolio";
  const live = p.status === "Em produção";
  return (
    <article className="project" aria-labelledby={`p-${p.id}`}>
      <div className={`project-visual${paper ? " paper" : ""}`} style={{ "--h": HEIGHTS[index % 3] }} data-reveal>
        <img className="shot" src={p.images.main.src} alt={p.images.main.alt} width={p.images.main.w} height={p.images.main.h} loading="lazy" />
        {p.images.side.slice(0, 1).map((s) => (
          <img key={s.src} className="shot second" src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
        ))}
      </div>

      <div className="project-info" data-reveal>
        {p.images.video && <Loop video={p.images.video} />}
        {p.images.wide && (
          <figure className="media">
            <img src={p.images.wide.src} alt={p.images.wide.alt} width={p.images.wide.w} height={p.images.wide.h} loading="lazy" style={{ aspectRatio: `${p.images.wide.w} / ${p.images.wide.h}` }} />
          </figure>
        )}
        <h3 id={`p-${p.id}`}>{p.name}</h3>
        <p className="kind">{p.kind}</p>
        <span className={`status${live ? " live" : ""}`}>{p.status}</span>
        <dl>
          <div><dt>Problema</dt><dd>{p.problem}</dd></div>
          <div><dt>Solução</dt><dd>{p.solution}</dd></div>
          <div><dt>Minha parte</dt><dd>{p.role}</dd></div>
          <div><dt>Arquitetura</dt><dd>{p.architecture}</dd></div>
          <div><dt>Desafios</dt><dd>{p.challenges}</dd></div>
          <div><dt>Aprendizado</dt><dd>{p.learned}</dd></div>
          <div><dt>Estado</dt><dd>{p.state}</dd></div>
        </dl>
        <p className="stack">{p.stack.join(" · ")}</p>
        <div className="actions">
          {p.url && p.id !== "portfolio" && (
            <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">
              Abrir {p.name} <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          )}
          {p.repo && (
            <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">
              <Github size={20} aria-hidden="true" /> Ver o código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="section wrap" aria-labelledby="projetos-t">
      <div className="projects-intro" data-reveal>
        <h2 id="projetos-t" className="h-sec">Projetos</h2>
        <p>Três projetos meus, fora do trabalho na Focalle. Dois estão no ar e podem ser abertos agora; o código do portfólio é aberto.</p>
      </div>
      {profile.projects.map((p, i) => <Project key={p.id} p={p} index={i} />)}
    </section>
  );
}
