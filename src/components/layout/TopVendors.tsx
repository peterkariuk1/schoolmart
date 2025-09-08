import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBasket } from "lucide-react";
import bookPic from "../../assets/jiwacounter.png";
import stationeryIcon from "../../assets/statjiwa.png";
import toysIcon from "../../assets/toys.png";
import giftsIcon from "../../assets/gifts.png";

const vendors = [
  {
    id: 1,
    name: "Compact Counter Book 4 Quire (Small)",
    category: "Books",
    price: 1183,
    oldPrice: 1690,
    tags: ["HOT NOW"],
    image: bookPic,
  },
  {
    id: 2,
    name: "Honey & Spice (Bolu) Small",
    category: "Toys",
    price: 1113,
    oldPrice: 1590,
    tags: ["HOT NOW"],
    image: toysIcon,
  },
  {
    id: 3,
    name: "Dream Count SB (Chimamanda)",
    category: "Gifs",
    price: 1673,
    oldPrice: 2390,
    tags: ["HOT NOW"],
    image: giftsIcon,
  },
  {
    id: 4,
    name: "Dream Count SB (Chimamanda)",
    category: "Stationery",
    price: 1673,
    oldPrice: 2390,
    tags: ["HOT NOW"],
    image: stationeryIcon,
  },
  {
    id: 6,
    name: "Nearly All The Men In Lagos Are Mad (Small)",
    category: "Books",
    price: 1183,
    oldPrice: 1690,
    tags: ["HOT NOW"],
    image: bookPic,
  },
];

const TopVendors = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">
            Top Selling Products
          </h2>
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All →
          </Button>
        </div>

        <div className="grid  justify-evenly grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 ">
          {vendors.map((product) => (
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
              </div>

              {/* Info */}
              <div className="flex flex-col mt-3 flex-grow">
                <h3 className="text-sm font-semibold line-clamp-2">
                  {product.name}
                </h3>
                <span className="text-xs text-gray-500">
                  {product.category}
                </span>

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
      </div>
    </section>
  );
};

export default TopVendors;
