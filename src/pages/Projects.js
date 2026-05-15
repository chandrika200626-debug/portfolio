import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "E-Commerce App",
    period: "2024",
    org: "Solo Project",
    type: "solo",
    description:
      "A full-stack e-commerce web application built independently — featuring product listings, cart management, and a clean user interface designed for seamless shopping experiences.",
    points: [
      "Designed and developed the complete frontend UI with React and CSS.",
      "Built product listing, search, and cart functionality from scratch.",
      "Implemented responsive design for mobile and desktop devices.",
      "Managed the full development lifecycle independently — from design to deployment.",
    ],
    skills: ["React", "JavaScript", "HTML", "CSS", "Git", "GitHub"],
    github: "https://github.com/chandrika200626-debug/ecommerce-app",
    color: "#d4af37",
    icon: "🛒",
    badge: "Solo",
    badgeColor: "#d4af37",
  },
  {
    title: "NLP Stock Market Predictor",
    period: "2025",
    org: "Group Project",
    type: "group",
    description:
      "A machine learning system that uses Natural Language Processing to analyze financial news sentiment and predict stock market trends. Developed collaboratively as a team project.",
    points: [
      "Responsible for data collection — gathered and curated financial news datasets.",
      "Preprocessed raw text data for NLP pipeline consumption.",
      "Coordinated version control and repository management using Git & GitHub.",
      "Collaborated with team members on model integration and testing.",
    ],
    skills: ["Python", "NLP", "Data Collection", "Pandas", "Git", "GitHub"],
    github: "https://github.com/jswetha197-ai/NLP_Project",
    color: "#7b5ea7",
    icon: "📈",
    badge: "Group · Data Collection",
    badgeColor: "#7b5ea7",
  },
  {
    title: "Bias in Fine-Tuned Language Models",
    period: "2026",
    org: "Research Project",
    type: "research",
    description:
      "A research-based NLP project that explores whether fine-tuning language models on biased datasets can itself introduce or amplify social bias in AI systems.",
    points: [
      "Analyzed the impact of fine-tuning on bias generation in language models.",
      "Studied bias amplification during NLP model training and evaluation.",
      "Worked with transformer-based language models and fine-tuning techniques.",
      "Explored ethical AI concepts, fairness, and responsible machine learning.",
    ],
    skills: [
      "Python",
      "NLP",
      "Machine Learning",
      "Transformers",
      "Bias Detection",
      "Research",
      "GitHub",
    ],
    github:
      "https://github.com/Sujato-Dutta/Can-Fine-Tuning-Language-Models-on-Bias-itself-Introduce-Bias",
    color: "#5b8def",
    icon: "🤖",
    badge: "Research · NLP",
    badgeColor: "#5b8def",
  },
];

const Projects = () => {
  return (
    <main className="projects">
      <div className="projects__hero">
        <div className="projects__hero-bg"></div>
        <p className="projects__eyebrow">My Work</p>
        <h1 className="projects__hero-title">Projects</h1>
        <p className="projects__hero-sub">
          From solo builds to collaborative AI research — here's what I've been working on.
        </p>
      </div>

      <div className="projects__container">
        {projects.map((proj, i) => (
          <article
            className={`projects__card projects__card--${proj.type}`}
            key={i}
            style={{ "--accent": proj.color }}
          >
            {/* Accent bar */}
            <div className="projects__accent-bar"></div>

            {/* Top Row */}
            <div className="projects__card-top">
              <div className="projects__card-icon">{proj.icon}</div>
              <div className="projects__card-meta">
                <span className="projects__card-org">{proj.org}</span>
                <span className="projects__card-period">{proj.period}</span>
              </div>
              <span
                className="projects__type-badge"
                style={{
                  color: proj.badgeColor,
                  background: proj.type === "solo"
                    ? "rgba(212,175,55,0.1)"
                    : "rgba(123,94,167,0.1)",
                  borderColor: proj.type === "solo"
                    ? "rgba(212,175,55,0.3)"
                    : "rgba(123,94,167,0.3)",
                }}
              >
                {proj.badge}
              </span>
            </div>

            {/* Title & Description */}
            <h2 className="projects__card-title">{proj.title}</h2>
            <p className="projects__card-desc">{proj.description}</p>

            {/* Bullet Points */}
            <ul className="projects__card-points">
              {proj.points.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>

            {/* Skills Used */}
            <div className="projects__skills-section">
              <p className="projects__skills-label">⚙️ Skills Used</p>
              <div className="projects__card-tags">
                {proj.skills.map((tag) => (
                  <span className="projects__tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* View Code Button */}
            <a
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              className="projects__github-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              View Code on GitHub
            </a>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Projects;
