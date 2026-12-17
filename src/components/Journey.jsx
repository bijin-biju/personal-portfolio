import React from "react";
import "./Journey.css";

function Journey() {
  const education = [
    {
      year: "2024 – 2027",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Marian College Kuttikkanam (Autonomous)",
      score: "CGPA: 9.43/10"
    },
    {
      year: "Higher Secondary",
      degree: "Higher Secondary Education",
      institution: "St. Mary's HSS, Marykulam",
      score: "98%"
    },
    {
      year: "Secondary Education",
      degree: "SSLC",
      institution: "Zion Public School",
      score: "93%"
    }
  ];

  const certificates = [
    {
      title: "Introduction to Artificial Intelligence",
     
      year: "2025"
    },
    {
      title: "Introduction to RPA UiPath",
      
      year: "2026"
    },
    {
      title: "Project Management ",
      
      year: "2026"
    }
     
  ];

  return (
    <section className="journey-section">

      <div className="journey-heading">
        <span>04 / MY JOURNEY</span>
        <h2>
          Experience, <span>Education</span> & Certifications
        </h2>
        <p>
          My academic journey, professional experience and continuous learning.
        </p>
      </div>

      <div className="journey-block" id="experience">
        <h3>Professional Experience</h3>

        <div className="journey-card">
          <span className="journey-date">2026 | 8 Weeks | 240 Hours</span>
          <h4>Data Science & Artificial Intelligence Intern</h4>
          <h5>IPSR Solutions Ltd.</h5>
          <p>
            Gained practical experience in Data Science and Artificial
            Intelligence, exploring data analytics, data visualization,
            machine learning concepts and practical technical applications.
          </p>
          <div className="journey-tags">
            <span>Python</span>
            <span>Data Science</span>
            <span>Artificial Intelligence</span>
            <span>Power BI</span>
          </div>
        </div>
      </div>

      <div className="journey-block" id="education">
        <h3>Education</h3>

        <div className="journey-grid">
          {education.map((item, index) => (
            <div className="journey-card" key={index}>
              <span className="journey-date">{item.year}</span>
              <h4>{item.degree}</h4>
              <h5>{item.institution}</h5>
              <p className="journey-score">{item.score}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="journey-block" id="certificates">
        <h3>Certifications</h3>

        <div className="journey-grid">
          {certificates.map((item, index) => (
            <div className="journey-card certificate-card" key={index}>
              <span className="certificate-icon">✧</span>
              <span className="journey-date">{item.year}</span>
              <h4>{item.title}</h4>
              <h5>{item.issuer}</h5>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

export default Journey;