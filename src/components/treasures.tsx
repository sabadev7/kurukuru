import Image from "next/image"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const treasures = [
  {
    name: "A Stack of Well-Loved Novels",
    giver: "rao, chandigarh-sec14",
    distance: "0.3 mi away",
    image: "/images/item-books.png",
    tag: "Books",
  },
  {
    name: "Brass Reading Lamp",
    giver: "khan, Garden Quarter",
    distance: "0.7 mi away",
    image: "/images/item-lamp.png",
    tag: "Home",
  },
  {
    name: "Starter Tool Kit",
    giver: "siri, M.G Road",
    distance: "1.1 mi away",
    image: "/images/item-tools.png",
    tag: "Tools",
  },
  {
    name: "Alovera Plant",
    giver: "Sahil, Marine Drive",
    distance: "0.5 mi away",
    image: "/images/item-plant1.png",
    tag: "Green",
  },
]

export function Treasures() {
  return (
    <section id="treasures" className="py-20 md:py-28  bg-[#f5ede0] ">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Treasures
            </span>
            <h2 className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Free, but never worthless.
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              These are gifts waiting for their next chapter. Claim what speaks
              to you — no cost, just a thank-you to the neighbor who shared it.
            </p>
          </div>

          <a href="/browse">
          <Button variant="outline" className="w-fit rounded-full">
            View all treasures
          </Button>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {treasures.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground">
                  {item.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
                  {item.name}
                </h3>
                <div className="mt-auto flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  {item.distance}
                </div>
                <p className="text-sm text-muted-foreground">Shared by {item.giver}</p>
                <Button className="mt-2 w-full rounded-full">Claim this</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
