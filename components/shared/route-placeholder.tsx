import type * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface RoutePlaceholderProps {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
  children,
}: RoutePlaceholderProps) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5.25rem)] max-w-site items-center px-5 py-16 lg:px-8">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <Badge variant="secondary">{eyebrow}</Badge>
          <CardTitle className="text-3xl sm:text-4xl">{title}</CardTitle>
          <CardDescription className="max-w-2xl text-base">
            {description}
          </CardDescription>
        </CardHeader>
        {children ? <CardContent>{children}</CardContent> : null}
      </Card>
    </main>
  )
}
