import { useState } from "react";
import { Heart, Shuffle, Search } from "lucide-react"; // shadcn/lucide-react icons
import { Button } from "@/components/ui/button";
import { ShoppingBasket } from "lucide-react";
import bookPic from "../../assets/jiwacounter.png";
import stationeryIcon from "../../assets/statjiwa.png";
import toysIcon from "../../assets/toys.png";
import giftsIcon from "../../assets/gifts.png";
import diariesIcon from "../../assets/diaries.png";

const placeholderProducts = [
  {
    id: 1,
    name: "Nearly All The Men In Lagos Are Mad (Small)",
    category: "Books",
    price: 1183,
    oldPrice: 1690,
    tags: ["SALE"],
    image: bookPic,
  },
  {
    id: 2,
    name: "Honey & Spice (Bolu) Small",
    category: "Books",
    price: 1113,
    oldPrice: 1590,
    tags: ["SALE"],
    image: toysIcon,
  },
  {
    id: 3,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: giftsIcon,
  },
  {
    id: 4,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: stationeryIcon,
  },
  {
    id: 5,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: diariesIcon,
  },
  {
    id: 3,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: giftsIcon,
  },
  {
    id: 4,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: stationeryIcon,
  },
  {
    id: 1,
    name: "Nearly All The Men In Lagos Are Mad (Small)",
    category: "Books",
    price: 1183,
    oldPrice: 1690,
    tags: ["SALE"],
    image: bookPic,
  },
  {
    id: 2,
    name: "Honey & Spice (Bolu) Small",
    category: "Books",
    price: 1113,
    oldPrice: 1590,
    tags: ["SALE"],
    image: toysIcon,
  },
  {
    id: 3,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: giftsIcon,
  },
  {
    id: 4,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: stationeryIcon,
  },
  {
    id: 5,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: diariesIcon,
  },
  {
    id: 3,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: giftsIcon,
  },
  {
    id: 4,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: stationeryIcon,
  },
  {
    id: 5,
    name: "Dream Count SB (Chimamanda)",
    category: "Books",
    price: 1673,
    oldPrice: 2390,
    tags: ["SALE", "NEW"],
    image: diariesIcon,
  },
  {
    id: 6,
    name: "Nearly All The Men In Lagos Are Mad (Small)",
    category: "Books",
    price: 1183,
    oldPrice: 1690,
    tags: ["SALE"],
    image: bookPic,
  },
  {
    id: 7,
    name: "Honey & Spice (Bolu) Small",
    category: "Books",
    price: 1113,
    oldPrice: 1590,
    tags: ["SALE"],
    image: toysIcon,
  },

  // Add more placeholder items...
];

export default function ProductGrid() {
  const [visibleCount, setVisibleCount] = useState(10); // initial limit

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 6); // load more in chunks
  };

  return (
    <div className="mt-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 mx-3">
        {placeholderProducts.slice(0, visibleCount).map((product) => (
          <div
            key={product.id}
            className="relative border rounded-xl shadow-sm p-3 bg-background flex flex-col"
          >
            {/* Tags */}
            <div className="absolute top-2 left-2 flex gap-2">
              {product.tags?.map((tag, i) => (
                <span
                  key={i}
                  className={`text-xs px-2 py-1 rounded-full text-white ${
                    tag === "SALE" ? "bg-red-600" : "bg-orange-400"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Product Image */}
            <div className="relative w-full aspect-[3/4] flex items-center justify-center  rounded-lg">
              <img
                src={product.image}
                alt={product.name}
                className="object-cover rounded-lg"
              />
              <div className="absolute top-2 right-2 flex flex-col gap-2">
                <button className="p-2 bg-background rounded-full shadow hover:bg-gray-100">
                  <Shuffle size={16} />
                </button>
                <button className="p-2 bg-background rounded-full shadow hover:bg-gray-100">
                  <Search size={16} />
                </button>
                <button className="p-2 bg-background rounded-full shadow hover:bg-gray-100">
                  <Heart size={16} />
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col mt-3 flex-grow">
              <h3 className="text-sm font-semibold line-clamp-2">
                {product.name}
              </h3>
              <span className="text-xs text-gray-500">{product.category}</span>

              {/* Pricing */}
              <div className="mt-1">
                <span className="text-gray-400 line-through text-sm mr-2">
                  KSH{product.oldPrice.toLocaleString()}
                </span>
                <span className="text-red-600 font-semibold">
                  KSH{product.price.toLocaleString()}
                </span>
              </div>

              {/* Add to Cart */}
              {/* Add to Cart */}
              <div className="mt-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                {/* Counter */}
                <div className="flex border rounded-md text-sm sm:text-base justify-center">
                  <button className="px-2 sm:px-3 py-1 sm:py-2">-</button>
                  <span className="px-2 sm:px-3 py-1 sm:py-2">1</span>
                  <button className="px-2 sm:px-3 py-1 sm:py-2">+</button>
                </div>

                {/* Add to Cart Button */}
                <Button className="bg-blue-900 hover:bg-blue-800 text-xs sm:text-sm py-2 sm:py-3 lg:px-10">
                  <ShoppingBasket />{" "}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More */}
      {visibleCount < placeholderProducts.length && (
        <div className="mt-6 flex justify-center">
          <Button
            variant="outline"
            className="px-6 py-2 rounded-lg"
            onClick={handleViewMore}
          >
            View More
          </Button>
        </div>
      )}
    </div>
  );
}
