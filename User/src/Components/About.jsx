import React from "react";


const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>

        <p className="about-description">
          Hello! I'm a passionate Frontend Developer who loves building
          responsive and interactive web applications. I enjoy turning ideas
          into beautiful and functional websites.
        </p>

        <h3 className="skills-title">Technical Skills</h3>

        <div className="skills-container">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">React JS</div>
        </div>
      </div>
       <h3 className="skills-title">Soft Skills</h3>

        <div className="skills-container">
          <div className="skill-card">Problem Solving</div>
          <div className="skill-card">Team Work</div>
          <div className="skill-card">Project Management</div>
      </div>
      
    </section>
  );
};

export default About;
