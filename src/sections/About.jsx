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
            I build digital products.
          </h2>

          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            I'm a backend-focused full-stack developer who enjoys turning
            ideas into products that solve real problems.
          </p>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            From student accommodation platforms to learning systems and
            commerce tools, I focus on building reliable systems behind
            experiences people use every day.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;