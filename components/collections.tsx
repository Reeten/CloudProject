"use client"

import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    id: 1,
    title: "FOOTBALL",
    subtitle: "Premier League & Beyond",
    image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=600&h=800&fit=crop",
    count: "120+ Jerseys",
  },
  {
    id: 2,
    title: "BASKETBALL",
    subtitle: "NBA & International",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=800&fit=crop",
    count: "85+ Jerseys",
  },
  {
    id: 3,
    title: "BASEBALL",
    subtitle: "MLB Classics",
    image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=600&h=800&fit=crop",
    count: "75+ Jerseys",
  },
]

export function Collections() {
  return (
    <section id="collections" className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl text-foreground mb-4">
            SHOP BY SPORT
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From the pitch to the court, find authentic gear for every game.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href="#"
              className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${collection.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{collection.count}</p>
                    <h3 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-foreground mb-1">
                      {collection.title}
                    </h3>
                    <p className="text-muted-foreground">{collection.subtitle}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
