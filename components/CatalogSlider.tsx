"use client"

import Image, { type StaticImageData } from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion, type PanInfo } from "framer-motion"
import { useCallback, useEffect, useRef, useState } from "react"

export interface CatalogSliderItem {
  alt: string
  href: string
  id: string | number
  image: StaticImageData | string
  label: string
}

interface CatalogSliderProps {
  catalogs: CatalogSliderItem[]
}

interface CatalogGeometry {
  cardHeight: number
  cardWidth: number
  spacingX: number
}

const AUTOPLAY_INTERVAL = 1000
const RESUME_DELAY = 2000

function getGeometry(viewportWidth: number): CatalogGeometry {
  const scale =
    viewportWidth < 480
      ? 0.55
      : viewportWidth < 768
        ? 0.75
        : viewportWidth < 1024
          ? 0.9
          : 1
  return {
    cardHeight: 340 * scale,
    cardWidth: 240 * scale,
    spacingX: 190 * scale,
  }
}

/** A responsive horizontal catalog carousel that preserves drag and external-link behavior. */
export function CatalogSlider({ catalogs }: CatalogSliderProps) {
  const resumeTimerRef = useRef<number | null>(null)
  const dragDistanceRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [geometry, setGeometry] = useState<CatalogGeometry>(() =>
    getGeometry(1024),
  )

  const goTo = useCallback(
    (index: number) => {
      if (catalogs.length === 0) return
      setActiveIndex((index + catalogs.length) % catalogs.length)
    },
    [catalogs.length],
  )

  const pauseAutoplay = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    setIsPaused(true)
  }, [])

  const resumeAutoplay = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(
      () => setIsPaused(false),
      RESUME_DELAY,
    )
  }, [])

  useEffect(() => {
    const updateGeometry = () => setGeometry(getGeometry(window.innerWidth))
    updateGeometry()
    window.addEventListener("resize", updateGeometry)
    return () => window.removeEventListener("resize", updateGeometry)
  }, [])

  useEffect(
    () => () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    },
    [],
  )

  useEffect(() => {
    if (isPaused || catalogs.length < 2) return

    const timer = window.setInterval(
      () => setActiveIndex((current) => (current + 1) % catalogs.length),
      AUTOPLAY_INTERVAL,
    )
    return () => window.clearInterval(timer)
  }, [catalogs.length, isPaused])

  if (catalogs.length === 0) return null

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    dragDistanceRef.current = info.offset.x
    window.setTimeout(() => {
      dragDistanceRef.current = 0
    }, 300)
    if (info.offset.x < -60 || info.velocity.x < -500) goTo(activeIndex + 1)
    else if (info.offset.x > 60 || info.velocity.x > 500) goTo(activeIndex - 1)
    resumeAutoplay()
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Catalogs"
      className="relative mx-auto flex w-[calc(100%-1.5rem)] max-w-[100rem] flex-col items-center overflow-hidden px-6 py-10 sm:w-[calc(100%-3rem)] sm:px-12 lg:px-20"
    >
      <div
        className="flex w-full items-center justify-center"
        style={{ height: geometry.cardHeight }}
      >
        <motion.div
          className="relative cursor-grab touch-pan-y active:cursor-grabbing"
          style={{
            width: geometry.cardWidth,
            height: geometry.cardHeight,
          }}
          drag="x"
          dragElastic={0.2}
          dragConstraints={{ left: 0, right: 0 }}
          onMouseEnter={pauseAutoplay}
          onMouseLeave={resumeAutoplay}
          onTouchStart={pauseAutoplay}
          onTouchEnd={resumeAutoplay}
          onDragStart={() => {
            dragDistanceRef.current = 0
            pauseAutoplay()
          }}
          onDragEnd={handleDragEnd}
        >
          {catalogs.map((catalog, index) => {
            const distance = index - activeIndex
            const absoluteDistance = Math.abs(distance)
            const x = distance * geometry.spacingX
            const scale =
              distance === 0
                ? 1.15
                : Math.max(1 - absoluteDistance * 0.14, 0.45)
            const opacity = Math.max(1 - absoluteDistance * 0.16, 0.15)

            return (
              <motion.a
                key={catalog.id}
                href={catalog.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={catalog.alt}
                draggable={false}
                className="absolute top-0 left-0 overflow-hidden rounded-xl border border-accent/25 shadow-2xl select-none focus-visible:ring-3 focus-visible:ring-accent focus-visible:outline-none"
                style={{
                  width: geometry.cardWidth,
                  height: geometry.cardHeight,
                  transformOrigin: "bottom center",
                }}
                animate={{
                  x,
                  scale,
                  opacity,
                  zIndex: 100 - absoluteDistance,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 28 }}
                onClick={(event) => {
                  if (Math.abs(dragDistanceRef.current) > 5) {
                    event.preventDefault()
                  }
                }}
              >
                <div className="relative size-full">
                  <Image
                    src={catalog.image}
                    alt={catalog.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 639px) 175px, (max-width: 1023px) 210px, 240px"
                    draggable={false}
                    className="pointer-events-none select-none"
                    style={{ objectFit: "contain" }}
                  />
                  {distance === 0 ? (
                    <div className="absolute right-0 bottom-0 left-0 bg-black/60 py-2 text-center backdrop-blur-sm">
                      <span className="text-sm font-semibold text-primary-foreground">
                        {catalog.label}
                      </span>
                    </div>
                  ) : null}
                </div>
              </motion.a>
            )
          })}
        </motion.div>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          type="button"
          aria-label="Previous catalog"
          onClick={() => {
            pauseAutoplay()
            goTo(activeIndex - 1)
            resumeAutoplay()
          }}
          className="inline-flex size-10 items-center justify-center rounded-full border border-accent text-accent transition hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next catalog"
          onClick={() => {
            pauseAutoplay()
            goTo(activeIndex + 1)
            resumeAutoplay()
          }}
          className="inline-flex size-10 items-center justify-center rounded-full border border-accent text-accent transition hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
        >
          <ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
