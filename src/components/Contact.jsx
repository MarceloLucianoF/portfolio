import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

export default function Contact() {
  const rows = [
    { text: profile.email, href: `mailto:${profile.email}`, label: "Enviar e-mail", long: true },
    { text: "LinkedIn", href: profile.links.linkedin, external: true, label: "Abrir o perfil no LinkedIn" },
    { text: "GitHub", href: profile.links.github, external: true, label: "Abrir o GitHub" },
    { text: "Currículo em PDF", href: `${profile.links.cv}?download=1`, download: true, label: "Baixar currículo em PDF" },
    { text: profile.location },
  ];
  return (
    <section id="contato" className="section wrap" aria-labelledby="contato-t">
      <h2 id="contato-t" className="h-sec" data-reveal><span>Para falar comigo</span></h2>
      <div className="contact-rows" data-reveal>
        {rows.map((r) =>
          r.href ? (
            <a
              key={r.text}
              className={`crow${r.long ? " long" : ""}`}
              href={r.href}
              aria-label={`${r.label}: ${r.text}`}
              {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...(r.download ? { download: true } : {})}
            >
              <span>{r.text}</span>
              <ArrowUpRight className="arrow" aria-hidden="true" />
            </a>
          ) : (
            <p key={r.text} className="crow" style={{ marginBlock: 0 }}>{r.text}</p>
          )
        )}
        <a className="crow greet" href={`mailto:${profile.email}?subject=${encodeURIComponent("Contato pelo portfólio")}`}>
          <span>Vamos conversar</span>
          <ArrowUpRight className="arrow" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
