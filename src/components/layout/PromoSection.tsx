import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PromoSection = () => {
  return (
    <section className=" bg-secondary/30">
      <div className="w-[100%]">
        <div className="grid md:grid-cols-1 gap-8">
          {/* Gift Bundles Promo */}
          {/* <Card className="relative overflow-hidden bg-gradient-purple text-white border-0 shadow-soft">
            <div className="p-8 relative z-10">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-white/20 rounded-full p-3">
                  <span className="text-2xl">🎁</span>
                </div>
                <div className="bg-white text-purple-700 rounded-full px-4 py-2 font-bold text-lg">
                  20% OFF
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4">
                Gift Bundles Make Great Gifts
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Why not send the gift of a book to family & friends. Perfect combination of books and stationery.
              </p>
              <Button variant="secondary" size="lg" className="bg-white text-purple-700 hover:bg-white/90 font-semibold">
                Shop Bundles
              </Button>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          </Card> */}

          {/* Journals Promo */}
          <Card className="relative overflow-hidden bg-gradient-orange text-white border-0 shadow-soft">
            <div className="p-8 relative z-10">
              <div className="mb-6">
                <div className="text-white/80 text-sm uppercase tracking-wide mb-2">
                  QUALITY STATIONERY AND BOOKS • PERFECT PRODUCTIVITY
                </div>
                <h3 className="text-3xl font-bold mb-4">Sale 10% Off</h3>
                <p className="text-white/90 text-lg mb-6">
                  It all begins with a great book! Discover our top books and
                  stationery today.
                </p>
              </div>
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-orange-700 hover:bg-white/90 font-semibold"
              >
                Shop Now
              </Button>
            </div>
            <div className="absolute -top-8 -right-8">
              <div className="w-32 h-32 border-4 border-white/20 rounded-full"></div>
              <div className="absolute top-4 left-4 w-24 h-24 border-4 border-white/20 rounded-full"></div>
            </div>
            <div className="absolute -top-8 -left-8">
              <div className="w-32 h-32 border-4 border-white/20 rounded-full"></div>
              <div className="absolute top-4 left-4 w-24 h-24 border-4 border-white/20 rounded-full"></div>
            </div> <div className="absolute -top-14 -left-100">
              <div className="w-32 h-32 border-4 border-white/20 rounded-full"></div>
              <div className="absolute top-4 left-4 w-24 h-24 border-4 border-white/20 rounded-full"></div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
