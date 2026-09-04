import { Container } from "@/components/shared/container"

export default function ProductsLoading() {
  return (
    <main
      id="main-content"
      className="min-h-screen pt-29 pb-16"
      aria-busy="true"
    >
      <Container>
        <div className="grid gap-8 md:grid-cols-[13.5rem_minmax(0,1fr)]">
          <div className="hidden h-96 animate-pulse rounded-lg bg-muted md:block" />
          <div>
            <div className="mb-7 h-12 w-56 animate-pulse rounded-md bg-muted" />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  key={index}
                  className="aspect-[.72] animate-pulse rounded-lg bg-muted"
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}
