import api from "../Api/api.jsx";
import { useState, useEffect } from "react";
import { itemsSchema } from "../../schemas/itemsSchema.jsx";
import { useFormik } from "formik";
import { MdList } from "react-icons/md";
import { MdInventory, MdCategory, MdScale } from "react-icons/md";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaSave } from "react-icons/fa";
const Items = () => {
  const [units, setUnits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [data, setData] = useState([]);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [editItemId, seteditItemId] = useState(null);
  const [editItemValue, seteditItemValue] = useState({
    name: "",
    category_id: "",
    unit_id: "",
  });
  useEffect(() => {
    const getUnits = async () => {
      try {
        const res = await api.get("/units");
        const data = res.data;
        setUnits(data);
      } catch (err) {
        console.error(err);
      }
    };
    const getCategories = async () => {
      try {
        const res = await api.get("/categories");
        const data = res.data;
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };
    getUnits();
    getCategories();
    getData();
  }, []);

  const handleEditClick = (item) => {
    seteditItemId(item.id);
    seteditItemValue({
      name: item.name,
      category_id: Number(item.category_id),
      unit_id: Number(item.unit_id),
    });
  };

  const handleInLineUpdate = async (id) => {
    try {
      await api.put(`/items/${id}`, editItemValue);
      seteditItemId(null);
      await getData();
    } catch (err) {
      alert("Update Failed!", err);
    }
  };

  const handleDelete = (item) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };
  const confirmDelete = async () => {
    try {
      await api.delete(`/items/${selectedItem.id}`);
      setIsDeleteModalOpen(false);
      getData();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  const postData = async (data) => {
    try {
      await api.post("/items", data);
    } catch (err) {
      alert(err.message);
    }
  };

  async function getData() {
    try {
      const res = await api.get("/items");
      const data = res.data;
      setData(data);
    } catch (err) {
      alert(err.message);
    }
  }

  const initialValues = {
    name: "",
    category_id: "",
    unit_id: "",
  };
  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: itemsSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        const newvalues = {
          ...values,
          category_id: Number(values.category_id),
          unit_id: Number(values.unit_id),
        };
        await postData(newvalues);

        action.resetForm();
        await getData();
      },
    });
  return (
    <>
      <div className="w-full max-w-6xl mx-auto p-4 shadow-black shadow-sm rounded-4xl">
        <div className="mb-6 flex justify-center items-center gap-3">
          <div className="flex items-center gap-2 font-semibold text-gray-700">
            <MdList className="text-5xl text-amber-400 font-bold" />
            <span className="text-2xl">Add Items</span>
          </div>
        </div>
        <form
          className="w-full max-w-5xl mx-auto flex flex-col gap-y-4 bg-yellow-100 p-3.5 sm:p-6 rounded-2xl border border-amber-100 shadow-sm md:grid md:grid-cols-12 md:gap-x-6 md:gap-y-5 box-border"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col justify-center items-center gap-1.5 md:col-span-4">
            <label
              htmlFor="name"
              className="flex items-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <span className="text-sm md:text-base">Item Name</span>
            </label>

            <div className="w-full">
              {errors.name && touched.name && (
                <p className="text-red-700 font-bold text-[11px] mb-1 animate-pulse wrap-break-word">
                  {errors.name}
                </p>
              )}

              <input
                type="text"
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter Item Name"
                className={`w-full px-3 sm:px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border ${
                  errors.name && touched.name
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              />
            </div>
          </div>

          <div className="w-full flex flex-col justify-center items-center gap-1.5 md:col-span-4">
            <label
              htmlFor="category_id"
              className="flex items-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <span className="text-sm md:text-base">Category</span>
            </label>

            <div className="w-full">
              {errors.category_id && touched.category_id && (
                <p className="text-red-700 font-bold text-[11px] mb-1 animate-pulse wrap-break-word">
                  {errors.category_id}
                </p>
              )}

              <select
                id="category_id"
                name="category_id"
                value={values.category_id}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-3 sm:px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border cursor-pointer ${
                  errors.category_id && touched.category_id
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="w-full flex flex-col justify-center items-center gap-1.5 md:col-span-4">
            <label
              htmlFor="unit_id"
              className="flex items-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <span className="text-sm md:text-base">Unit</span>
            </label>

            <div className="w-full">
              {errors.unit_id && touched.unit_id && (
                <p className="text-red-700 font-bold text-[11px] mb-1 animate-pulse wrap-break-word">
                  {errors.unit_id}
                </p>
              )}

              <select
                id="unit_id"
                name="unit_id"
                value={values.unit_id}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-3 sm:px-4 py-2.5 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border cursor-pointer ${
                  errors.unit_id && touched.unit_id
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              >
                <option value="">Select Unit</option>
                {units.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="w-full flex justify-center mt-2 sm:mt-4 md:col-span-12">
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 px-10 rounded-xl shadow-md transition-all active:scale-95 text-xs sm:text-sm md:text-base tracking-wide"
            >
              Save Item
            </button>
          </div>
        </form>
      </div>
      <div>
        <ul className="space-y-4 p-2 md:p-4">
          {data &&
            data.map((item) => (
              <li
                key={item.id}
                className="flex flex-col lg:flex-row items-center justify-between p-4 md:p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 gap-6 w-full lg:w-11/12 mx-auto"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full">
                  <div className="flex items-start gap-3 group">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                      <MdInventory size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                        Item Name
                      </p>
                      {editItemId === item.id ? (
                        <input
                          type="text"
                          className="w-full border-b-2 border-blue-500 bg-blue-50 px-2 py-1 outline-none rounded-t-md text-sm font-medium"
                          value={editItemValue.name}
                          onChange={(e) =>
                            seteditItemValue({
                              ...editItemValue,
                              name: e.target.value,
                            })
                          }
                          autoFocus
                        />
                      ) : (
                        <p className="text-base font-bold text-gray-800 truncate">
                          {item.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 group">
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-110 transition-transform">
                      <MdCategory size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                        Category
                      </p>
                      {editItemId === item.id ? (
                        <select
                          className="w-full border-b-2 border-amber-500 bg-amber-50 px-2 py-1 outline-none text-sm font-medium rounded-t-md cursor-pointer"
                          value={editItemValue.category_id}
                          onChange={(e) =>
                            seteditItemValue({
                              ...editItemValue,
                              category_id: Number(e.target.value),
                            })
                          }
                        >
                          <option value="">Select Category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="inline-block px-3 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase">
                          {item.category?.name || "Uncategorized"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 group">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl group-hover:scale-110 transition-transform">
                      <MdScale size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                        Unit
                      </p>
                      {editItemId === item.id ? (
                        <select
                          className="w-full border-b-2 border-purple-500 bg-purple-50 px-2 py-1 outline-none text-sm font-medium rounded-t-md cursor-pointer"
                          value={editItemValue.unit_id}
                          onChange={(e) =>
                            seteditItemValue({
                              ...editItemValue,
                              unit_id: Number(e.target.value),
                            })
                          }
                        >
                          <option value="">Select Unit</option>
                          {units.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <p className="text-sm font-semibold text-gray-600 italic">
                          {item.unit?.name || "N/A"}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full lg:w-auto border-t lg:border-none pt-4 lg:pt-0">
                  {editItemId === item.id ? (
                    <div className="flex gap-2 w-full justify-end">
                      <button
                        onClick={() => handleInLineUpdate(item.id)}
                        className="flex items-center justify-center gap-2 flex-1 px-5 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-md active:scale-95"
                      >
                        <FaSave /> <span>Save</span>
                      </button>
                      <button
                        onClick={() => seteditItemId(null)}
                        className="flex items-center justify-center gap-2 flex-1 px-5 py-2 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all active:scale-95"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2 w-full justify-center">
                      <button
                        onClick={() => handleEditClick(item)}
                        className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white font-bold rounded-xl transition-all text-sm active:scale-95"
                      >
                        <FiEdit /> <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-bold rounded-xl transition-all text-sm active:scale-95"
                      >
                        <FiTrash2 /> <span>Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
        </ul>
      </div>
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md border border-gray-100">
            <div className="flex items-center gap-3 text-red-600 mb-4">
              <FiTrash2 size={24} />
              <h3 className="text-xl font-bold">Confirm Delete</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-bold text-gray-800">
                "{selectedItem?.name}"
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-200"
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Items;
