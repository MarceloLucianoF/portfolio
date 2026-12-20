import { profile } from "../data/profile";

export default function Story() {
  return (
    <section className="field" aria-labelledby="trajetoria">
      <h2 id="trajetoria" className="sr-only">Trajetória</h2>
      <div className="field-photo" data-reveal>
        <img src={profile.photo} alt={`Foto de ${profile.name}`} width="460" height="460" loading="lazy" className="drift" />
      </div>
      <div className="field-text" data-reveal>
        <p className="field-statement">{profile.story}</p>
        <p className="field-more">{profile.storyMore}</p>
        <p className="field-note">Promovido a analista de sistemas em abril de 2026.</p>
      </div>
    </section>
  );
}
