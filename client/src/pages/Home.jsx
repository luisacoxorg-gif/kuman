import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Timeline from '../components/Timeline.jsx';
import Projects from '../components/Projects.jsx';
import BlogPreview from '../components/BlogPreview.jsx';
import Contact from '../components/Contact.jsx';
import Footer from '../components/Footer.jsx';
import useReveal from '../hooks/useReveal.js';

export default function Home() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
