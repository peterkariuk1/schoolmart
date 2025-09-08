import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import stationeryIcon from "../../assets/statjiwa.png";
import booksIcon from "../../assets/jiwacounter.png";
import toysIcon from "../../assets/toys.png";
import giftsIcon from "../../assets/gifts.png";
import diariesIcon from "../../assets/diaries.png";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  { name: "Books", icon: booksIcon },
  { name: "Stationery", icon: stationeryIcon },
  { name: "Diaries & Journals", icon: diariesIcon },
  { name: "Toys", icon: toysIcon },
  { name: "Gifts", icon: giftsIcon },
];

const Categories = () => {
  const containerRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);

  // measure widths dynamically
  useEffect(() => {
    const updateScrollLimits = () => {
      if (containerRef.current) {
        const { scrollWidth, clientWidth } = containerRef.current;
        setMaxScroll(Math.max(0, scrollWidth - clientWidth));
      }
    };

    updateScrollLimits();
    window.addEventListener("resize", updateScrollLimits);
    return () => window.removeEventListener("resize", updateScrollLimits);
  }, []);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -200, behavior: "smooth" });
      setScrollPosition(containerRef.current.scrollLeft - 200);
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 200, behavior: "smooth" });
      setScrollPosition(containerRef.current.scrollLeft + 200);
    }
  };

  return (
    <section className="py-4 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-3xl font-bold text-foreground">
            Shop by Category
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={scrollLeft}
              disabled={scrollPosition <= 0}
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

        <div
          ref={containerRef}
          className="flex justify-around overflow-x-auto scroll-smooth hide-scrollbar"
           style={{
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE + Edge
        }}
          onScroll={(e) => setScrollPosition(e.currentTarget.scrollLeft)}
        >
          {categories.map((category, index) => (
            <div key={index} className="flex-shrink-0 w-44 mr-4">
              <Card className="p-0 text-center hover:shadow-card cursor-pointer transition-smooth group hover:scale-105 bg-card border border-border/50">
                <div className="text-4xl mb-1 group-hover:scale-110 transition-smooth">
                  <img
                    className="w-[260px] h-[140px]"
                    src={category.icon}
                    alt="category icon"
                  />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-smooth">
                  {category.name}
                </h3>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
