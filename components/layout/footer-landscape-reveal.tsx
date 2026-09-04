"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function FooterLandscapeReveal() {
  const revealRef = useRef<HTMLDivElement>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const element = revealRef.current
    if (!element) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry?.isIntersecting) return
        setIsRevealed(true)
        observer.disconnect()
      },
      { threshold: 0.15 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={revealRef}
      className="footer-landscape-reveal relative h-[180px] w-full overflow-hidden sm:h-[260px] lg:h-[300px]"
      data-revealed={isRevealed || undefined}
    >
      <Image
        src="/images/footer-landscape.webp"
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-card to-transparent sm:h-20"
      />
    </div>
  )
}
