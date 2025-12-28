import Swal from "sweetalert2";
import { supabase } from "../../utils/client-subapase";
import { uploadFile } from "../../utils/uploadFile";

export default function CategoryManager({ categories, setCategories }) {
  const handleAddCategory = async () => {
    const { value: formValues } = await Swal.fire({
      title: "Add New Category",
      html:
        '<div style="text-align:left; font-size:14px; margin-bottom:5px;">Category Name:</div>' +
        '<input id="cat-name" class="swal2-input" style="margin-top:0;" placeholder="e.g. Dresses">' +
        '<div style="text-align:left; font-size:14px; margin-bottom:5px; margin-top:15px;">Category Image:</div>' +
        '<input id="cat-image" type="file" class="swal2-file" accept="image/*">',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonColor: "#7c3aed",
      preConfirm: () => {
        const name = document.getElementById("cat-name").value;
        const file = document.getElementById("cat-image").files[0];
        if (!name) {
          Swal.showValidationMessage("Please enter a category name");
          return false;
        }
        return { name, file };
      },
    });

    if (formValues) {
      try {
        Swal.fire({
          title: "Processing...",
          allowOutsideClick: false,
          didOpen: () => Swal.showLoading(),
        });

        let imageUrl = null;
        if (formValues.file) {
          imageUrl = await uploadFile(formValues.file, "categories");
        }

        const { data, error } = await supabase
          .from("category")
          .insert([{ name: formValues.name, image_url: imageUrl }])
          .select();

        if (error) throw error;

        setCategories([...categories, data[0]]);
        Swal.fire("Saved!", "Category added successfully", "success");
      } catch (error) {
        Swal.fire("Error", error.message, "error");
      }
    }
  };

  const handleDeleteCategory = async (id, name) => {
    const result = await Swal.fire({
      title: `Delete "${name}"?`,
      text: "This might affect products assigned to this category!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      const { error } = await supabase.from("category").delete().eq("id", id);
      if (error) {
        Swal.fire("Error", error.message, "error");
      } else {
        setCategories(categories.filter((c) => c.id !== id));
        Swal.fire("Deleted!", "Category removed", "success");
      }
    }
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-700">Categories</h2>
        <button
          onClick={handleAddCategory}
          className="bg-green-600 hover:bg-green-700 cursor-pointer text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all text-sm">
          + Manage Categories
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <span
            key={cat.id}
            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-lg flex items-center gap-2 border border-gray-200">
            {cat.image_url && (
              <img
                src={cat.image_url}
                className="w-8 h-8 rounded-full object-cover"
                alt=""
              />
            )}
            {cat.name}
            <button
              onClick={() => handleDeleteCategory(cat.id, cat.name)}
              className="text-red-500 hover:text-red-700 font-bold cursor-pointer">
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
