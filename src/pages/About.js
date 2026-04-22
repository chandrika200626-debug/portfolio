import React from "react";
import "./About.css";

const About = () => {
  const education = [
    {
      school: "Mahindra University",
      degree: "B.Tech in Artificial Intelligence",
      period: "Aug 2023 – Present",
      detail: "CGPA: 7.35 / 10",
      icon: "🎓",
    },
    {
      school: "Narayana Junior College, Cudappah",
      degree: "Intermediate (Class XII)",
      period: "Jun 2021 – May 2023",
      detail: "Percentage: 90%",
      icon: "📚",
    },
    {
      school: "Balavikas EM High School, Cudappah",
      degree: "10th Grade",
      period: "May 2020 – Jun 2021",
      detail: "Percentage: 99%",
      icon: "🏫",
    },
  ];

  return (
    <main className="about">
      
      {/* HERO */}
      <div className="about__hero">
        <div className="about__hero-bg"></div>
        <div className="about__hero-content">
          <p className="about__eyebrow">Who I Am</p>
          <h1 className="about__hero-title">About Me</h1>

          <p className="about__hero-sub">
            I'm a 3rd-year B.Tech Artificial Intelligence student at Mahindra University, interested in building practical AI solutions.
          </p>
        </div>
      </div>

      <div className="about__container">
        
        {/* EDUCATION */}
        <section className="about__section">
          <div className="about__section-label">Academic Background</div>
          <h2 className="about__section-title">Education</h2>

          <div className="about__timeline">
            {education.map((edu, i) => (
              <div className="about__timeline-item" key={i}>
                <div className="about__timeline-dot">{edu.icon}</div>

                <div className="about__timeline-body">
                  <div className="about__timeline-period">{edu.period}</div>
                  <h3 className="about__timeline-school">{edu.school}</h3>
                  <p className="about__timeline-degree">{edu.degree}</p>
                  <span className="about__timeline-badge">{edu.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HOBBIES */}
        <section className="about__section">
          <div className="about__section-label">Beyond Code</div>
          <h2 className="about__section-title">Hobbies</h2>

          <div className="about__hobbies">
            
            <div className="about__hobby-card">
              <div className="about__hobby-icon">🎵</div>
              <h3>Listening to Music</h3>
              <p>I enjoy listening to music in my free time. It helps me relax and stay focused.</p>
            </div>

            <div className="about__hobby-card">
              <div className="about__hobby-icon">♟️</div>
              <h3>Chess</h3>
              <p>I like playing chess as it improves my thinking and problem-solving skills.</p>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
};

export default About;