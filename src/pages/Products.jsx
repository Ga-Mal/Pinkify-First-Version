import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../utils/client-subapase";
import Swal from "sweetalert2";
import useStore from "../zustand/store";

export default function Products() {
  const [products, setProducts] = useState([]); // المنتجات المفلترة
  const [allProducts, setAllProducts] = useState([]); // النسخة الأصلية للمنتجات
  const [categories, setCategories] = useState([]); // الأصناف اللي هتيجي من الداتابيز
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      
      // بنجيب المنتجات والأصناف في نفس الوقت
      const [productsRes, categoriesRes] = await Promise.all([
        supabase.from("products").select("*"),
        supabase.from("category").select("*").order("name", { ascending: true })
      ]);

      if (productsRes.error) throw productsRes.error;
      if (categoriesRes.error) throw categoriesRes.error;

      setProducts(productsRes.data || []);
      setAllProducts(productsRes.data || []);
      
      // بنحط "All" كأول عنصر في المصفوفة وبنضيف عليه الأصناف اللي جت من الداتابيز
      const dynamicCategories = [{ id: 'all-id', name: "All" }, ...(categoriesRes.data || [])];
      setCategories(dynamicCategories);

    } catch (err) {
      console.error("Error fetching data:", err.message);
      setError("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeCategory = (categoryName) => {
    setActiveCategory(categoryName);
    
    if (categoryName === "All") {
      setProducts(allProducts);
    } else {
      const filteredData = allProducts.filter(
        (item) => item.product_category === categoryName
      );
      setProducts(filteredData);
    }
  };

  const handleAddToCart = (product) => {
    if (product) {
      addToCart(product);
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Added to Cart!",
        showConfirmButton: false,
        timer: 1500,
        toast: true,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-primary text-xl font-bold animate-pulse">
          Loading Products...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-lg font-bold">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto my-15">
        <h1 className="text-3xl font-bold text-center text-primary mb-10">
          Our Exclusive Products
        </h1>

        {/* Categories Buttons */}
        <div className="flex flex-wrap justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleChangeCategory(cat.name)}
              className={`${
                activeCategory === cat.name 
                ? "bg-purple-600 text-white" 
                : "bg-transparent text-gray-700"
              } border-purple-500 border py-2 px-6 rounded-full transition-all duration-300 m-2 cursor-pointer hover:bg-purple-600 hover:text-white font-medium`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            No products found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white w-[80%] mx-auto md:w-full rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full"
              >
                <div className="h-50 overflow-hidden relative group">
                  <img
                    src={
                      product.product_imageURL ||
                      "https://via.placeholder.com/300?text=No+Image"
                    }
                    alt={product.product_name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex flex-col grow">
                  <h2 className="text-lg font-bold text-gray-800 text-center  mb-5 leading-tight">
                    {product.product_name} 
                  </h2>
                  <div className="mb-2">
                    <p className="bg-purple-300 w-fit text-gray-900 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {product.product_category}
                    </p>
                    <p className="text-lg text-right font-bold text-gray-900">
                      EGP {Number(product.product_price).toFixed(2)}
                    </p>
                  </div>

                  <div className="w-full flex gap-x-2 mt-auto">
                    <Link
                      to={`/products/${product.id}`}
                      className="w-[50%] text-center bg-purple-600 hover:bg-purple-800 text-white text-sm font-semibold py-2 px-4 rounded transition-colors"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-[50%] text-center cursor-pointer bg-gray-800 hover:bg-black text-white text-sm font-semibold py-2 px-4 rounded transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}