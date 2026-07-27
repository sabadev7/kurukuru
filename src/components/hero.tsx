import Image from "next/image"
import { ArrowRight, Recycle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="hub" className="relative overflow-hidden bg-[#f5ede0]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2" style={{ paddingTop: '103px' }}>
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
            <Recycle className="h-4 w-4 text-primary" aria-hidden="true" />
            Bring one, take one — Cycle that never ends
          </span>

          <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-black md:text-6xl lg:text-7xl" style={{ fontFamily: 'var(--font-work-sans), sans-serif' }}>
            &quot;Nothing goes to waste until we forget to share it&quot;
          </h1>

          <p className="max-w-md text-pretty text-lg leading-relaxed" style={{ color: '#a62727' }}>
            Kuru-Kuru Shop is a hyper-local exchange where neighbours give away
            the things they no longer need, and others claim them for free.
            Every book, tool, phone and old laptop &amp; novel gets a second life.
          </p>

        
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/browse">
            <Button size="lg" className="rounded-full">
              Browse treasures
              <ArrowRight className="h-4 w-4" />
            </Button>
              </a>
            <a href="/list-item">
            <Button size="lg" variant="outline" className="rounded-full">
              Give something away
            </Button>
              </a>
          </div>

          <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
            {[
              { value: "0+", label: "Items rehomed" },
              { value: "0+", label: "Neighborhood shelves" },
              { value: "100%", label: "Free, always" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-serif text-2xl font-semibold text-foreground">{stat.value}</dt>
                <dd className="text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-xl">
            <Image
              src="/images/hero-exchange1.png"
              alt="Two neighbors exchanging a box of household items on a sunny doorstep"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden max-w-[220px] border border-border bg-card px-[34px] py-4 shadow-lg sm:block" style={{ borderRadius: '65px', paddingRight: '26px' }}>
            <p className="text-base font-bold text-foreground" style={{ fontFamily: 'var(--font-raleway), sans-serif', fontStyle: 'italic' }}>
              &apos;Reduce , Reuse &amp; Recycle&apos;
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Kuru-kuru (くるくる) — the circle of life , never
              stopping.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
