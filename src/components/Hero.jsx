import { Download, Moon, Sun } from "lucide-react";
import { profile } from "../data/profile";
import { useTheme } from "../hooks/useTheme";

export default function Hero() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  return (
    <header id="inicio" className="hero">
      <div className="topbar">
        <a href="#inicio" className="wordmark" aria-label="Marcelo.dev, início">
          Marcelo<span>.dev</span>
        </a>
        <nav className="topnav" aria-label="Seções">
          <a href="#atuacao" className="wide">Atuação</a>
          <a href="#experiencia" className="wide">Experiência</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
          <button
            type="button"
            className="theme-btn"
            onClick={toggle}
            aria-label={dark ? "Usar tema claro" : "Usar tema escuro"}
            title={dark ? "Tema claro" : "Tema escuro"}
          >
            {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
        </nav>
      </div>

      <h1 className="statement lines" aria-label={`${profile.role}: ${profile.name}`}>
        <span className="line"><span data-line style={{ "--i": 0 }}>Analista</span></span>
        <span className="line"><span data-line style={{ "--i": 1 }}>de Sistemas</span></span>
      </h1>
      <p className="hero-stack hero-after">
        <span>{profile.stack.slice(0, 2).join(" · ")}</span><span className="sep"> · </span><span>{profile.stack.slice(2).join(" · ")}</span>
      </p>

      <div className="hero-foot hero-after">
        <div>
          <p className="hero-pitch">
            <strong>{profile.name}.</strong> {profile.pitch}
          </p>
          <div className="hero-links">
            <a className="tlink" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="tlink" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="tlink" href="#projetos">Projetos</a>
          </div>
        </div>
        <a className="btn" href={`${profile.links.cv}?download=1`} download>
          <Download size={20} aria-hidden="true" /> Baixar currículo
        </a>
      </div>
    </header>
  );
}
