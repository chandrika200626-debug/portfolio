import React from "react";
import "./Resume.css";

const Resume = () => {
  const pdfUrl = process.env.PUBLIC_URL + "/c.resume.pdf";

  return (
    <div className="resume-wrapper">

      <div className="resume-card">

        <h1 className="resume-title">Resume</h1>

        <p className="resume-text">
          View or download my resume
        </p>

        <div className="resume-actions">

          {/* VIEW */}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn view"
          >
            View
          </a>

          {/* DOWNLOAD */}
          <a
            href={pdfUrl}
            download="Resume.pdf"
            className="resume-btn download"
          >
            Download
          </a>

        </div>

      </div>

    </div>
  );
};

export default Resume;