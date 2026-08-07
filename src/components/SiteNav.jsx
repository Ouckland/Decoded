import { Link } from "@tanstack/react-router";

export default function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-[6vw] py-6 mix-blend-difference">
      <Link to="/" className="label text-foreground">
        Korede Isele
      </Link>
      <nav className="flex gap-7">
        <Link to="/" hash="work" className="label hover:text-foreground">
          Work
        </Link>
        <Link to="/" hash="about" className="label hover:text-foreground">
          About
        </Link>
        <Link to="/" hash="contact" className="label hover:text-foreground">
          Contact
        </Link>
      </nav>
    </header>
  );
}

/* This is a JSX comment */