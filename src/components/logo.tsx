import Image from "next/image"

interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 36, className = "" }: LogoProps) {
  return (
    <Image
      src="/images/lg1.png"
      alt="Kuru-Kuru logo"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      priority
    />
  )
}

export function LogoShowcase() {
  return (
    <section id="ourlogo" className="bg-[#f5ede0] py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-3">

        {/* left placeholder — fill with text later */}
        <div className="hidden md:block" />

        {/* center: big logo + tagline */}
        <div className="flex flex-col items-center gap-6 text-center">
          <Image
            src="/images/lg1.png"
            alt="Kuru-Kuru logo"
            width={400}
            height={400}
            className="h-auto w-64 object-contain sm:w-80 md:w-96"
            priority
          />
          
          <p className="max-w-xs text-center  text-2xl italic leading-relaxed text-foreground">
            <b>United in the Circle of Life: Reduce, Reuse, Recycle</b>
          </p>
        </div>

        {/* right placeholder — fill with text later */}
        <div className="hidden md:block" />

      </div>
    </section>
  )
}