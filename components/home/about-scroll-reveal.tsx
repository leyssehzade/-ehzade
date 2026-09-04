"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { useEffect, useRef } from "react"

import { Container } from "@/components/shared/container"

type AboutScrollRevealProps = {
  title: string
  paragraphs: [string, string, string]
}

export function AboutScrollReveal({ title, paragraphs }: AboutScrollRevealProps) {
  const wordsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wordsElement = wordsRef.current
    if (!wordsElement) return

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".word")

      gsap.to(words, {
        color: "#fff",
        opacity: 1,
        ease: "none",
        stagger: 0.035,
        scrollTrigger: {
          trigger: wordsElement,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, wordsElement)

    return () => context.revert()
  }, [])

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-24 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <Image
        src="/images/hakkimizda.webp"
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/20 sm:from-black/80 sm:via-black/55 sm:to-black/18"
      />
      <Container className="relative flex min-h-[620px] items-center py-16 sm:min-h-[760px] sm:py-20">
        <div className="max-w-[46rem]">
          <p className="text-xs font-semibold tracking-[0.24em] text-accent uppercase">
            ŞEHZADE
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-serif text-3xl leading-tight font-semibold text-white sm:mt-4 sm:text-5xl"
          >
            {title}
          </h2>
          <div
            className="mt-5 h-px w-18 bg-accent sm:mt-7"
            aria-hidden="true"
          />
          <div
            ref={wordsRef}
            className="mt-6 max-w-[42rem] space-y-4 text-[0.98rem] leading-7 sm:mt-8 sm:space-y-5 sm:text-base sm:leading-8"
          >
            {paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>
                {paragraph.split(/\s+/).map((word, wordIndex, words) => (
                  <span key={`${word}-${wordIndex}`}>
                    <span
                      className="word about-scroll-word inline-block"
                      style={{ color: "#4a463f", opacity: 0.4 }}
                    >
                      {word}
                    </span>
                    {wordIndex < words.length - 1 ? " " : null}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
