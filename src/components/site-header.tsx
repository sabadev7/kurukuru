"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"

const navItems = [
  { label: "Home", href: "#hub", blurb: "Home base for the whole exchange" },
  { label: "Our Mission", href: "#mission", blurb: "zero waste goal" },
  { label: "Logo", href: "#ourlogo", blurb: " Perpetual circle of life " },
  { label: "Treasures", href: "#treasures", blurb: "Free finds, full of value" },
  { label: "Shelves", href: "#shelves", blurb: "Your local community closet" },
  { label: "Kindness Wall", href: "#kindness", blurb: "Thank-yous, not star ratings" },
  { label: "Pledge", href: "#pledge", blurb: "Community Pledge" },
]

interface SiteHeaderProps {
  username?: string;
  onLogout?: () => void;
}

export function SiteHeader({ username, onLogout }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <a href="#hub" className="flex items-center gap-4.5">
          <Logo size={50} />
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">
            Kuru-Kuru
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
              <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 w-52 -translate-x-1/2 scale-95 rounded-xl border border-border bg-popover px-3 py-2 text-xs leading-relaxed text-muted-foreground opacity-0 shadow-lg transition-all duration-150 group-hover:scale-100 group-hover:opacity-100">
                {item.blurb}
              </span>
            </a>
          ))}
        </nav>

        {/* desktop: swaps based on login state */}
        <div className="hidden items-center gap-2 lg:flex">
          {username ? (
            <>
              <span className="text-sm font-medium text-foreground/80">
                Hi, {username} 👋
              </span>
               
               {/*  added Dashboard button */}
              <Button variant="ghost" className="rounded-full" asChild>
                <a href="/dashboard">Dashboard</a>
              </Button>




              <Button
                variant="ghost"
                className="rounded-full"
                onClick={onLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" className="rounded-full" asChild>
                <a href="/login">Sign in</a>
              </Button>
              <Button className="rounded-full" asChild>
                <a href="/signup">List an item</a>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full p-2 text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 transition-colors hover:bg-secondary"
              >
                <span className="block text-sm font-medium text-foreground">{item.label}</span>
                <span className="block text-xs text-muted-foreground">{item.blurb}</span>
              </a>
            ))}

            {/* mobile: swaps based on login state */}
            <div className="mt-2 flex flex-col gap-2">
              {username ? (
                <>
                  <span className="px-1 text-sm font-medium text-foreground/80">
                    Hi, {username} 👋
                  </span>
                   
                  {/*  Dashboard button for mobile */}
                  <Button variant="outline" className="rounded-full" asChild>
                    <a href="/dashboard">Dashboard</a>
                  </Button> 


                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={onLogout}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" className="rounded-full" asChild>
                    <a href="/login">Sign in</a>
                  </Button>
                  <Button className="rounded-full" asChild>
                    <a href="/signup">List an item</a>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
