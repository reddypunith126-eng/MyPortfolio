import React, { useState } from "react";

const skills = [
  { name: "Python", percentage: 85 },
  { name: "Data Structures & Algorithms", percentage: 80 },
  { name: "DBMS", percentage: 80 },
  { name: "Java", percentage: 75 },
  { name: "HTML", percentage: 85 },
  { name: "CSS", percentage: 80 },
  { name: "React.js", percentage: 75 },
  { name: "JavaScript", percentage: 75 },
];

const projects = [
  {
    number: "01",
    title: "CookScale",
    type: "Web Development",
    description:
      "CookScale is a cooking and recipe management web application. It helps users add and manage recipes, calculate ingredient quantities and costs, track pantry items, plan weekly meals and create shopping lists.",
    technologies: ["React.js", "JavaScript", "Zustand", "LocalStorage"],
  },
  {
    number: "02",
    title: "Night Patrol Robot",
    type: "Smart Surveillance",
    description:
      "A smart surveillance robot designed to patrol areas at night, monitor surroundings and support security using automated movement and surveillance technology.",
    technologies: ["Robotics", "Sensors", "Programming", "Surveillance"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>PR.</a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Education", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Punith Reddy <span>B R</span></h1>
            <h2>Computer Science Student &amp; Aspiring Developer</h2>
            <p className="hero-description">
              I am passionate about programming, problem-solving and developing
              innovative technology solutions. I enjoy learning new technologies
              and building useful projects.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">Explore Projects</a>
              <a href="#contact" className="outline-btn">Contact Me</a>
            </div>
            <div className="hero-stats">
              <div><h3>7.7</h3><p>CGPA</p></div>
              <div><h3>02</h3><p>Projects</p></div>
              <div><h3>08</h3><p>Technical Skills</p></div>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-circle">
              <span>PR</span>
              <p>Developer in Progress</p>
            </div>
            <div className="floating-tag">💻 Coding Enthusiast</div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <p className="eyebrow">INTRODUCTION</p>
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-card">
              <div className="card-icon">👨‍💻</div>
              <h3>Who Am I?</h3>
              <p>
                I am Punith Reddy B R, a Computer Science student interested in
                software development, programming and modern technologies. I
                enjoy solving coding problems and developing practical applications.
              </p>
            </div>
            <div className="about-card">
              <div className="card-icon">🎯</div>
              <h3>My Career Goal</h3>
              <p>
                My goal is to become a skilled software developer, improve my
                technical knowledge and gain experience by working on real-world projects.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section">
          <p className="eyebrow">MY EXPERTISE</p>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and programming concepts I have learned and practiced.
          </p>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <div className="skill-header">
                  <h3>{skill.name}</h3>
                  <span>{skill.percentage}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <p className="eyebrow">MY WORK</p>
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-stack">
                  {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section education-section">
          <p className="eyebrow">ACADEMIC DETAILS</p>
          <h2 className="section-title">My Education</h2>
          <div className="education-card">
            <div className="education-icon">🎓</div>
            <div className="education-info">
              <span className="education-label">UNDERGRADUATE</span>
              <h3>Computer Science</h3>
              <p>Academic Performance</p>
              <div className="cgpa-display">
                <span>CGPA</span><strong>7.7</strong><small>/ 10</small>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle">
            Feel free to contact me for opportunities, collaboration and
            discussions about technology.
          </p>
          <div className="contact-grid">
            <div className="contact-card">
              <span>✉️</span><h3>Email</h3><p>Add your email address</p>
            </div>
            <div className="contact-card">
              <span>💼</span><h3>LinkedIn</h3><p>Add your LinkedIn URL</p>
            </div>
            <div className="contact-card">
              <span>💻</span><h3>GitHub</h3><p>Add your GitHub URL</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">PR.</a>
        <p>Designed and developed by Punith Reddy B R</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
