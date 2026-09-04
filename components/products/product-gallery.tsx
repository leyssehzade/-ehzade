"use client"

import Image from "next/image"
import { useState } from "react"
import { ImageOff } from "lucide-react"

import type { PublicProductImage } from "@/lib/catalog/repository"
import { cn } from "@/lib/utils"
interface ProductGalleryProps {
  images: PublicProductImage[]
}

export function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedId, setSelectedId] = useState(images[0]?.assetId)
  const selected =
    images.find((image) => image.assetId === selectedId) ?? images[0]

  return (
    <div>
      <div className="relative mx-auto flex aspect-square w-full max-w-[32rem] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
        {selected?.src ? (
          <Image
            key={selected.assetId}
            src={selected.src}
            alt={selected.alt}
            width={selected.width}
            height={selected.height}
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="size-full object-contain object-center"
          />
        ) : (
          <span className="flex size-full items-center justify-center text-muted-foreground">
            <ImageOff className="size-10" aria-hidden="true" />
          </span>
        )}
      </div>

      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2 sm:mt-4 sm:gap-3">
          {images.map((image) => (
            <button
              key={image.assetId}
              type="button"
              onClick={() => setSelectedId(image.assetId)}
              className={cn(
                "relative size-16 shrink-0 overflow-hidden rounded-md border-2 bg-card outline-none transition focus-visible:ring-2 focus-visible:ring-ring sm:size-23",
                image.assetId === selected?.assetId
                  ? "border-primary"
                  : "border-border hover:border-border-hover",
              )}
              aria-label={image.alt}
              aria-pressed={image.assetId === selected?.assetId}
            >
              {image.src ? (
                <Image
                  src={image.src}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 64px, 92px"
                  className="object-cover"
                />
              ) : (
                <ImageOff className="absolute inset-0 m-auto size-5 text-muted-foreground" />
              )}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
