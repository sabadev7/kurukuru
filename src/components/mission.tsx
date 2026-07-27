import Image from "next/image"
import { Heart, Leaf, Users } from "lucide-react"

const pillars = [
  {
    icon: Heart,
    title: "Connection over transaction",
    body: "Every handoff is a small act of trust between neighbors. We value the relationship more than the item.",
  },
  {
    icon: Leaf,
    title: "Sustainability in motion",
    body: "Keeping goods circulating means fewer things in landfills and more life squeezed out of what we already own.",
  },
  {
    icon: Users,
    title: "Built for the block",
    body: "Hyper-local by design. The shelf around your corner is run by people who live right beside you.",
  },
]

export function Mission() {
  return (
    
     <section id="mission" className="bg-[#431609b5] py-20 md:py-28"> 
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-square overflow-hidden rounded-[2rem]  border-border shadow-lg">
            <Image
              src="/images/mission.png"
              alt="Hands of many neighbors reaching toward shared household objects on a linen background"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="font-semibold uppercase tracking-widest text-primary" style={{ fontSize: '10px' }}>
              Our Mission
            </span>
            <h2 className="text-balance font-serif font-semibold leading-tight tracking-tight text-foreground" style={{ fontSize: '36px' }}>
              &quot;Everything here has a story and value, and we are passing that value to you to keep the community strong.&quot;
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-white">
              Inspired by Japan&apos;s kuru-kuru sharing plazas, we built a place
              where usable goods never sit idle. When you pass something on,
              someone else passes something on too — and the cycle of help
              simply never stops.
            </p>
          </div>

          <ul className="flex flex-col gap-6">
            {pillars.map((pillar) => (
              <li key={pillar.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <pillar.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-black">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-stone-300">{pillar.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
