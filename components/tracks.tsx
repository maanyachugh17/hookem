const tracks = [
  {
    title: 'Agents',
    body: 'Tools that plan steps, call APIs, and complete a task with less manual work.',
  },
  {
    title: 'Vision',
    body: 'Projects that use cameras or images, such as accessibility tools or campus mapping.',
  },
  {
    title: 'Language',
    body: 'Chat, search, and writing tools built on language models and a dataset you choose.',
  },
  {
    title: 'Impact',
    body: 'Machine learning projects for health, climate, or education.',
  },
]

export function Tracks() {
  return (
    <section id="tracks" className="scroll-mt-8 border-t border-border px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto flex max-w-5xl flex-col gap-16">
        <h2 className="max-w-3xl text-balance text-3xl leading-tight tracking-tight md:text-5xl">
          Pick a <span className="font-serif italic text-primary">track</span>, or combine more than one.
        </h2>

        <ul className="grid gap-10 sm:grid-cols-2 md:gap-12">
          {tracks.map((track) => (
            <li key={track.title} className="flex flex-col gap-3 border-t border-border pt-6">
              <h3 className="font-serif text-2xl italic">{track.title}</h3>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{track.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
