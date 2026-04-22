import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="project-card">
        <h2>Project 1</h2>
        <p>Student Management System</p>
        <a href="https://github.com/yourusername/project1" target="_blank" rel="noreferrer">
          GitHub Link
        </a>
      </div>

      <div className="project-card">
        <h2>Project 2</h2>
        <p>HR Analytics Project</p>
        <a href="https://github.com/yourusername/project2" target="_blank" rel="noreferrer">
          GitHub Link
        </a>
      </div>
    </div>
  );
}

export default Projects;