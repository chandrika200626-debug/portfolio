import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      el.classList.add("home__hero--visible");
    }
  }, []);

  return (
    <main className="home">

      {/* HERO SECTION ONLY */}
      <section className="home__hero" ref={heroRef}>
        <div className="home__hero-bg">
          <div className="home__orb home__orb--1"></div>
          <div className="home__orb home__orb--2"></div>
          <div className="home__orb home__orb--3"></div>
          <div className="home__grid-overlay"></div>
        </div>

        <div className="home__hero-content">
          <div className="home__avatar">
            <div className="home__avatar-ring"></div>
            <div className="home__avatar-inner">CA</div>
          </div>

          <p className="home__greeting">Hello, I'm</p>

          <h1 className="home__title">
            Chandrika<br />
            <span className="home__title-accent">Adadala</span>
          </h1>

          <p className="home__subtitle">
            3rd Year AI Engineering Student · NLP Enthusiast · Problem Solver
          </p>

          <p className="home__bio">
            Passionate about building intelligent systems and solving real-world problems using AI and machine learning.
          </p>

          <div className="home__cta">
            <Link to="/projects" className="home__btn home__btn--primary">
              View My Work
            </Link>

            <Link to="/contact" className="home__btn home__btn--secondary">
              Contact Me
            </Link>
          </div>
        </div>

      </section>

    </main>
  );
};

export default Home;