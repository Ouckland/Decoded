import { lazy, Suspense, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ClientOnly, useRouter } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

const GlobeScene = lazy(() => import("./world/GlobeScene"));

export default function WorldHero() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(null);
  const [leaving, setLeaving] = useState(false);

  function openProject(project) {
    setLeaving(true);
    setTimeout(
      () => {
        router.navigate({ to: "/projects/$slug", params: { slug: project.id } });
      },
      reduceMotion ? 0 : 420,
    );
  }

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 opacity-30" />

      <motion.div
        className="absolute right-[-5%] top-6 z-0 h-[26svh] w-[94%] md:inset-y-0 md:right-0 md:h-full md:w-[64%]"
        initial={false}
        animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.08 : 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <GlobeScene onSelect={openProject} onHover={setActive} />
          </Suspense>
        </ClientOnly>
      </motion.div>

      <div className="relative z-10 flex min-h-[110svh] items-end px-[6vw] pb-8 pt-28 max-[359px]:min-h-[120svh] max-[359px]:pt-[38svh] sm:pb-14 md:min-h-[100svh] md:items-center md:pb-0">
        <motion.div
          className="max-w-2xl md:w-[48%]"
          initial={false}
          animate={{ opacity: leaving ? 0 : 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.2 }}
        >
          <p className="label text-primary">Backend-focused software developer</p>
          <h1 className="display mt-5 text-[clamp(3.2rem,8vw,6.8rem)]">
            I build the systems behind useful products.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            I turn real problems into practical software—working across application logic, data, and
            product workflows, with a focus on dependable backend systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-3 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore selected work
              <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 border border-border px-5 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="https://github.com/Ouckland"
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
            >
              GitHub
              <ArrowUpRight size={12} />
            </a>
            <a
              href="https://linkedin.com/in/koredeisele"
              target="_blank"
              rel="noreferrer"
              className="label inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
            >
              LinkedIn
              <ArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-7 right-[6vw] z-10 max-w-xs text-right md:bottom-10">
        {active && (
          <motion.p
            key={active.id}
            className="label text-foreground"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {active.tagline}
          </motion.p>
        )}
      </div>
    </section>
  );
}
