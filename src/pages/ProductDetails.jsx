import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useStore from "../zustand/store";
import Swal from "sweetalert2";
import { supabase } from "../utils/client-subapase";
import { FiArrowLeft, FiShoppingBag, FiTruck, FiShield } from "react-icons/fi"; // لو مش عندك نزل react-icons

export default function ProductDetails() {
  const { productID } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0); 
  }, [productID]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", productID)
        .single();

      if (error) throw error;
      setProduct(data);
    } catch (err) {
      console.error("Error fetching product:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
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
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <Link to="/products" className="flex items-center gap-2 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
          <FiArrowLeft /> Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 pt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-600 mb-8 transition-colors group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to products</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          
          <div className="bg-gray-50 hover:bg-purple-200 transition-all duration-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src={product.product_imageURL || "https://via.placeholder.com/600?text=No+Image"}
              alt={product.product_name}
              className="w-full h-100 md:h-137.5 object-contain p-4 hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <span className="inline-block bg-purple-50 text-purple-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                {product.product_category}
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 leading-tight">
                {product.product_name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-purple-600">
                  EGP {Number(product.product_price).toFixed(2)}
                </span>
                <span className="text-gray-400 line-through text-lg">
                  {(Number(product.product_price) * 1.2).toFixed(2)} {/* سعر وهمي قبل الخصم */}
                </span>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-purple-100 pl-4 italic">
                {product.product_description || "No description available for this exclusive product."}
              </p>
            </div>

            {/* مميزات إضافية (Trust Badges) */}
            <div className="grid grid-cols-2 gap-4 mb-10 text-sm">
              <div className="flex items-center gap-3 text-gray-600">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><FiTruck size={20} /></div>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FiShield size={20} /></div>
                <span>1 Year Warranty</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <button
                onClick={handleAddToCart}
                className="flex-2 flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-800 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-purple-200 active:scale-95 cursor-pointer"
              >
                <FiShoppingBag size={20} />
                Add to Cart
              </button>
              <Link
                to="/cart"
                className="flex-1 flex items-center justify-center bg-gray-900 hover:bg-black text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg active:scale-95 text-center"
              >
                Buy Now
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}