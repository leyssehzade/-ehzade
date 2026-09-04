"use client"

import Link from "next/link"
import { useRef } from "react"
import { ChevronDown, SlidersHorizontal, X } from "lucide-react"

import type { PublicCategory } from "@/lib/catalog/repository"
import { cn } from "@/lib/utils"

interface CategoryNavigationLabels {
  all: string
  mobileHeader: string
  mobileToggle: string
  sidebarTitle: string
}

interface CategoryNavigationProps {
  activeCategoryId: string | null
  categories: PublicCategory[]
  labels: CategoryNavigationLabels
}

function CategoryList({
  activeCategoryId,
  categories,
  labels,
  onSelect,
}: CategoryNavigationProps & { onSelect?: () => void }) {
  const roots = categories.filter((category) => category.parentId === null)

  function linkClass(active: boolean) {
    return cn(
      "flex min-h-10 w-full items-center rounded-sm border-s-2 border-transparent px-3 py-2 text-start text-sm text-foreground outline-none transition hover:bg-primary/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring",
      active && "border-primary bg-primary/7 font-semibold text-primary",
    )
  }

  return (
    <ul className="space-y-1">
      <li>
        <Link
          href="/products"
          onClick={onSelect}
          className={linkClass(activeCategoryId === null)}
        >
          {labels.all}
        </Link>
      </li>
      {roots.map((root) => {
        const children = categories.filter(
          (category) => category.parentId === root.id,
        )
        const open =
          activeCategoryId === root.id ||
          children.some((category) => category.id === activeCategoryId)

        return (
          <li key={root.id}>
            {children.length > 0 ? (
              <details open={open} className="group/details">
                <summary className="list-none [&::-webkit-details-marker]:hidden">
                  <span className={linkClass(activeCategoryId === root.id)}>
                    <Link
                      href={`/products?cat=${root.id}`}
                      onClick={onSelect}
                      className="min-w-0 flex-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {root.name}
                    </Link>
                    <ChevronDown className="size-4 shrink-0 transition group-open/details:rotate-180" />
                  </span>
                </summary>
                <ul className="mt-1 space-y-0.5 ps-4">
                  {children.map((child) => (
                    <li key={child.id}>
                      <Link
                        href={`/products?cat=${child.id}`}
                        onClick={onSelect}
                        className={linkClass(activeCategoryId === child.id)}
                      >
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <Link
                href={`/products?cat=${root.id}`}
                onClick={onSelect}
                className={linkClass(activeCategoryId === root.id)}
              >
                {root.name}
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function CategoryNavigation(props: CategoryNavigationProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <aside
        className="sticky top-27 hidden rounded-lg border border-border bg-card p-5 md:block"
        aria-label={props.labels.sidebarTitle}
      >
        <p className="mb-4 border-b border-border pb-3 text-xs font-bold tracking-[0.2em] text-primary uppercase">
          {props.labels.sidebarTitle}
        </p>
        <CategoryList {...props} />
      </aside>

      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="mb-4 flex min-h-12 w-full items-center justify-between rounded-lg border border-border bg-card px-4 text-sm font-semibold outline-none transition hover:border-border-hover focus-visible:ring-2 focus-visible:ring-ring sm:mb-5 md:hidden"
        aria-haspopup="dialog"
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal className="size-4" />
          {props.labels.mobileToggle}
        </span>
        <ChevronDown className="size-4" />
      </button>

      <dialog
        ref={dialog}
        className="ms-0 me-auto h-dvh max-h-none w-[min(21rem,88vw)] max-w-none border-0 bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm rtl:ms-auto rtl:me-0"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close()
          }
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-18 items-center justify-between border-b border-border px-5">
            <h2 className="font-serif text-lg font-semibold">
              {props.labels.mobileHeader}
            </h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={props.labels.mobileHeader}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4.5" />
            </button>
          </div>
          <nav
            className="flex-1 overflow-y-auto p-5"
            aria-label={props.labels.sidebarTitle}
          >
            <CategoryList {...props} onSelect={() => dialog.current?.close()} />
          </nav>
        </div>
      </dialog>
    </>
  )
}

export type { CategoryNavigationLabels }
