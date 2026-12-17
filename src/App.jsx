import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Research from "./components/Research.jsx";
import Contact from "./components/Contact";
import Journey from "./components/Journey";
import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

const navLinks = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Education",
  "Certificates",
  "Projects",
  "Research",
  "Contact",
];
  return (
    <div className="portfolio">

      <nav className="navbar">

        <div className="logo">
          BB<span>.</span>
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </nav>

      <section className="hero" id="home">

        <div className="hero-content">

          <p className="welcome">
            <span className="status-dot"></span>
            WELCOME TO MY DIGITAL SPACE
          </p>

          <h1>
            Hi, I'm <br />
            <span className="gradient-text">Bijin Biju.</span>
          </h1>

          <h2>
            AI & Machine Learning <span>Enthusiast</span>
          </h2>

          <p className="description">
            I am a Computer Applications student passionate about
            Artificial Intelligence, Machine Learning and Data Science.
            I enjoy transforming complex problems into intelligent
            technology-driven solutions.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>

          </div>

          <div className="social-links">

            <a href="https://github.com/bijin-biju" target="_blank">
              GitHub ↗
            </a>

            <a href="https://www.linkedin.com/in/bijinbiju/" target="_blank">
              LinkedIn ↗
            </a>

          </div>

        </div>

        <div className="hero-visual">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="core-card">

            <div className="core-icon">AI</div>

            <h3>BUILDING THE FUTURE</h3>

            <p>
              Artificial Intelligence <br />
              Machine Learning <br />
              Data Science
            </p>

            <div className="core-line"></div>

            <span className="core-status">
              ● EXPLORING INNOVATION
            </span>

          </div>

        </div>

        <div className="scroll-indicator">
          SCROLL TO EXPLORE ↓
        </div>

      </section>

      <About />
      <Skills />
      <Journey />
      <Projects />

      <Research />
      <Contact />
  
      <footer>
        © 2026 BIJIN BIJU. ALL RIGHTS RESERVED.
      </footer>

    </div>
  );
}

export default App;