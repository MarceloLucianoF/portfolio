import Hero from "./components/Hero";
import Story from "./components/Story";
import Areas from "./components/Areas";
import Results from "./components/Results";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Hero />
      <main id="conteudo">
        <Story />
        <Areas />
        <Experience />
        <Results />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
