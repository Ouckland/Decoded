import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Github, X } from "lucide-react";
import { useEffect, useState } from "react";

import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";
import projects from "../data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.id === params.slug);
    if (!project) throw notFound();

    return {
      slug: project.id,
      title: project.title,
      description: project.description,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
      };
    }

    const title = `${loaderData.title} — Korede Isele`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = projects.find((item) => item.id === slug);
  if (!project) throw notFound();

  const Icon = project.icon;
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const images = project.images ?? [];
  const workflow = project.workflow ?? [];

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedImage(null);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <SiteNav />
      <main className="px-[6vw] pb-16 pt-24 sm:pt-28">
        <a
          href="/#work"
          className="label inline-flex items-center gap-2 transition-colors hover:text-primary"
        >
          <span aria-hidden="true">←</span> Selected work
        </a>

        <header className="mt-12 border-b border-border pb-12 sm:mt-16 sm:pb-16">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary">
              <Icon size={20} strokeWidth={1.4} />
            </span>
            <span className="label">{project.category}</span>
            {project.year && <span className="label">{project.year}</span>}
            <span className={`label ${project.stage === "In Development" ? "text-primary" : ""}`}>
              {project.stage}
            </span>
          </div>

          <h1 className="display mt-8 text-[clamp(3rem,10vw,8rem)]">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-muted-foreground">
            {project.tagline}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex items-center gap-2 border border-primary px-4 py-3 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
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
                className="label inline-flex items-center gap-2 border border-border px-4 py-3 transition-colors hover:border-foreground hover:text-foreground"
              >
                <Github size={14} />
                Source
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </header>

        {images.length > 0 && (
          <section aria-label={`${project.title} screenshots`} className="py-10 sm:py-14">
            <div className="grid gap-5 md:grid-cols-2">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Expand ${project.title} screenshot ${index + 1}`}
                  className="group cursor-zoom-in overflow-hidden border border-border bg-card"
                >
                  <img
                    src={image}
                    alt={`${project.title} interface screenshot ${index + 1}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="grid gap-10 border-y border-border py-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="label">The problem</p>
            <p className="mt-5 text-base leading-7 text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <p className="label">My role & contribution</p>
            <p className="mt-3 text-lg">{project.role}</p>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {project.contribution ?? project.solution}
            </p>
          </div>
        </section>

        <section className="grid gap-8 border-b border-border py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="label">Approach & architecture</p>
          <div>
            <p className="text-base leading-7 text-muted-foreground">
              {project.architecture ?? project.solution}
            </p>
            {workflow.length > 0 && (
              <div className="mt-8">
                <p className="label">Product workflow</p>
                <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-3">
                  {workflow.map((step, index) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="text-sm">{step}</span>
                      {index < workflow.length - 1 && (
                        <ArrowUpRight size={13} aria-hidden="true" className="text-primary" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-8 border-b border-border py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="label">Implemented work</p>
          <ul className="divide-y divide-border border-t border-border">
            {project.features.map((feature) => (
              <li key={feature} className="py-4 text-base leading-7">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        {project.engineeringNotes?.length > 0 && (
          <section className="grid gap-8 border-b border-border py-12 md:grid-cols-[1fr_2fr] md:gap-16">
            <p className="label">Engineering notes</p>
            <ul className="space-y-4">
              {project.engineeringNotes.map((note) => (
                <li
                  key={note}
                  className="border-l border-primary/60 pl-5 text-sm leading-7 text-muted-foreground"
                >
                  {note}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="grid gap-8 py-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <p className="label">Technology</p>
          <ul className="flex flex-wrap gap-2.5">
            {project.technologies.map((technology) => (
              <li key={technology} className="label border border-border px-3 py-2">
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </main>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Expanded ${project.title} screenshot`}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-5 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close screenshot"
            className="absolute right-5 top-5 text-white sm:right-8 sm:top-8"
            onClick={() => setSelectedImage(null)}
          >
            <X size={28} />
          </button>
          <img
            src={selectedImage}
            alt={`Expanded ${project.title} interface screenshot`}
            className="max-h-[88svh] max-w-[94vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}

      <SiteFooter />
    </>
  );
}
