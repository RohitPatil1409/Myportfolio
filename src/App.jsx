import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Welcome from "./Welcome";
import Aboutme from "./Aboutme";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Certification from "./Certification";
import Extracurricular from "./Extracurricular";
import Socialactivity from "./Socialactivity";
import Resume from "./Resume";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/about" element={<Aboutme />} />
        <Route path="/education" element={<Education />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/certification" element={<Certification />} />
        <Route path="/extracurricular" element={<Extracurricular />} />
        <Route path="/social" element={<Socialactivity />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
