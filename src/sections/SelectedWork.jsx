import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import projects from "../data/projects";

function ProjectVisual({ project, compact = false }) {
  const image = project.images?.[0];

  if (image) {
    return (
      <Link
        to="/projects/$slug"
        params={{ slug: project.id }}
        aria-label={`Read the ${project.title} case study`}
        className={`group block overflow-hidden border border-border bg-card ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <img
          src={image}
          alt={`${project.title} project interface`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025]"
        />
      </Link>
    );
  }

  return (
    <figure
      className={`flex flex-col justify-between border border-border bg-card p-6 sm:p-8 ${
        compact ? "min-h-56" : "min-h-72"
      }`}
    >
      <figcaption className="label">
        {project.id === "folio" ? "Workspace model" : "Data flow"}
      </figcaption>
      <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
        {project.visualSteps.map((step, index) => (
          <li key={step} className="flex items-center gap-3">
            <span
              className={`text-sm ${
                index === project.visualSteps.length - 1 ? "text-primary" : "text-foreground"
              }`}
            >
              {step}
            </span>
            {index < project.visualSteps.length - 1 && (
              <ArrowUpRight size={13} aria-hidden="true" className="text-muted-foreground" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function FeaturedProject({ project, index, compact = false }) {
  return (
    <article
      className={`min-w-0 ${
        compact ? "border-t border-border pt-7" : "grid gap-8 md:grid-cols-2 md:gap-12"
      }`}
    >
      <ProjectVisual project={project} compact={compact} />

      <div className={compact ? "mt-6" : "flex flex-col justify-center"}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="label">{String(index).padStart(2, "0")}</span>
          <span className="label">{project.category}</span>
          {project.stage === "In Development" && (
            <span className="label border border-primary/40 px-2 py-1 text-primary">
              In Development
            </span>
          )}
        </div>

        <h3 className="display mt-5 text-4xl sm:text-5xl">
          <Link
            to="/projects/$slug"
            params={{ slug: project.id }}
            className="transition-colors hover:text-primary"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 text-base text-muted-foreground">{project.tagline}</p>
        <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, compact ? 4 : 5).map((technology) => (
            <span key={technology} className="label border border-border px-2.5 py-1.5">
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/projects/$slug"
            params={{ slug: project.id }}
            className="label inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            Read case study
            <ArrowDownRight size={14} />
          </Link>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              Live site
              <ArrowUpRight size={14} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              Source
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function SelectedWork() {
  const featured = projects.filter((project) => project.featured);
  const primary = featured.slice(0, 3);
  const supporting = featured.slice(3);
  const earlierWork = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="px-[6vw] py-24 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label">Selected work</p>
          <h2 className="display mt-5 max-w-3xl text-[clamp(2.5rem,7vw,5.5rem)]">
            Products built around real work.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-muted-foreground">
          A selection of personal products and client work, with the decisions behind each build.
        </p>
      </div>

      <div className="mt-14 space-y-16 border-t border-border pt-10">
        {primary[0] && <FeaturedProject project={primary[0]} index={1} />}

        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {primary.slice(1).map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index + 2} compact />
          ))}
        </div>
      </div>

      {supporting.length > 0 && (
        <div className="mt-20">
          <p className="label border-b border-border pb-4">More selected work</p>
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            {supporting.map((project, index) => (
              <FeaturedProject key={project.id} project={project} index={index + 4} compact />
            ))}
          </div>
        </div>
      )}

      {earlierWork.length > 0 && (
        <div className="mt-20 border-t border-border pt-6">
          <p className="label">Earlier work</p>
          <ul className="mt-5 divide-y divide-border">
            {earlierWork.map((project) => (
              <li key={project.id}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.id }}
                  className="group flex flex-wrap items-center justify-between gap-3 py-5"
                >
                  <span>
                    <span className="display text-2xl transition-colors group-hover:text-primary">
                      {project.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {project.tagline}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="label">{project.year}</span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
