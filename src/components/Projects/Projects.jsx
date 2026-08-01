import "./Projects.css";
import projects from "../../data/projects";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">

        <h2>Featured Projects</h2>

        <div className="project-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <div className="project-buttons">

             <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
             >
               GitHub
            </a>

              {
                project.demo ? (

                 <a
                 href={project.demo}
                 target="_blank"
                 rel="noreferrer"
                >
                 Live Demo
                </a>

                ) : (

                <span className="coming-soon">
                 Coming Soon
                </span>

      )
    }

               </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;