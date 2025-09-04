import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { name: "Notebooks", icon: "📓", count: 120 },
  { name: "Pens & Markers", icon: "✏️", count: 89 },
  { name: "Planners", icon: "📅", count: 45 },
  { name: "Art Supplies", icon: "🎨", count: 67 },
  { name: "Educational Books", icon: "📚", count: 234 },
  { name: "Fiction & Novels", icon: "📖", count: 456 },
  { name: "Children's Books", icon: "🧸", count: 189 },
  { name: "Office Supplies", icon: "📎", count: 78 },
  { name: "Gift Sets", icon: "🎁", count: 34 },
  { name: "Calendars", icon: "🗓️", count: 23 }
]

const Categories = () => {
  const [scrollPosition, setScrollPosition] = useState(0)
  const itemWidth = 180
  const visibleItems = 6
  const maxScroll = Math.max(0, (categories.length - visibleItems) * itemWidth)

  const scrollLeft = () => {
    setScrollPosition(prev => Math.max(0, prev - itemWidth * 2))
  }

  const scrollRight = () => {
    setScrollPosition(prev => Math.min(maxScroll, prev + itemWidth * 2))
  }

  return (
    <section className="py-6 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Shop by Category</h2>
          <div className="flex space-x-2">
            <button
              onClick={scrollLeft}
              disabled={scrollPosition === 0}
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollRight}
              disabled={scrollPosition >= maxScroll}
              className="p-2 rounded-full bg-secondary hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-smooth"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${scrollPosition}px)` }}
          >
            {categories.map((category, index) => (
              <div key={index} className="flex-shrink-0 w-44 mr-4">
                <Card className="p-6 text-center hover:shadow-card cursor-pointer transition-smooth group hover:scale-105 bg-card border border-border/50">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-smooth">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-smooth">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count} items
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Categories