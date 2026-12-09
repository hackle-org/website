"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { SplitFlapText, SplitFlapMuteToggle, SplitFlapAudioProvider } from "@/components/split-flap-text"
import { AnimatedNoise } from "@/components/animated-noise"
import { BitmapChevron } from "@/components/bitmap-chevron"
import { useLanguage } from "@/components/language-provider"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative isolate scroll-mt-24 min-h-screen flex items-center pl-6 md:pl-12 pr-6 md:pr-12">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/catedral-leon.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/100 via-black/80 to-black/50" />
      </div>

      <AnimatedNoise opacity={0.03} className="z-[1]" />

      {/* Left vertical labels */}
      <div className="absolute left-4 md:left-6 top-1/2 z-10 -translate-y-1/2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground -rotate-90 origin-left block whitespace-nowrap">
          HACKLE
        </span>
      </div>

      {/* Main content */}
      <div ref={contentRef} className="relative z-10 min-w-0 w-full flex-1">
        <SplitFlapAudioProvider>
          <div className="relative w-full min-w-0">
            <SplitFlapText text="HackLE 2027" speed={80} />
            <div className="mt-4 flex flex-col items-start gap-3">
              <SplitFlapMuteToggle />
              <div className="min-w-[14rem] border-l-2 border-accent py-1 pl-4">
                <p className="mt-1 font-[var(--font-bebas)] text-3xl uppercase leading-none tracking-wide text-foreground sm:text-4xl">
                  {t("Mayo de 2027")}
                </p>
              </div>
            </div>
          </div>
        </SplitFlapAudioProvider>

        <p className="mt-4 font-mono text-[15px] uppercase tracking-[0.3em] text-accent">
          {t("1ª Edición")}
        </p>

        <h2 className="font-[var(--font-bebas)] text-muted-foreground/60 text-[clamp(1rem,3vw,2rem)] mt-4 tracking-wide">
          {t("Un hackathon para imaginar y construir en equipo")}
        </h2>

        <p className="mt-12 max-w-md font-mono text-sm text-muted-foreground leading-relaxed">
          {t("Personas, ideas y tecnología se encuentran para explorar retos y convertirlos en prototipos. Ven con curiosidad: hay muchas formas de aportar.")}
        </p>

        <div className="mt-16 flex flex-wrap items-center gap-8">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 border border-foreground/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground hover:border-accent hover:text-accent transition-all duration-200"
          >
            <ScrambleTextOnHover text={t("Descubre el formato")} as="span" duration={0.6} />
            <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
          </a>
          <a
            href="#signals"
            className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            {t("Conoce el hackathon")}
          </a>
          <a
            href="/patrocinar"
            className="inline-flex items-center border border-accent/70 px-6 py-3 font-mono text-xs uppercase tracking-widest text-accent transition-colors duration-200 hover:bg-accent hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            {t("Patrocinar")}
          </a>
        </div>
      </div>

    </section>
  )
}
