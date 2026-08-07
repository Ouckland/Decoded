import Navbar from "./components/Navbar";
import WorldHero from "./components/WorldHero";

import Projects from "./sections/Projects";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <WorldHero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default App;