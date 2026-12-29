const EXPERIENCES = [
  {
    role: "Frontend",
    period: "January to March 2026",
    responsibilities: [
      "Improved search visibility with page metadata and Open Graph images.",
      "Built responsive layouts with Tailwind CSS.",
      "Integrated npm libraries to make pages more interactive.",
      "Connected the interface to REST APIs.",
    ],
  },
  {
    role: "Backend",
    period: "August to October 2025",
    responsibilities: [
      "Designed and normalized database structures.",
      "Built APIs to manage application data.",
      "Optimized Laravel queries with indexing.",
      "Set up access rights for each user role.",
    ],
  },
];

export default function Experiences() {
  return (
    <section id="experience" className="bg-muted">
      <div className="wrap py-24 md:py-32">
        <h2 className="display text-4xl sm:text-6xl">Experience</h2>
        <p className="mt-6 max-w-prose text-lg leading-relaxed">
          Two on-site internships at Dinas Komunikasi dan Informatika Kota
          Bogor, the city&apos;s communications and informatics office.
        </p>

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-16">
          {EXPERIENCES.map((item) => (
            <article key={item.role}>
              <h3 className="display text-2xl sm:text-3xl">{item.role}</h3>
              <p className="mt-2 text-muted-foreground">{item.period}</p>
              <ul className="mt-6 max-w-prose list-[square] space-y-3 pl-5 text-lg leading-relaxed">
                {item.responsibilities.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
