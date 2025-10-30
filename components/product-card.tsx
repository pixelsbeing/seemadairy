import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export function ProductCard({
  title,
  description,
  imageAlt,
  imageQuery,
  benefits,
  cta,
  slug,
}: {
  title: string
  description: string
  imageAlt: string
  imageQuery: string
  benefits?: string[]
  cta?: React.ReactNode
  slug?: string
}) {
  const CardWrapper = slug ? Link : "div"
  const wrapperProps = slug ? { href: `/products/${slug}` } : {}

  return (
    <CardWrapper {...wrapperProps} className={slug ? "block" : ""}>
      <Card
        className={`group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md animate-fade-up ${
          slug ? "cursor-pointer" : ""
        }`}
      >
        <img
          src={`/.jpg?height=220&width=420&query=${encodeURIComponent(imageQuery)}`}
          alt={imageAlt}
          className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{description}</p>
          {benefits && benefits.length > 0 && (
            <ul className="list-inside list-disc text-sm text-muted-foreground">
              {benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {!slug && cta}
        </CardContent>
      </Card>
    </CardWrapper>
  )
}
