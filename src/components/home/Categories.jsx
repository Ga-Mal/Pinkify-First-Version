import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import { supabase } from "../../utils/client-subapase";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from("category").select("*");
      if (error) throw error;
      setCategories(data || []);
    } catch (err) {
      console.error("Error fetching categories:", err.message);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 px-4 max-w-7xl mx-auto overflow-hidden">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-purple-600 font-bold text-sm tracking-widest uppercase mb-2 block">
            Categories
          </span>
          <h2 className="text-4xl font-black text-gray-900 uppercase italic">
            Shop by Category
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-3 rounded-full bg-gray-100 hover:bg-purple-600 hover:text-white transition-all cursor-pointer">
            <FiChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-3 rounded-full bg-gray-100 hover:bg-purple-600 hover:text-white transition-all cursor-pointer">
            <FiChevronRight size={24} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 no-scrollbar pb-10 scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to="/products"
            className="min-w-75 md:min-w-100 snap-start group relative h-125 overflow-hidden rounded-3xl cursor-pointer shadow-lg">
            <img
              src={cat.image_url || "https://via.placeholder.com/400x500"}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              alt={cat.name}
            />
            {/* To Make Gradient Background */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
            {/* To Put Items In Bottom Section */}
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-black uppercase italic mb-2">
                {cat.name}
              </h3>
              <div className="w-10 h-1 bg-white group-hover:w-24 transition-all duration-500"></div>
              <p className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 font-bold">
                Explore Now <FiArrowRight />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
