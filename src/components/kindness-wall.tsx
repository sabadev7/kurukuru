import { Quote } from "lucide-react"

const notes = [
  {
    message:
      "The reading lamp lights up my study every night now. Thank you,  — it found the perfect desk.",
    from: "S.kaur",
    to: "m.jain",
    accent: "bg-primary/10",
  },
  {
    message:
      "I taught my daughter to fix her bike with the tool kit you left. A gift that keeps teaching.",
    from: "Khan",
    to: "Adil",
    accent: "bg-accent/15",
  },
  {
    message:
      "Those novels got me through a long winter. I've already added three of my own to the shelf.",
    from: "Aditya",
    to: "Molly",
    accent: "bg-secondary",
  },
  {
    message:
      "The monstera has a new leaf already. It feels like a little piece of the neighborhood is growing in my kitchen.",
    from: "DrAsad",
    to: "rainInwinter",
    accent: "bg-primary/10",
  },
  {
    message:
      "Found a kettle exactly when ours broke. Small thing, huge difference. This is what community feels like.",
    from: "fun",
    to: "a kind stranger",
    accent: "bg-accent/15",
  },
]

export function KindnessWall() {
  return (
    <section id="kindness" className="py-20 md:py-28  bg-[#f5ede0] ">
      <div className="mx-auto max-w-7xl px-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Kindness Wall
          </span>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
            We collect thank-you notes not star ratings.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            There are no reviews here — only gratitude. This is where neighbors
            tell each other what a shared treasure came to mean.
          </p>
        </div>

        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {notes.map((note, i) => (
            <figure
              key={i}
              className={`break-inside-avoid rounded-2xl border border-border p-6 ${note.accent}`}
            >
              <Quote className="h-6 w-6 text-primary" aria-hidden="true" />
              <blockquote className="mt-3 text-pretty text-base leading-relaxed text-foreground">
                {note.message}
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{note.from}</span> to{" "}
                {note.to}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
