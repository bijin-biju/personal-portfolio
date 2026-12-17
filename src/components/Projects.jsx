import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      number: "01",
      category: "MACHINE LEARNING",
      title: "Heart Disease Prediction",
      description:
        "A machine learning project that predicts the likelihood of heart disease using patient health indicators.",
      technologies: ["Python", "Pandas", "Scikit-learn"]
    },
    {
      number: "02",
      category: "DEEP LEARNING and IMAGE PROCESSING",
      title: "Skin Lesion Segmentation",
      description:
        "A noise-aware skin lesion segmentation approach combining digital image processing and U-Net.",
      technologies: ["Python", "OpenCV", "U-Net", "CNN"]
    },
    {
      number: "03",
      category: "DEEP LEARNING",
      title: "Chest X-ray Classification",
      description:
        "A deep learning system for classifying chest X-ray images into Normal and Pneumonia categories.",
      technologies: ["Python", "TensorFlow", "DenseNet121"]
    },
    {
      number: "04",
      category: "DATA SCIENCE",
      title: "Kerala Rainfall Prediction",
      description:
        "An analysis and prediction project using historical rainfall data and machine learning techniques.",
      technologies: ["Python", "Pandas", "NumPy"]
    },
   {
  number: "05",
  category: "DATA SCIENCE & MACHINE LEARNING",
  title: "Google Diversity Trends Analysis",
  description:
    "Analyzed a decade of Google's workforce diversity data using data preprocessing, feature engineering, Random Forest feature importance, and PCA. Developed a Linear Regression model to predict Asian+ representation, achieving an R² score of 1.00 on the test dataset.",
  technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "PCA", "Random Forest", "Linear Regression", "Matplotlib"]
},
   {
  number: "06",
  category: "NATURAL LANGUAGE PROCESSING",
  title: "Resume Classification & Career Recommendation System",
  description:
    "An intelligent NLP-powered system that classifies resumes into 24 career categories, extracts relevant skills, and evaluates job suitability through automated resume and job description matching.",
  technologies: ["Python", "NLP", "TF-IDF", "Scikit-learn", "Machine Learning", "Flask"]
}
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <span>03 / SELECTED WORK</span>
        <h2>
          My Featured <span>Projects</span>
        </h2>
        <p>
          Exploring ideas, building intelligent systems and transforming
          concepts into practical solutions.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-symbol">✦</span>
            </div>

            <span className="project-category">{project.category}</span>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;