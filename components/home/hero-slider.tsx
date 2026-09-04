"use client"

import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { SupportedLocale } from "@/lib/domain/search"
import Image from "next/image"

interface HeroSliderProps {
  labels: {
    ctaPrimary: string
    ctaSecondary: string
    subtitle: string
    title: string
  }
  locale: SupportedLocale
}

export function HeroSlider({ labels, locale }: HeroSliderProps) {
  const isRtl = locale === "ar"

  return (
    <section
      className="relative h-screen min-h-[30rem] overflow-hidden bg-[#171310]"
      id="hero"
    >
      <div
        className="hero-scene absolute inset-0 h-full"
        aria-hidden="true"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/dolap-1.webp"
            alt=""
            fill
            priority
            className="object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
      </div>

      <div
        className={
          "pointer-events-none absolute inset-0 z-4 " +
          (isRtl
            ? "bg-linear-to-l from-black/55 via-black/12 to-transparent max-md:from-black/60 max-md:via-black/20"
            : "bg-linear-to-r from-black/55 via-black/12 to-transparent max-md:from-black/60 max-md:via-black/20")
        }
        aria-hidden="true"
      />

      <div className="pointer-events-none relative z-5 mx-auto flex h-full max-w-site items-center px-5 pt-21 lg:px-8">
        <div className="hero-copy max-w-150 text-start text-white">
          <h1 className="font-serif text-[clamp(2.7rem,5.4vw,5.2rem)] leading-[1.08] font-normal tracking-[-0.01em] text-white text-shadow-lg">
            {labels.title}
          </h1>
          <p className="mt-6 max-w-115 text-[clamp(.95rem,1.7vw,1.08rem)] leading-7 font-light text-white/80">
            {labels.subtitle}
          </p>
          <div className="pointer-events-auto mt-9 flex flex-wrap gap-4 max-md:flex-col max-md:items-start">
            <Button asChild size="lg" className="bg-primary hover:bg-secondary">
              <Link href="/products">
                {labels.ctaPrimary}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/80 bg-transparent text-white hover:border-white hover:bg-white/15 hover:text-white"
            >
              <Link href="#about">
                {labels.ctaSecondary}
                <ArrowDown className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
