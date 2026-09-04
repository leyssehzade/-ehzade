"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useState } from "react"

import { AnimatedHorizontalSlider } from "@/components/animated-horizontal-slider"

export interface SliderProduct {
  id: string | number
  image: string
  title: string
  price: string
  href?: string
  onClick?: () => void
}

interface ProductSliderProps {
  products: SliderProduct[]
  showControls?: boolean
}

export default function ProductSlider({
  products,
  showControls = true,
}: ProductSliderProps) {
  const router = useRouter()
  const [isReady, setIsReady] = useState(false)

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      onAnimationComplete={() => setIsReady(true)}
    >
      <AnimatedHorizontalSlider
        ariaLabel="Featured products"
        autoplay
        isReady={isReady}
        items={products}
        showControls={showControls}
        labels={{ previous: "Previous product", next: "Next product" }}
        renderItem={(product) => (
          <button
            type="button"
            onClick={() => {
              if (product.onClick) product.onClick()
              else if (product.href) router.push(product.href)
            }}
            className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-start shadow-brand outline-none focus-visible:ring-3 focus-visible:ring-ring"
          >
            <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-muted">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 40vw, 29vw"
                unoptimized
                draggable={false}
                className="pointer-events-none object-cover select-none transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="h-12 w-full line-clamp-2 break-words font-serif text-lg leading-6 font-semibold text-primary sm:h-auto sm:text-xl">
                {product.title}
              </h3>
              <p className="mt-2 min-h-5 text-sm text-muted-foreground">
                {product.price}
              </p>
            </div>
          </button>
        )}
      />
    </motion.div>
  )
}
