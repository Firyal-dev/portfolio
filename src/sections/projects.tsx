import { FEATURED, PROJECTS } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap pt-24 pb-12 md:pt-32">
        <h2 className="display text-4xl sm:text-6xl">Projects</h2>
      </div>

      <article>
        <div className="relative grid md:grid-cols-2">
          <div className="debate-side bg-muted text-foreground md:items-end md:text-right">
            <p className="display text-6xl sm:text-8xl lg:text-9xl">Pro</p>
            <p className="max-w-xs text-lg">
              Takes your side and defends it, whatever you said.
            </p>
          </div>
          <div className="debate-side bg-foreground text-background">
            <p className="display text-6xl sm:text-8xl lg:text-9xl">Cons</p>
            <p className="max-w-xs text-lg">
              Has one job: take your opinion apart.
            </p>
          </div>
          <p className="debate-judge">
            <strong className="font-bold">Moderator</strong> reads it all and
            names a winner
          </p>
        </div>

        <div className="wrap grid gap-6 py-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="display text-3xl sm:text-4xl">{FEATURED.name}</h3>
            <p className="mt-3 text-muted-foreground">
              {FEATURED.stack.join(", ")}
            </p>
          </div>
          <div>
            <p className="max-w-prose text-lg leading-relaxed">
              {FEATURED.description}
            </p>
            <a
              href={FEATURED.href}
              target="_blank"
              rel="noreferrer"
              className="btn btn-solid mt-6"
            >
              View AI Debate on GitHub
            </a>
          </div>
        </div>
      </article>

      <ul className="pb-16 md:pb-24">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="project-row"
            >
              <span className="wrap grid gap-3 py-8 md:grid-cols-2 md:gap-16">
                <span className="display text-2xl sm:text-3xl">
                  {project.name}
                </span>
                <span>
                  <span className="block max-w-prose text-lg leading-relaxed">
                    {project.description}
                  </span>
                  <span className="mt-2 block opacity-70">
                    {project.stack.join(", ")}, {project.year}
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
