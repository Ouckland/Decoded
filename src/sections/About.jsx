import profile from "../assets/profile.jpeg";

function About() {
  return (
    <section id="about" className="px-[6vw] py-28">
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <img
            src={profile}
            alt="Korede Isele"
            className="w-64 h-64 rounded-full object-cover object-center border border-border"
          />
        </div>

        <div className="max-w-2xl">
          <p className="label">About</p>

          <h2 className="display mt-6 text-[clamp(2rem,5vw,4rem)]">
            Backend thinking, product perspective.
          </h2>

          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            I’m a backend-focused software developer who enjoys making complicated workflows easier
            to understand and use. I care about the logic, data, and decisions that make a product
            dependable.
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            My projects range from statement-processing tools to collaboration and document
            workspaces. I work across the stack when a product needs it, while keeping the
            underlying systems clear and maintainable.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
