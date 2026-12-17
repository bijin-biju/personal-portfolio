import React from "react";
import "./Research.css";

function Research() {
  const researchItems = [
    {
      number: "01",
      type: "RESEARCH INTEREST",
      title: "Artificial Intelligence & Machine Learning",
      description:
        "Exploring intelligent algorithms, predictive modelling and practical AI applications."
    },
    {
      number: "02",
      type: "RESEARCH INTEREST",
      title: "Computer Vision",
      description:
        "Interested in image processing, deep learning and visual understanding systems."
    },
    {
      number: "03",
      type: "RESEARCH INTEREST",
      title: "Natural Language Processing",
      description:
        "Exploring language models, text analysis and multimodal AI applications."
    }
  ];

  return (
    <section className="research-section" id="research">
      <div className="research-heading">
        <span>04 / RESEARCH</span>
        <h2>
          Research & <span>Innovation</span>
        </h2>
        <p>
          Exploring emerging technologies and research-driven solutions
          through artificial intelligence.
        </p>
      </div>

      <div className="research-grid">
        {researchItems.map((item) => (
          <div className="research-card" key={item.number}>
            <span className="research-number">{item.number}</span>
            <span className="research-type">{item.type}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Research;