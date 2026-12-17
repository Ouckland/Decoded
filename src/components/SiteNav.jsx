import { Link } from "@tanstack/react-router";

export default function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-[5vw] py-5 mix-blend-difference sm:px-[6vw] sm:py-6">
      <Link to="/" className="label text-foreground">
        Korede Isele
      </Link>
      <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-5 lg:gap-7">
        <Link to="/" hash="work" className="label text-[9px] hover:text-foreground sm:text-[11px]">
          Work
        </Link>
        <Link
          to="/"
          hash="skills"
          className="label hidden text-[11px] hover:text-foreground sm:block"
        >
          Skills
        </Link>
        <Link
          to="/"
          hash="about"
          className="label hidden text-[9px] hover:text-foreground min-[390px]:block sm:text-[11px]"
        >
          About
        </Link>
        <Link
          to="/"
          hash="contact"
          className="label text-[9px] hover:text-foreground sm:text-[11px]"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}

/* This is a JSX comment */
