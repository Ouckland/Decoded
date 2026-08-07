
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import WorldHero from "../components/WorldHero";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import projects from "../data/projects";
import About from "../sections/About";
import Contact from "../sections/Contact";


const title = "Korede Isele — Backend-focused full-stack developer";
const description =
  "Welcome to my world: an interactive universe of the products Korede Isele has built, from student housing platforms to commerce and recruitment systems.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteNav />
      <main>
        <WorldHero />

        <section id="work" className="px-[6vw] py-28">
          <p className="label">Selected work</p>
          <div className="mt-10 border-t border-border">
            {projects.map((project, i) => {
              const Icon = project.icon;
              return (
                <Link
                  key={project.id}
                  to="/projects/$slug"
                  params={{ slug: project.id }}
                  className="group flex flex-col gap-4 border-b border-border py-8 md:flex-row md:items-center md:gap-10"
                >
                  <span className="label w-10 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                    <Icon size={18} strokeWidth={1.4} />
                  </span>
                  <span className="flex-1">
                    <span className="display block text-[clamp(1.8rem,4vw,3rem)] transition-colors group-hover:text-primary">
                      {project.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm text-muted-foreground">
                      {project.tagline}
                    </span>
                  </span>
                  <span className="label hidden shrink-0 md:block">{project.year}</span>
                  <ArrowUpRight
                    size={22}
                    strokeWidth={1.2}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        <About />

        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
