import projects from "../data/projects";

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article className="project-card">

      {project.images?.length > 0 ? (
        <div className="project-card__images">
          {project.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${project.title} screenshot ${index + 1}`}
            />
          ))}
        </div>
      ) : (
        <div className="project-card__placeholder">
          No preview available
        </div>
      )}

      <div className="project-card__body">

        <div className="project-card__heading">
          <Icon size={22} strokeWidth={1.6} />
          <h3>{project.title}</h3>
        </div>

        <p className="project-card__description">
          {project.description}
        </p>

        ...
        
      </div>

    </article>
  );
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Five products, five real problems.</h2>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;