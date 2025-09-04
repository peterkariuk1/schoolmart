import { Button } from "@/components/ui/button"

const SubscriptionBanner = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 text-6xl">📚</div>
            <div className="absolute top-8 right-8 text-4xl">✏️</div>
            <div className="absolute bottom-4 left-12 text-5xl">📝</div>
            <div className="absolute bottom-8 right-4 text-3xl">🎨</div>
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto">
            <div className="mb-4">
              <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                Our Biggest Sale
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Only $5.99 a month
            </h2>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Unlimited Access to eBooks & Exclusive Stationery Discounts
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="secondary" 
                size="lg" 
                className="bg-white text-emerald-600 hover:bg-white/90 font-semibold px-8 py-3 text-lg"
              >
                Shop Now →
              </Button>
              
              <div className="text-white/80 text-sm">
                <span className="font-medium">Online book store!</span>
                <br />
                Cancel anytime • No hidden fees
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-8 -left-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white/10 rounded-full"></div>
        </div>
      </div>
    </section>
  )
}

export default SubscriptionBanner