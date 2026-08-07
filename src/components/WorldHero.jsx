import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly, useRouter } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";

const GlobeScene = lazy(() => import("./world/GlobeScene"));

export default function WorldHero() {
  const router = useRouter();
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  function openProject(project) {
    setLeaving(true);
    setTimeout(() => {
      router.navigate({ to: "/projects/$slug", params: { slug: project.id } });
    }, 620);
  }

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />

      <AnimatePresence>
        {intro && (
          <motion.div
            key="intro"
            className="absolute inset-0 z-30 flex items-center justify-center bg-background px-6"
            exit={{ opacity: 0, filter: "blur(14px)" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h1
              className="display max-w-5xl text-center text-[clamp(2.6rem,9vw,7.5rem)]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Welcome to my world
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: intro ? 0 : leaving ? 0 : 1, scale: leaving ? 1.25 : 1 }}
        transition={{ duration: leaving ? 0.7 : 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <GlobeScene onSelect={openProject} onHover={setActive} />
          </Suspense>
        </ClientOnly>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-16 left-[6vw] z-20 max-w-md text-left"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: intro || leaving ? 0 : 1, y: intro ? 18 : 0 }}
        transition={{ duration: 1.4, delay: intro ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="label">Backend-focused full-stack developer</p>
        <h2 className="display mt-3 text-[clamp(2.2rem,6vw,4.6rem)]">Korede Isele</h2>
        <p className="mt-4 max-w-sm text-sm text-muted-foreground">
          I build digital products from idea to production. Orbiting below is
          everything I&rsquo;ve shipped &mdash; pick one and step inside.
        </p>
      </motion.div>

      <div className="pointer-events-none absolute right-[6vw] bottom-16 z-20 text-right">
        <AnimatePresence mode="wait">
          {active && !intro && (
            <motion.p
              key={active.id}
              className="label text-foreground"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              {active.tagline}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}