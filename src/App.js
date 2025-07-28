import logo from './logo.svg';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Nav from './Sections/Nav';
import Home from './Sections/Home';
import Education from './Sections/Education';
import Experience from './Sections/Experience';
import Skills from './Sections/Skills';
import About from './Sections/About';
import Contact from './Sections/Contact';
import Footer from './Sections/Footer';
AOS.init();
AOS.init({
  once: true
});
function App() {
  return (
    <>
      <Nav />
      <Home />
      <Education />
      <Experience />
      <Skills />
      <About />
      <Contact />
      <Footer />

    </>
  );
}

export default App;
