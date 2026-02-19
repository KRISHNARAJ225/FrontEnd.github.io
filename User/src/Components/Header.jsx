import React from "react";

function Header() {
  return (
    <header style={styles.header}>
      <h1>Hi , I Am Krishna Raj R</h1>
 <div className="skills-container">
          <div className="skill-card">About</div>
          <div className="skill-card">Skill</div>
          <div className="skill-card">Project</div>
          <div className="skill-card">Contact Us</div>
        </div>
    </header>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    background: "#222",
    color: "#f31dba",
  },
};

export default Header;


