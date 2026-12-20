const pillars = [
  {
    title: 'Hack',
    body: 'Build a weekend project in agents, vision, language, or applied machine learning.',
  },
  {
    title: 'Learn',
    body: 'Workshops and mentors are available during the event, including for first-time hackers.',
  },
  {
    title: 'Connect',
    body: 'Meet other students at UT Austin and work on a team.',
  },
]

export function About() {
  return (
    <section id="about" className="border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto flex max-w-5xl flex-col gap-20">
        <p className="max-w-3xl text-balance text-3xl leading-tight tracking-tight md:text-5xl">
          We run an AI{' '}
          <span className="font-serif italic text-accent">hackathon</span> at UT Austin for students who want to build a project.
        </p>

        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="flex flex-col gap-3">
              <h2 className="font-serif text-2xl italic">{pillar.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
