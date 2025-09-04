import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBanner1 from "@/assets/hero-banner-1.jpg";
import heroBanner2 from "@/assets/hero-banner-2.jpg";
import heroBanner3 from "@/assets/hero-banner-3.jpg";

const banners = [
  {
    id: 1,
    title: "Back to School Deals",
    subtitle: "Essential Stationery for Every Student",
    description: "Get up to 40% off on notebooks, pens, and school supplies",
    image: heroBanner1,
    cta: "Shop Now",
  },
  {
    id: 2,
    title: "Christmas Book & Gift Ideas",
    subtitle: "Find The Perfect Gift For Everyone On Your List",
    description: "Special holiday collections and gift bundles available",
    image: heroBanner2,
    cta: "Explore Gifts",
  },
  {
    id: 3,
    title: "Limited Edition Journals",
    subtitle: "Premium Notebooks & Planners",
    description: "Exclusive designs for the sophisticated writer",
    image: heroBanner3,
    cta: "Discover More",
  },
  {
    id: 3,
    title: "Limited Edition Journals",
    subtitle: "Premium Notebooks & Planners",
    description: "Exclusive designs for the sophisticated writer",
    image: heroBanner3,
    cta: "Discover More",
  },
  {
    id: 3,
    title: "Limited Edition Journals",
    subtitle: "Premium Notebooks & Planners",
    description: "Exclusive designs for the sophisticated writer",
    image: heroBanner3,
    cta: "Discover More",
  },
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  return (
    <section className="relative w-full h-[280px] overflow-hidden bg-gradient-to-br from-teal-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Slide Container */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners.map((banner) => (
          <div key={banner.id} className="w-full h-full flex-shrink-0 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent z-10" />
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-xl text-white">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
                    {banner.title}
                  </h2>
                  <p className="text-xl mb-2 font-medium">{banner.subtitle}</p>
                  <p className="text-lg mb-8 opacity-90">
                    {banner.description}
                  </p>
                  <Button
                    variant="hero"
                    size="lg"
                    className="text-lg px-8 py-3"
                  >
                    {banner.cta}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-smooth"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-smooth"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-smooth ${
              index === currentSlide
                ? "bg-white"
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
