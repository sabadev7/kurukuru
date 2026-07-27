import Image from "next/image"
import { PackageOpen, Clock, Map } from "lucide-react"

const steps = [
  {
    icon: PackageOpen,
    title: "Drop it off",
    body: "Leave a usable item on your nearest shelf. Snap a photo so neighbors can find it online.",
  },
  {
    icon: Map,
    title: "Find your shelf",
    body: "Every neighborhood has its own community closet. Discover the ones closest to you.",
  },
  {
    icon: Clock,
    title: "Take what you need",
    body: "Browse anytime. If something's there and you need it, it's yours — round and round.",
  },
]

export function Shelves() {
  return (
    <section id="shelves" className="bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent">
              Shelves
            </span>
            <h2 className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              A community closet on every corner.
            </h2>
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-background/70">
              Our shelves are real, physical spots stocked by people like you and those who live nearby. Think of them as a shared pantry for everything
              that isn&apos;t food — open, honest, and always restocking.
            </p>
          </div>

          <ol className="flex flex-col gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background/10 text-accent">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold">
                    <span className="text-accent">{`0${i + 1}. `}</span>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-background/70">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-background/15 shadow-xl">
            <Image
              src="/images/shelves.png"
              alt="A wooden community sharing shelf filled with donated books, mugs, tools and a plant"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
