import React from "react";
import '../assets/project.css'

const projects = [
  {
    id: 1,
    name: "Portfolio Website",
    image: "https://via.placeholder.com/400x250",
  },
  {
    id: 2,
    name: "E-Commerce Website",
    image: "https://via.placeholder.com/400x250",
  },
  {
    id: 3,
    name: "Weather App",
    image: "https://via.placeholder.com/400x250",
  },
];

const ProjectSection = () => {
  return (
    <section className="project-section" id="projects">
      <h2 className="project-title">My Projects</h2>

      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <img src={project.image} alt={project.name} />
            <div className="project-overlay">
              <h3>{project.name}</h3>
              <button className="view-btn">View Project</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
