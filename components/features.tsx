import { Shield, Truck, RotateCcw, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "100% Authentic",
    description: "Every jersey is officially licensed and verified authentic.",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free worldwide shipping on orders over $100.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day hassle-free return policy on all items.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description: "Premium materials built to last season after season.",
  },
]

export function Features() {
  return (
    <section className="py-16 bg-secondary/30 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
