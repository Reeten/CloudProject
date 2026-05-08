import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedJerseys } from "@/components/featured-jerseys"
import { Collections } from "@/components/collections"
import { FeaturedTeams } from "@/components/featured-teams"
import { Features } from "@/components/features"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedJerseys />
      <Collections />
      <FeaturedTeams />
      <Features />
      <Newsletter />
      <Footer />
    </main>
  )
}
