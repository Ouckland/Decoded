import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border px-[6vw] py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="label">Experience</p>
          <h2 className="display mt-5 text-[clamp(2.5rem,6vw,4.5rem)]">
            Personal products. Client work.
          </h2>
        </div>

        <div>
          <article className="border-y border-border py-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-lg font-medium">Full-stack developer</h3>
              <p className="label">Client project</p>
            </div>
            <a
              href="https://everestfreedomacademy.click"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Everest Freedom Academy
              <ArrowUpRight size={14} />
            </a>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              Contributed full-stack development to the academy platform, working across its
              learning experience, account workflows, and administrative features.
            </p>
          </article>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-muted-foreground">
            Alongside client work, I develop independent products—from developer-client
            collaboration in Between to statement processing in Naira Wrapped and visual document
            organization in Folio.
          </p>
        </div>
      </div>
    </section>
  );
}
