const skillGroups = [
  {
    title: "Backend development",
    skills: ["Python", "Django", "Application workflows", "Server-side validation"],
  },
  {
    title: "Databases & data",
    skills: [
      "PostgreSQL",
      "SQLite",
      "Relational data modelling",
      "Statement parsing & normalization",
    ],
  },
  {
    title: "Frontend development",
    skills: ["Django templates", "HTML & CSS", "Vanilla JavaScript", "Tailwind CSS"],
  },
  {
    title: "Tools & workflow",
    skills: ["Git & GitHub", "Render", "Vercel", "Cloudinary", "S3-compatible storage"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border px-[6vw] py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <p className="label">Technical skills</p>
          <h2 className="display mt-5 text-[clamp(2.5rem,6vw,4.5rem)]">
            Tools for building the whole thing.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            Technologies represented in my projects. This list reflects what I have used, not a
            claim of equal experience or expertise in each one.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-4 py-6 sm:grid-cols-[minmax(10rem,1fr)_2fr] sm:gap-8"
            >
              <h3 className="label pt-1">{group.title}</h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-3">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
