import './App.css';
import Navbar from './sections/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';
import Footer from './sections/Footer/Footer';
import useReveal from './common/useReveal.jsx';

function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
