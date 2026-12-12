import { About } from "../components/sections/About";
import { Certifications } from "../components/sections/Certifications";
import { Contact } from "../components/sections/Contact";
import { Education } from "../components/sections/Education";
import { Experience } from "../components/sections/Experience";
import { Hero } from "../components/sections/Hero";
import { Interests } from "../components/sections/Interests";
import { Projects } from "../components/sections/Projects";
import { Skills } from "../components/sections/Skills";

export function HomePage() {
  return (
    <>
      <Hero />
      <div className="section-rule" />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Certifications />
      <Interests />
      <Contact />
    </>
  );
}
