import { Download } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="invite">
        <div>
          <h2>Prefere tudo<br />em um PDF?</h2>
          <a className="btn" href={`${profile.links.cv}?download=1`} download>
            <Download size={20} aria-hidden="true" /> Baixar currículo
          </a>
        </div>
        <ul className="flinks">
          <li><a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={`mailto:${profile.email}`}>E-mail</a></li>
          <li><a href="/resume.json" target="_blank" rel="noopener noreferrer">Dados do currículo (JSON)</a></li>
        </ul>
      </div>
      <span />
      <div className="legal small">
        <span>© {year} {profile.name}</span>
        <a href="https://github.com/MarceloLucianoF/portfolio" target="_blank" rel="noopener noreferrer">Código deste site</a>
      </div>
      <p className="giant" aria-hidden="true">Marcelo<span>.dev</span></p>
    </footer>
  );
}
