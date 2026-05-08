"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const teams = [
  { id: 1, name: "FC Barcelona", league: "La Liga", logo: "FCB" },
  { id: 2, name: "Real Madrid", league: "La Liga", logo: "RMA" },
  { id: 3, name: "Manchester United", league: "Premier League", logo: "MUN" },
  { id: 4, name: "Liverpool", league: "Premier League", logo: "LIV" },
  { id: 5, name: "Bayern Munich", league: "Bundesliga", logo: "BAY" },
  { id: 6, name: "Paris Saint-Germain", league: "Ligue 1", logo: "PSG" },
  { id: 7, name: "Juventus", league: "Serie A", logo: "JUV" },
  { id: 8, name: "AC Milan", league: "Serie A", logo: "ACM" },
]

export function FeaturedTeams() {
  const [scrollPosition, setScrollPosition] = useState(0)

  const scroll = (direction: "left" | "right") => {
    setScrollPosition(prev => {
      const newPos = direction === "left" ? prev - 1 : prev + 1
      return Math.max(0, Math.min(newPos, teams.length - 4))
    })
  }

  return (
    <section id="teams" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl text-foreground mb-2">
              POPULAR TEAMS
            </h2>
            <p className="text-muted-foreground max-w-md">
              Rep your favorite squad with official licensed gear.
            </p>
          </div>
          <div className="flex gap-2 self-start sm:self-auto">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              disabled={scrollPosition === 0}
              className="border-border text-muted-foreground hover:text-foreground disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              disabled={scrollPosition >= teams.length - 4}
              className="border-border text-muted-foreground hover:text-foreground disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Teams Carousel */}
        <div className="overflow-hidden">
          <div 
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${scrollPosition * (100 / 4 + 1.5)}%)` }}
          >
            {teams.map((team) => (
              <div
                key={team.id}
                className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] group cursor-pointer"
              >
                <div className="aspect-square bg-card border border-border rounded-lg p-8 flex flex-col items-center justify-center gap-4 transition-all hover:border-primary/50 hover:bg-card/80">
                  {/* Logo Placeholder */}
                  <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                    <span className="font-[family-name:var(--font-display)] text-2xl text-muted-foreground group-hover:text-foreground transition-colors">
                      {team.logo}
                    </span>
                  </div>
                  {/* Team Info */}
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {team.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{team.league}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
