"use client"

import { CatalogSlider } from "@/components/CatalogSlider"

const catalogs = [
  {
    image: "/mockup/sehzade 2026 grande katalog.webp",
    link: "https://drive.google.com/file/d/1UezMQEaYvY7SrE59YZUDs--TAVcuqxf5/view?usp=sharing",
    title: "Sehzade 2026 Grande Katalog",
  },
  {
    image: "/mockup/sehzade-2025-katalog.webp",
    link: "https://drive.google.com/file/d/1e5B7N028eBiBj2on9c_g4IY41VhfO9JZ/view?usp=sharing",
    title: "Sehzade 2025 Katalog",
  },
  {
    image: "/mockup/bohem 2024.webp",
    link: "https://drive.google.com/file/d/1fedsyxhSgfzvPTE6Kx5CDeAiQ1PVXP3A/view?usp=sharing",
    title: "Bohem 2024 Katalog",
  },
  {
    image: "/mockup/sehzade 2024 katalog.webp",
    link: "https://drive.google.com/file/d/10O9MaLAIwgSXyDnhLwlEu6RXCRFMk9iK/view?usp=sharing",
    title: "Sehzade 2024 Katalog",
  },
  {
    image: "/mockup/sehzade 2023 katalog.webp",
    link: "https://drive.google.com/file/d/1lY1ZQ2X0Vue9taxQoD193_2e9Ux69Uyi/view?usp=sharing",
    title: "Sehzade 2023 Katalog",
  },
  {
    image: "/mockup/sehazade 2021-2022 katalog.webp",
    link: "https://drive.google.com/file/d/1y71tIQLhUye0JeGgSfm3sVBHwK2CVeyV/view?usp=sharing",
    title: "Sehzade 2021-2022 Katalog",
  },
  {
    image: "/mockup/sehzade 2020 katalog.webp",
    link: "https://drive.google.com/file/d/18APFYTzfAh87TwSH7y8XgHsT-RhuJXZn/view?usp=sharing",
    title: "Sehzade 2020 Katalog",
  },
  {
    image: "/mockup/sehzade 2019 katalog.webp",
    link: "https://drive.google.com/file/d/1EGRjJCepwnitk5wGwYAedfnntqhFv-cd/view?usp=sharing",
    title: "Sehzade 2019 Katalog",
  },
]

interface CatalogCarouselProps {
  title: string
  subtitle: string
}

export function CatalogCarousel({ title, subtitle }: CatalogCarouselProps) {
  return (
    <section
      className="relative min-h-[420px] w-full overflow-hidden"
      style={{
        backgroundImage: "url('/images/sehzade_hero_background.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/10" />
      <div className="relative z-10 mx-auto max-w-site px-5 lg:px-8">
        <div className="pt-24 pb-4 text-center">
          <h1 className="mb-2 font-serif text-4xl tracking-wide text-[#3b1a0e] md:text-5xl">
            {title}
          </h1>
          <div
            className="mx-auto mb-10 h-[2px] w-16 bg-[#b8860b]"
            aria-hidden="true"
          />
          <p className="mt-3 text-muted-foreground sm:mt-4">{subtitle}</p>
        </div>

        <CatalogSlider
          catalogs={catalogs.map((catalog) => ({
            id: catalog.title,
            image: catalog.image,
            href: catalog.link,
            alt: catalog.title,
            label: catalog.title,
          }))}
        />
      </div>
    </section>
  )
}
