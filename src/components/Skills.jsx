import React from "react";
import "./Skills.css";
import {
  Code,
  BrainCircuit,
  Database,
  BarChart3,
  Cpu,
  Laptop
} from "lucide-react";

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code />,
      skills: ["Python", "Java", "SQL", "JavaScript"]
    },
    {
      title: "Data Science",
      icon: <BrainCircuit />,
      skills: ["Pandas", "NumPy", "EDA", "Data Preprocessing"]
    },
    {
      title: "Machine Learning",
      icon: <Cpu />,
      skills: ["Scikit-learn", "SVM", "KNN", "Classification"]
    },
    {
      title: "Data Visualization",
      icon: <BarChart3 />,
      skills: ["Power BI", "DAX", "Excel", "Data Visualization"]
    },
    {
      title: "Database Management",
      icon: <Database />,
      skills: ["MySQL", "DBMS", "SQL Queries", "Database Design"]
    },
    {
      title: "Development Tools",
      icon: <Laptop />,
      skills: ["Git", "GitHub", "Google Colab", "React.js"]
    }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-heading">

        <span>02 / TECHNICAL EXPERTISE</span>

        <h2>
          My Technical <span>Skills</span>
        </h2>

        <p>
          Technologies and tools I use to transform ideas
          into intelligent solutions.
        </p>

      </div>

      <div className="skills-grid">

        {skillCategories.map((category, index) => (

          <div className="skill-card" key={index}>

            <div className="skill-icon">
              {category.icon}
            </div>

            <h3>{category.title}</h3>

            <div className="skill-tags">

              {category.skills.map((skill, i) => (

                <span key={i}>
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;