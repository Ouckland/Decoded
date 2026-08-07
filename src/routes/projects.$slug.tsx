import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import SiteFooter from "../components/SiteFooter";
import projects from "../data/projects";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.slug);
    if (!project) throw notFound();
    return { slug: project.id, title: project.title, blurb: project.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = `${loaderData.title} — Korede Isele`;
    const d = loaderData.blurb;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = projects.find((p) => p.id === slug)!;
  const Icon = project.icon;

  return (
    <>
      <main className="px-[6vw] pt-28 pb-24">
        <Link to="/" className="label inline-flex items-center gap-2 hover:text-foreground">
          <ArrowLeft size={14} strokeWidth={1.5} /> Back to the world
        </Link>

        <header className="mt-14 border-b border-border pb-14">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-primary">
              <Icon size={20} strokeWidth={1.4} />
            </span>
            <span className="label">
              {project.year} · {project.role}
            </span>
          </div>
          <h1 className="display mt-8 text-[clamp(2.6rem,9vw,7rem)]">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex items-center gap-2 border border-primary px-5 py-3 text-primary"
              >
                Live site <ArrowUpRight size={14} strokeWidth={1.6} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex items-center gap-2 border border-border px-5 py-3 hover:text-foreground"
              >
                <Github size={14} strokeWidth={1.6} /> Source
              </a>
            )}
          </div>
        </header>

        <section className="grid gap-14 border-b border-border py-16 md:grid-cols-2">
          <div>
            <p className="label">Problem</p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="label">Solution</p>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              {project.solution}
            </p>
          </div>
        </section>

        <section className="grid gap-14 border-b border-border py-16 md:grid-cols-[1fr_2fr]">
          <p className="label">Features</p>
          <ul className="grid gap-px">
            {project.features.map((feature: string) => (
              <li key={feature} className="border-t border-border py-4 text-base">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-14 border-b border-border py-16 md:grid-cols-[1fr_2fr]">
          <p className="label">Technology</p>
          <ul className="flex flex-wrap gap-3">
            {project.technologies.map((tech: string) => (
              <li key={tech} className="label border border-border px-4 py-2">
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section className="py-16">
          <p className="label">Screens</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[0, 1].map((i) =>
              project.image ? (
                <img
                  key={i}
                  src={project.image}
                  alt={`${project.title} interface`}
                  loading="lazy"
                  className="w-full rounded border border-border object-cover"
                />
              ) : (
                <div
                  key={i}
                  className="grain flex aspect-[16/10] items-center justify-center rounded border border-border bg-card"
                >
                  <span className="label">Screenshot coming soon</span>
                </div>
              ),
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}