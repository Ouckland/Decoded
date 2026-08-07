import projects from "../data/projects";

function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <article id={project.id} className="project-card">
      <div className="project-card__frame">
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} />
        ) : (
          <div className="project-card__placeholder">
            <Icon size={32} strokeWidth={1.4} />
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__heading">
          <Icon size={22} strokeWidth={1.6} />
          <h3>{project.title}</h3>
        </div>

        <p className="project-card__description">{project.description}</p>

        <div className="project-card__block">
          <h4>Problem</h4>
          <p>{project.problem}</p>
        </div>

        <div className="project-card__block">
          <h4>Solution</h4>
          <p>{project.solution}</p>
        </div>

        <div className="project-card__block">
          <h4>Features</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="stack">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-card__links">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noreferrer">
              Live site ↗
            </a>
          ) : (
            <span className="project-card__pending">Live link coming soon</span>
          )}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          ) : null}
        </div>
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