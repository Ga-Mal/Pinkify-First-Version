import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { supabase } from "../../utils/client-subapase";
import { uploadFile } from "../../utils/uploadFile";

export default function ProductManager({ categories }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    product_name: "",
    product_price: "",
    product_description: "",
    product_category: "",
    product_imageURL: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        product_name: "",
        product_price: "",
        product_description: "",
        product_category: "",
        product_imageURL: "",
      });
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUploading(true);
      let imageURL = formData.product_imageURL;
      if (imageFile) imageURL = await uploadFile(imageFile, "products");

      const payload = { ...formData, product_imageURL: imageURL };

      if (editingProduct) {
        const { error } = await supabase
          .from("products")
          .update(payload)
          .eq("id", editingProduct.id);
        if (error) throw error;
        setProducts((prev) =>
          prev.map((p) =>
            p.id === editingProduct.id ? { ...p, ...payload } : p
          )
        );
        Swal.fire("Updated!", "Product updated successfully", "success");
      } else {
        const { data, error } = await supabase
          .from("products")
          .insert([payload])
          .select()
          .single();
        if (error) throw error;
        setProducts((prev) => [data, ...prev]);
        Swal.fire("Created!", "Product created successfully", "success");
      }
      closeModal();
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const { error } = await supabase.from("products").delete().eq("id", id);
        if (!error) {
          setProducts(products.filter((p) => p.id !== id));
          Swal.fire("Deleted!", "Product has been deleted.", "success");
        }
      }
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-700">Products List</h2>
        <button
          onClick={() => openModal()}
          className="bg-purple-600 hover:bg-purple-800 cursor-pointer text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all flex items-center gap-2 text-sm">
          <span>+</span> Add Product
        </button>
      </div>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-100">
        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Loading products...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-purple-200 text-gray-600 text-sm uppercase border-b border-gray-200">
                  <th className="p-4">Image</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <img
                        src={
                          product.product_imageURL ||
                          "https://via.placeholder.com/100"
                        }
                        alt=""
                        className="h-12 w-12 object-cover rounded-md"
                      />
                    </td>
                    <td className="p-4 font-medium text-gray-800">
                      {product.product_name}
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                      {product.product_category}
                    </td>
                    <td className="p-4 font-bold text-purple-600">
                      L.E {product.product_price}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openModal(product)}
                        className="text-blue-600 cursor-pointer hover:text-blue-800 font-medium text-sm px-3 py-1 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-800 cursor-pointer font-medium text-sm px-3 py-1 bg-red-50 hover:bg-red-100 rounded-md transition-colors">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-gray-700 text-white rounded-xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh]">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={closeModal}
                className="text-red-500 hover:text-red-800 hover:cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  name="product_name"
                  value={formData.product_name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg text-white outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-1">
                    Price (L.E)
                  </label>
                  <input
                    type="number"
                    name="product_price"
                    value={formData.product_price}
                    onChange={handleInputChange}
                    required
                    step="0.01"
                    className="w-full px-3 py-2 border rounded-lg text-white outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-1">
                    Category
                  </label>
                  <select
                    name="product_category"
                    value={formData.product_category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-purple-500">
                    <option value="">Choose category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Product Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Description
                </label>
                <textarea
                  name="product_description"
                  value={formData.product_description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border rounded-lg text-white outline-none focus:ring-2 focus:ring-purple-500"></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 cursor-pointer py-2 bg-gray-500 hover:bg-gray-800 rounded-lg font-medium">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 cursor-pointer py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium disabled:opacity-50">
                  {uploading
                    ? "Processing..."
                    : editingProduct
                    ? "Update Product"
                    : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
