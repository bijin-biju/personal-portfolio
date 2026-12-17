import React from "react";
import "./About.css";
import profilePic from "../assets/profile.jpeg";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span>01 / ABOUT ME</span>
        <h2>Discover My <span>Journey</span></h2>
        <p>A little introduction about who I am and what I do.</p>
      </div>

      <div className="about-container">

        <div className="about-left">

          <div className="about-card">

  
  
                <img
          src={profilePic}
          alt="Bijin Biju"
           className="profile-photo"
/>

            <h3>Bijin Biju</h3>

            <p>AI & Machine Learning Enthusiast</p>

            <div className="about-status">
              <span></span> Exploring New Technologies
            </div>

          </div>

        </div>

        <div className="about-right">

          <h3>Hello! I'm <span>Bijin Biju</span></h3>

          <p>
            I am a Bachelor of Computer Applications student
            specializing in Artificial Intelligence and Machine
            Learning at Marian College Kuttikkanam (Autonomous),
            Kerala.
          </p>

          <p>
            My interests include Artificial Intelligence,
            Machine Learning, Data Science, Deep Learning and
            intelligent application development.
          </p>

          <p>
            I enjoy exploring innovative technologies, solving
            real-world problems and developing practical
            technology-driven solutions. My goal is to grow as
            an AI/ML Engineer and contribute to impactful
            technological innovations.
          </p>

          <div className="about-details">

            <div>
              <span>Degree</span>
              <h4>BCA</h4>
            </div>

            

            <div>
              <span>Graduation</span>
              <h4>2027</h4>
            </div>

            

            <div>
              <span>Location</span>
              <h4>Kerala, India</h4>
            </div>
        </div>
          <a href="#contact" className="about-button">
            Let's Connect ↗
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;