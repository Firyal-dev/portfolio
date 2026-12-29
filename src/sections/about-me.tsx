const SKILLS = [
  { title: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Laravel", "Go", "Socket.io"] },
  { title: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
];

export default function AboutMe() {
  return (
    <section id="about-me">
      <div className="wrap grid gap-16 py-24 md:grid-cols-2 md:py-32">
        <div>
          <h2 className="display text-4xl sm:text-6xl">About</h2>
          <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m Firyal, a web developer from Indonesia. I enjoy turning
              an idea into something people can use, from the interface to the
              data behind it.
            </p>
            <p>
              Right now I&apos;m strengthening my fundamentals: maintainable
              components, practical APIs, and shipping better products.
            </p>
          </div>
        </div>

        <dl className="grid content-end gap-10 sm:grid-cols-3">
          {SKILLS.map((group) => (
            <div key={group.title}>
              <dt className="text-lg font-bold">{group.title}</dt>
              {group.items.map((item) => (
                <dd key={item} className="mt-2 text-lg text-muted-foreground">
                  {item}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
