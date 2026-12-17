import { createFileRoute } from "@tanstack/react-router";
import WorldHero from "../components/WorldHero";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import About from "../sections/About";
import Contact from "../sections/Contact";
import Activity from "../sections/Activity";
import Experience from "../sections/Experience";
import SelectedWork from "../sections/SelectedWork";
import Skills from "../sections/Skills";

const title = "Korede Isele — Backend-focused Software Developer";
const description =
  "Korede Isele builds practical software products, backend systems, and data-driven workflows.";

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
        <SelectedWork />
        <Activity />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
