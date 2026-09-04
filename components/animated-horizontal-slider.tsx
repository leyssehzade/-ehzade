"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"

export const AUTOPLAY_INTERVAL = 1000

interface SliderMetrics {
  cardWidth: number
  gap: number
  viewportWidth: number
}

interface AnimatedHorizontalSliderProps<T extends { id: string | number }> {
  ariaLabel: string
  autoplay?: boolean
  autoplayInterval?: number
  isReady?: boolean
  items: T[]
  labels?: { next: string; previous: string }
  layout?: "arc" | "flat"
  renderItem: (item: T) => ReactNode
  showControls?: boolean
}

const SPRING = { type: "spring" as const, stiffness: 300, damping: 30 }
const INITIAL_ACTIVE_INDEX = 0
const EMPTY_METRICS: SliderMetrics = {
  cardWidth: 0,
  gap: 16,
  viewportWidth: 0,
}

/** Shared horizontal rail with responsive center snapping and optional autoplay. */
export function AnimatedHorizontalSlider<T extends { id: string | number }>({
  ariaLabel,
  autoplay = false,
  autoplayInterval = AUTOPLAY_INTERVAL,
  isReady = true,
  items,
  labels = { previous: "Previous", next: "Next" },
  layout = "flat",
  renderItem,
  showControls = true,
}: AnimatedHorizontalSliderProps<T>) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const autoplayTimerRef = useRef<number | null>(null)
  const activeIndexRef = useRef(INITIAL_ACTIVE_INDEX)
  const scrollToNextRef = useRef<() => void>(() => {})
  const hasMeasuredRef = useRef(false)
  const x = useMotionValue(0)
  const [activeIndex, setActiveIndex] = useState(INITIAL_ACTIVE_INDEX)
  const [metrics, setMetrics] = useState<SliderMetrics>(EMPTY_METRICS)
  const [isCompactViewport, setIsCompactViewport] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)")
    const updateViewport = () => setIsCompactViewport(mediaQuery.matches)

    updateViewport()
    mediaQuery.addEventListener("change", updateViewport)
    return () => mediaQuery.removeEventListener("change", updateViewport)
  }, [])

  const targetForIndex = useCallback(
    (index: number, currentMetrics = metrics) =>
      (currentMetrics.viewportWidth - currentMetrics.cardWidth) / 2 -
      index * (currentMetrics.cardWidth + currentMetrics.gap),
    [metrics],
  )

  const getClosestIndex = useCallback(
    (position: number, currentMetrics = metrics) => {
      if (!currentMetrics.cardWidth || items.length === 0) return 0

      const stride = currentMetrics.cardWidth + currentMetrics.gap
      return Math.max(
        0,
        Math.min(
          items.length - 1,
          Math.round((targetForIndex(0, currentMetrics) - position) / stride),
        ),
      )
    },
    [items.length, metrics, targetForIndex],
  )

  const scrollToIndex = useCallback(
    (index: number) => {
      if (!trackRef.current || !metrics.cardWidth) return

      const clamped = Math.max(0, Math.min(index, items.length - 1))
      animate(x, targetForIndex(clamped), SPRING)
      activeIndexRef.current = clamped
      setActiveIndex(clamped)
    },
    [items.length, metrics.cardWidth, targetForIndex, x],
  )

  useEffect(() => {
    scrollToNextRef.current = () => {
      if (items.length < 2) return
      scrollToIndex((activeIndexRef.current + 1) % items.length)
    }
  }, [items.length, scrollToIndex])

  const restartAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      window.clearInterval(autoplayTimerRef.current)
      autoplayTimerRef.current = null
    }
    if (isCompactViewport || !autoplay || items.length < 2) return

    autoplayTimerRef.current = window.setInterval(
      () => scrollToNextRef.current(),
      autoplayInterval,
    )
  }, [autoplay, autoplayInterval, isCompactViewport, items.length])

  useEffect(() => {
    restartAutoplay()
    return () => {
      if (autoplayTimerRef.current) {
        window.clearInterval(autoplayTimerRef.current)
        autoplayTimerRef.current = null
      }
    }
  }, [restartAutoplay])

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const firstCard = track?.firstElementChild as HTMLElement | null
    if (!viewport || !track || !firstCard) return

    const measure = () => {
      const styles = window.getComputedStyle(track)
      const nextMetrics = {
        cardWidth: firstCard.getBoundingClientRect().width,
        gap: Number.parseFloat(styles.columnGap || styles.gap) || 16,
        viewportWidth: viewport.getBoundingClientRect().width,
      }
      const stride = nextMetrics.cardWidth + nextMetrics.gap
      const firstCardTarget =
        (nextMetrics.viewportWidth - nextMetrics.cardWidth) / 2
      const index = hasMeasuredRef.current
        ? Math.max(
            0,
            Math.min(
              items.length - 1,
              Math.round((firstCardTarget - x.get()) / stride),
            ),
          )
        : INITIAL_ACTIVE_INDEX

      setMetrics(nextMetrics)
      x.set(firstCardTarget - index * stride)
      activeIndexRef.current = index
      setActiveIndex(index)
      hasMeasuredRef.current = true
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [items.length, x])

  useMotionValueEvent(x, "change", (latest) => {
    setActiveIndex((current) => {
      const next = getClosestIndex(latest)
      activeIndexRef.current = next
      return current === next ? current : next
    })
  })

  if (items.length === 0) return null

  if (isCompactViewport) {
    return (
      <MobileTransformSlider
        ariaLabel={ariaLabel}
        autoplay={autoplay}
        autoplayInterval={autoplayInterval}
        isReady={isReady}
        items={items}
        labels={labels}
        renderItem={renderItem}
        showControls={showControls}
      />
    )
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const projectedPosition = x.get() + info.velocity.x * 0.16
    scrollToIndex(getClosestIndex(projectedPosition))
  }

  const handleControlClick = (index: number) => {
    scrollToIndex(index)
    restartAutoplay()
  }

  const isPreviousDisabled = isReady && activeIndex <= INITIAL_ACTIVE_INDEX
  const isNextDisabled = isReady && activeIndex >= items.length - 1
  const controlReadyClass = isReady ? "" : "opacity-40"

  return (
    <section aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        ref={viewportRef}
        className="-mx-5 overflow-hidden py-3 sm:mx-0 sm:py-10"
      >
        <motion.div
          ref={trackRef}
          dir="ltr"
          className="flex touch-pan-y gap-4 cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{
            left: targetForIndex(items.length - 1),
            right: targetForIndex(0),
          }}
          dragElastic={0.15}
          dragTransition={{
            power: 0.2,
            timeConstant: 220,
            bounceStiffness: 300,
            bounceDamping: 30,
          }}
          onDragEnd={handleDragEnd}
        >
          {items.map((item, index) => (
            <SliderItem
              key={item.id}
              activeIndex={activeIndex}
              index={index}
              layout={layout}
              metrics={metrics}
              x={x}
            >
              {renderItem(item)}
            </SliderItem>
          ))}
        </motion.div>
      </div>

      {showControls ? (
        <div className="mt-4 flex justify-center gap-3 sm:mt-2">
          <button
            type="button"
            aria-label={labels.previous}
            onClick={() => handleControlClick(activeIndex - 1)}
            disabled={isPreviousDisabled}
            className={`inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition hover:border-accent hover:text-secondary disabled:pointer-events-none disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:size-10 ${controlReadyClass}`}
          >
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={() => handleControlClick(activeIndex + 1)}
            disabled={isNextDisabled}
            className={`inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition hover:border-accent hover:text-secondary disabled:pointer-events-none disabled:opacity-35 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:size-10 ${controlReadyClass}`}
          >
            <ChevronRight
              className="size-5 rtl:rotate-180"
              aria-hidden="true"
            />
          </button>
        </div>
      ) : null}
    </section>
  )
}

function SliderItem({
  activeIndex,
  children,
  index,
  layout,
  metrics,
  x,
}: {
  activeIndex: number
  children: ReactNode
  index: number
  layout: "arc" | "flat"
  metrics: SliderMetrics
  x: MotionValue<number>
}) {
  const distanceFromActive = Math.abs(index - activeIndex)
  const verticalOffset =
    layout === "arc" ? Math.min(distanceFromActive * 34, 140) : 0
  const rotation = layout === "arc" ? (index - activeIndex) * 6 : 0
  const minimumScale = 0.85
  const minimumOpacity = 0.6
  const scale = useTransform(x, (position) => {
    if (!metrics.cardWidth) return minimumScale
    const center =
      index * (metrics.cardWidth + metrics.gap) +
      metrics.cardWidth / 2 +
      position
    const distance = Math.abs(center - metrics.viewportWidth / 2)
    return (
      1 -
      Math.min(distance / (metrics.cardWidth + metrics.gap), 1) *
        (1 - minimumScale)
    )
  })
  const opacity = useTransform(x, (position) => {
    if (!metrics.cardWidth) return minimumOpacity
    const center =
      index * (metrics.cardWidth + metrics.gap) +
      metrics.cardWidth / 2 +
      position
    const distance = Math.abs(center - metrics.viewportWidth / 2)
    return (
      1 -
      Math.min(distance / (metrics.cardWidth + metrics.gap), 1) *
        (1 - minimumOpacity)
    )
  })

  return (
    <motion.div
      dir="auto"
      style={{ scale, opacity }}
      animate={
        layout === "arc"
          ? {
              y: verticalOffset,
              rotate: rotation,
              zIndex: 100 - distanceFromActive,
            }
          : undefined
      }
      transition={
        layout === "arc"
          ? { type: "spring", stiffness: 260, damping: 26 }
          : undefined
      }
      className="basis-[calc(100vw-2rem)] max-w-[25rem] shrink-0 sm:basis-[calc((100%-1.5rem)/2.5)] sm:max-w-none lg:basis-[calc((100%-2.5rem)/3.5)]"
    >
      {children}
    </motion.div>
  )
}

/** Mobile-only deterministic rail. Every position is derived from the active index. */
function MobileTransformSlider<T extends { id: string | number }>({
  ariaLabel,
  autoplay,
  autoplayInterval,
  isReady,
  items,
  labels,
  renderItem,
  showControls,
}: AnimatedHorizontalSliderProps<T>) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStartXRef = useRef<number | null>(null)
  const [activeIndex, setActiveIndex] = useState(INITIAL_ACTIVE_INDEX)
  const [metrics, setMetrics] = useState<SliderMetrics>(EMPTY_METRICS)

  const goToIndex = useCallback(
    (requestedIndex: number) => {
      if (items.length === 0) return
      setActiveIndex(
        ((requestedIndex % items.length) + items.length) % items.length,
      )
    },
    [items.length],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const firstCard = track?.firstElementChild as HTMLElement | null
    if (!viewport || !firstCard) return

    const measure = () => {
      setMetrics({
        cardWidth: firstCard.offsetWidth,
        gap: 14,
        viewportWidth: viewport.clientWidth,
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [items.length])

  useEffect(() => {
    if (!autoplay || items.length < 2) return

    const timer = window.setInterval(
      () => setActiveIndex((index) => (index + 1) % items.length),
      Math.max(autoplayInterval ?? AUTOPLAY_INTERVAL, 3000),
    )
    return () => window.clearInterval(timer)
  }, [autoplay, autoplayInterval, items.length])

  const trackX = metrics.cardWidth
    ? (metrics.viewportWidth - metrics.cardWidth) / 2 -
      activeIndex * (metrics.cardWidth + metrics.gap)
    : 0

  const controlReadyClass = isReady ? "" : "opacity-40"

  return (
    <section aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        ref={viewportRef}
        className="-mx-5 relative w-screen overflow-hidden py-3"
        onTouchStart={(event) => {
          touchStartXRef.current = event.touches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => {
          const startX = touchStartXRef.current
          const endX = event.changedTouches[0]?.clientX
          touchStartXRef.current = null
          if (startX === null || endX === undefined) return
          if (endX - startX <= -48) goToIndex(activeIndex + 1)
          if (endX - startX >= 48) goToIndex(activeIndex - 1)
        }}
      >
        <div
          ref={trackRef}
          dir="ltr"
          className="flex w-max gap-3.5 transition-[transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translate3d(${trackX}px, 0, 0)` }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              dir="auto"
              className="basis-[calc(100vw-2rem)] max-w-[25rem] shrink-0"
            >
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>

      {showControls ? (
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            aria-label={labels?.previous ?? "Previous"}
            onClick={() => goToIndex(activeIndex - 1)}
            className={`inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition hover:border-accent hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${controlReadyClass}`}
          >
            <ChevronLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={labels?.next ?? "Next"}
            onClick={() => goToIndex(activeIndex + 1)}
            className={`inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm transition hover:border-accent hover:text-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${controlReadyClass}`}
          >
            <ChevronRight className="size-5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </section>
  )
}
