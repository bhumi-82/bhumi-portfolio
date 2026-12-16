
import { useEffect, useState } from "react";
import Timeline from "./components/Timeline";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import TerminalSection from "./components/Terminal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorEffects from "./components/CursorEffects";

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <CursorEffects />

      <main>
        <Hero />
        <About />
        <Timeline />
        <Skills />
        <Projects />
        <TerminalSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
