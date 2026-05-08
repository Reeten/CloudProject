"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag, ArrowRight } from "lucide-react"

const jerseys = [
  {
    id: 1,
    name: "Classic Home Jersey",
    team: "FC Barcelona",
    price: 129.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1580087433295-ab2600c1030e?w=400&h=500&fit=crop",
    badge: "Bestseller",
    colors: ["#A50044", "#004D98", "#EDBB00"],
  },
  {
    id: 2,
    name: "Away Kit 2026",
    team: "Real Madrid",
    price: 139.99,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=500&fit=crop",
    badge: "New",
    colors: ["#FFFFFF", "#00529F", "#FFD700"],
  },
  {
    id: 3,
    name: "Home Jersey Pro",
    team: "Manchester United",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=500&fit=crop",
    badge: null,
    colors: ["#DA291C", "#000000", "#FFFFFF"],
  },
  {
    id: 4,
    name: "Limited Edition",
    team: "AC Milan",
    price: 179.99,
    originalPrice: 219.99,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=500&fit=crop",
    badge: "Limited",
    colors: ["#FB090B", "#000000"],
  },
]

export function FeaturedJerseys() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    )
  }

  return (
    <section id="new-arrivals" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-foreground mb-2">
              NEW ARRIVALS
            </h2>
            <p className="text-muted-foreground max-w-md">
              Fresh drops from the world&apos;s most iconic teams. Get yours before they&apos;re gone.
            </p>
          </div>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground group self-start sm:self-auto">
            View All
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {jerseys.map((jersey) => (
            <Card
              key={jersey.id}
              className="group bg-card border-border overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/50"
              onMouseEnter={() => setHoveredId(jersey.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative aspect-[4/5] bg-secondary overflow-hidden">
                {/* Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${jersey.image})` }}
                />
                
                {/* Badge */}
                {jersey.badge && (
                  <Badge 
                    className={`absolute top-3 left-3 ${
                      jersey.badge === "New" ? "bg-accent text-accent-foreground" :
                      jersey.badge === "Limited" ? "bg-primary text-primary-foreground" :
                      "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {jersey.badge}
                  </Badge>
                )}

                {/* Favorite Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(jersey.id)
                  }}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    favorites.includes(jersey.id) 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-background/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(jersey.id) ? "fill-current" : ""}`} />
                </button>

                {/* Quick Add */}
                <div 
                  className={`absolute inset-x-3 bottom-3 transition-all duration-300 ${
                    hoveredId === jersey.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <Button className="w-full bg-background/90 backdrop-blur-sm text-foreground hover:bg-background">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Quick Add
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                {/* Team */}
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {jersey.team}
                </p>
                
                {/* Name */}
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {jersey.name}
                </h3>

                {/* Colors */}
                <div className="flex items-center gap-1.5 mb-3">
                  {jersey.colors.map((color, i) => (
                    <div
                      key={i}
                      className="w-4 h-4 rounded-full border border-border"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="font-[family-name:var(--font-display)] text-xl text-foreground">
                    ${jersey.price}
                  </span>
                  {jersey.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${jersey.originalPrice}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
