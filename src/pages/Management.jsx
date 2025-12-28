import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { supabase } from "../utils/client-subapase";
import CategoryManager from "../components/management/CategoryManager";
import ProductManager from "../components/management/ProductManager";

export default function Management() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from("category")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      Swal.fire("Error", "Failed to fetch categories", "error");
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mt-10 mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-primary text-purple-700">
            Product Management
          </h1>
          <p className="text-gray-500">
            Manage your store inventory and categories.
          </p>
        </div>

        <CategoryManager
          categories={categories}
          setCategories={setCategories}
        />

        <div className="my-8 border-t border-gray-200"></div>

        <ProductManager categories={categories} />
      </div>
    </div>
  );
}
