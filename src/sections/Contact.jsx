import { ArrowUpRight } from "lucide-react";

const links = [
  {
    label: "Email",
    value: "koredeisele10@gmail.com",
    href: "mailto:koredeisele10@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/Ouckland",
    href: "https://github.com/Ouckland",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/koredeisele",
    href: "https://linkedin.com/in/koredeisele",
  },
  {
    label: "X",
    value: "@the_code_head",
    href: "https://x.com/the_code_head",
  },
];

function Contact() {
  return (
    <section id="contact" className="px-[6vw] py-28">
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">

        <p className="label">
          Contact
        </p>

        <div>
          <h2 className="display text-[clamp(2rem,6vw,4.5rem)]">
            Have something to build?
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Whether it's a product idea, a technical challenge, or a system
            that needs to be built, I'm always interested in creating useful
            things.
          </p>

          <a
            href="mailto:koredeisele10@gmail.com"
            className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-1 text-lg text-primary transition-colors hover:text-foreground"
          >
            koredeisele10@gmail.com
            <ArrowUpRight size={18} strokeWidth={1.4} />
          </a>


          <div className="mt-14 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between border-b border-border pb-3 text-sm transition-colors hover:text-primary"
              >
                <span className="label">
                  {link.label}
                </span>

                <span className="flex items-center gap-2 text-muted-foreground group-hover:text-primary">
                  {link.value}
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.3}
                  />
                </span>

              </a>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;