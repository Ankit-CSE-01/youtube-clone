import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Categories() {
  const [scrollPosition, setScrollPosition] = useState(0);

  const categories = [
    "All",
    "Mixes",
    "Music",
    "Xilam",
    "Dubbing",
    "Gogeta",
    "Shadow Fight 3",
    "Gaming",
    "Web Development",
    "Ash Ketchum",
    "Live",
    "Display devices",
    "Ninja Hattori-kun",
    "Feature Phones",
    "Comic books",
    "Ben 10",
  ];

  const scroll = (direction) => {
    const container = document.getElementById("categories-scroll");
    if (container) {
      const scrollAmount = 200;
      if (direction === "left") {
        container.scrollLeft -= scrollAmount;
      } else {
        container.scrollLeft += scrollAmount;
      }
      setScrollPosition(container.scrollLeft);
    }
  };

  return (
    <div className="bg-gray-950 border-b border-gray-800 sticky top-16 z-40 px-4 py-3">
      <div className="flex items-center gap-2 relative">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-10 p-2 bg-gradient-to-r from-gray-950 to-transparent hover:bg-gray-800 rounded-full transition"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>

        {/* Categories Container */}
        <div
          id="categories-scroll"
          className="flex gap-3 overflow-x-auto scrollbar-hide px-10 scroll-smooth"
        >
          {categories.map((category, idx) => (
            <button
              key={idx}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition ${
                idx === 0
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-10 p-2 bg-gradient-to-l from-gray-950 to-transparent hover:bg-gray-800 rounded-full transition"
        >
          <ChevronRight size={20} className="text-white" />
        </button>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
