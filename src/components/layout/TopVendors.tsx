import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const vendors = [
  {
    name: "Moleskine LLC",
    products: 15,
    rating: 4.8,
    logo: "🏪",
    books: [
      { title: "Classic Notebook", cover: "📔", price: "$24.99" },
      { title: "Weekly Planner", cover: "📅", price: "$32.99" },
      { title: "Art Sketchbook", cover: "🎨", price: "$19.99" },
      { title: "Travel Journal", cover: "✈️", price: "$27.99" }
    ]
  },
  {
    name: "Penguin Books",
    products: 8,
    rating: 4.9,
    logo: "🐧",
    books: [
      { title: "Modern Classics", cover: "📚", price: "$15.99" },
      { title: "Poetry Collection", cover: "📜", price: "$12.99" },
      { title: "Philosophy Guide", cover: "🤔", price: "$18.99" },
      { title: "Art & Design", cover: "🎨", price: "$29.99" }
    ]
  },
  {
    name: "Staedtler Co",
    products: 12,
    rating: 4.7,
    logo: "✏️",
    books: [
      { title: "Premium Pens Set", cover: "🖊️", price: "$45.99" },
      { title: "Colored Pencils", cover: "🌈", price: "$22.99" },
      { title: "Markers Collection", cover: "🖍️", price: "$38.99" },
      { title: "Drawing Kit", cover: "✏️", price: "$55.99" }
    ]
  },
  {
    name: "Oxford Press",
    products: 6,
    rating: 4.6,
    logo: "🎓",
    books: [
      { title: "Academic Planner", cover: "📖", price: "$34.99" },
      { title: "Research Notebook", cover: "🔬", price: "$28.99" },
      { title: "Study Guide", cover: "📋", price: "$21.99" },
      { title: "Reference Manual", cover: "📑", price: "$42.99" }
    ]
  }
]

const TopVendors = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Top Selling Vendors</h2>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            View All →
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendors.map((vendor, index) => (
            <Card key={index} className="p-6 hover:shadow-card transition-smooth bg-card border border-border/50">
              {/* Vendor Header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
                  {vendor.logo}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{vendor.name}</h3>
                  <p className="text-sm text-muted-foreground">{vendor.products} Products</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(vendor.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="text-sm text-muted-foreground ml-1">({vendor.rating})</span>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {vendor.books.map((book, bookIndex) => (
                  <div key={bookIndex} className="group">
                    <div className="bg-secondary/50 rounded-lg p-3 text-center hover:bg-secondary transition-smooth cursor-pointer">
                      <div className="text-2xl mb-1">{book.cover}</div>
                      <p className="text-xs text-muted-foreground truncate">{book.title}</p>
                      <p className="text-xs font-semibold text-primary">{book.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Vendor Actions */}
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full border-primary/20 text-primary hover:bg-primary/10"
              >
                View Store
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TopVendors