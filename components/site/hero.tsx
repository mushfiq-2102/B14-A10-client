import { Reveal } from "@/components/site/motion"
import { LinkButton } from "@/components/ui/link-button"

export function Hero() {
  return (
    <section className="bg-blush">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
        <Reveal>
          <p className="text-sm font-bold tracking-widest text-crimson uppercase">
            Every drop counts
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Give blood. Give someone another tomorrow.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-ink/70">
            LifeDrop connects voluntary blood donors with patients who need
            them, quickly and close to home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/sign-up" size="lg">
              Join as a donor
            </LinkButton>
            <LinkButton href="/search" size="lg" variant="outline">
              Search Donors
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto w-full max-w-md">
        <div aria-hidden="true">
          <svg viewBox="0 0 400 400" className="w-full">
            <circle cx="200" cy="200" r="190" fill="#F8D7DA" />
            <circle cx="200" cy="200" r="140" fill="#FDEEEE" />
            <path
              className="beat"
              d="M200 70 C200 70 110 175 110 245 C110 295 150 330 200 330 C250 330 290 295 290 245 C290 175 200 70 200 70 Z"
              fill="#B3122E"
            />
            <path
              d="M150 240 H180 L195 205 L215 275 L230 240 H255"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M150 110 C160 125 170 140 172 158"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
