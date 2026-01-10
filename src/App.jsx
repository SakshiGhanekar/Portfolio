import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div
      className="
        min-h-screen
        bg-white text-gray-900
        dark:bg-[#020617] dark:text-gray-100
        transition-colors duration-500
      "
    >
      <Navbar />
      <Landing />
      <About/>
      <Skills/>
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;


