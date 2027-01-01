import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { SiteHeader } from "../components/SiteHeader";
import classes from "../styles/effects.module.css";

export default function IndexPage() {
  return (
    <>
      <div className={classes.bgImage} aria-hidden />
      <div className={classes.bgOverlay} aria-hidden />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
