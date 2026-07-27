import { RefreshCw, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const footerLinks = [
  {
    heading: "Explore",
    links: [
      { label: "The Hub", href: "/#hub" },
      { label: "Treasures", href: "/#treasures" },
      { label: "Shelves", href: "/#shelves" },
      { label: "Kindness Wall", href: "/#kindness" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Our Mission", href: "/#mission" },
      { label: "Start a shelf", href: "/find-shelf" },
      { label: "Volunteer", href: "#" },
      { label: "Guidelines", href: "/guidelines" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "How it works", href: "#" },
      { label: "Safety", href: "#" },
      { label: "Contact", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#f5ede0]">
      <div className="mx-auto max-w-7xl px-6">

        {/* CTA block */}
        <div className="rounded-[2rem] bg-primary px-8 py-14 text-center text-primary-foreground md:px-16 md:py-20">
          <h2 className="mx-auto max-w-2xl text-balance font-serif text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Got something gathering dust? Let it spin back into someone&apos;s life.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80">
            Join your neighbors and keep the cycle of kindness going round and round.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            
            <a href="/list-item">
            <Button size="lg" variant="secondary" className="rounded-full">
              List your first item
              <ArrowRight className="h-4 w-4" />
            </Button>
            </a>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="/find-shelf">Find a shelf nearby</a>
            </Button>
          </div>
        </div>

        {/* links grid */}
        <div className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">

          {/* brand column */}
          <div className="flex flex-col gap-3">
            <a href="/#hub" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <RefreshCw className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
                Kuru-Kuru
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A hyper-local item exchange built on trust. Bring one, take one —
              nothing goes to waste.
            </p>
          </div>

          {/* link columns */}
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">{col.heading}</h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                       href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Kuru-Kuru Shop. Lets build together a sustainable cycle of exchange with lots of love.</p>
          <p className="flex items-center gap-2">
            <span>くるくる</span>
            <span aria-hidden="true">·</span>
            <span>Made for everyone</span>
          </p>
        </div>

      </div>
    </footer>
  )
}