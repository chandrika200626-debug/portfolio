import React from "react";
import "./Skills.css";

const resources = [
  {
    category: "Skills",
    icon: "🧠",
    items: [
      { name: "Python", desc: "Data analysis, ML, scripting" },
      { name: "JavaScript", desc: "Frontend development with React" },
      { name: "HTML & CSS", desc: "Responsive web design" },
      { name: "SQL", desc: "Database querying and management" },
      { name: "Git & GitHub", desc: "Version control and collaboration" },
    ],
  },
  {
    category: "Coursework",
    icon: "📘",
    items: [
      { name: "Data Structures & Algorithms", desc: "Problem solving and optimization" },
      { name: "Machine Learning", desc: "Supervised & unsupervised learning" },
      { name: "Artificial Intelligence", desc: "Search, reasoning, basics of NLP" },
      { name: "Database Management Systems", desc: "SQL, normalization, transactions" },
    ],
  },
  {
    category: "Interests",
    icon: "✨",
    items: [
      { name: "Artificial Intelligence", desc: "Exploring intelligent systems and applications" },
      { name: "Natural Language Processing", desc: "Working with human language data" },
      { name: "Machine Learning", desc: "Building models that learn from data" },
    ],
  }
];

const Skills = () => {
  return (
    <main className="explore">
      <div className="explore__hero">
        <div className="explore__hero-bg"></div>
        <p className="explore__eyebrow">Explore</p>
        <h1 className="explore__hero-title">Skills, Coursework & Interests</h1>
        <p className="explore__hero-sub">
          A quick overview of my technical skills, academic learning, and areas of interest.
        </p>
      </div>

      <div className="explore__container">
        {resources.map((group, i) => (
          <section className="explore__group" key={i}>
            <div className="explore__group-header">
              <span className="explore__group-icon">{group.icon}</span>
              <h2 className="explore__group-title">{group.category}</h2>
            </div>

            <div className="explore__grid">
              {group.items.map((item, j) => (
                <div key={j} className="explore__card">
                  <div className="explore__card-top">
                    <span className="explore__card-name">{item.name}</span>
                  </div>
                  <p className="explore__card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default Skills;