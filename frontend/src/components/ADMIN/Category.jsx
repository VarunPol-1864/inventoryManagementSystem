import {
  FaUser,
  FaPhoneAlt,
  FaLock,
  FaUserPlus,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import { useFormik } from "formik";
import { categoriesSchema } from "../../schemas/categoriesSchema.jsx";
import { BiCategory } from "react-icons/bi";
import api from "../Api/api.jsx";
import { FaIdBadge, FaEdit, FaTrashAlt } from "react-icons/fa";
import { useState, useEffect } from "react";

const Categories = () => {
  const [data, setData] = useState([]);
  // const [isModalOpen, setisModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState({
    name: "",
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [editCategoryId, seteditCategoryId] = useState(null);
  const [editCategoryValue, seteditCategoryValue] = useState({ name: "" });

  // const handleEditClick = (user) => {
  //   setSelectedCategory(user);
  //   console.log(selectedCategory);
  //   setisModalOpen(true);
  // };

  const getData = async () => {
    try {
      const res = await api.get("/categories");
      return res.data;
    } catch (err) {
      alert(err);
      return [];
    }
  };

  // const handleUpdate = async () => {
  //   try {
  //     console.log("B", selectedCategory);
  //     updateData(selectedCategory.id);
  //     alert("User updated successfully!");
  //     setisModalOpen(false);
  //     const updatedUserList = await getData();
  //     setData(updatedUserList);
  //   } catch (err) {
  //     alert("Update failed", err);
  //   }
  // };

  // const updateData = async (id) => {
  //   try {
  //     console.log("A", selectedCategory);
  //     await api.put(`/categories/${id}`, selectedCategory);
  //   } catch (err) {
  //     alert(`Updating Failed! ${err}`);
  //   }
  // };

  const handleEditClick = (category) => {
    seteditCategoryId(category.id);
    seteditCategoryValue({ name: category.name });
  };

  const handleInlineUpdate = async (id) => {
    try {
      await api.put(`categories/${id}`, editCategoryValue);
      seteditCategoryId(null);
      const refereshedData = await getData();
      setData(refereshedData);
    } catch (err) {
      alert("Update Failed!", err);
    }
  };
  const handleDeleteClick = (category) => {
    setSelectedCategory(category);
    setIsDeleteModalOpen(true);
  };

  const deleteData = async () => {
    try {
      const id = selectedCategory.id;
      console.log("D", id);
      await api.delete(`/categories/${id}`);

      setIsDeleteModalOpen(false); // Close modal
      const newDataList = await getData();
      setData(newDataList);
    } catch (err) {
      alert(`Deleting Failed! ${err}`);
    }
  };

  // const deleteData = async (id) => {
  //   try {
  //     console.log("D", id);
  //     await api.delete(`/categories/${id}`);
  //     const newDataList = await getData();
  //     setData(newDataList);
  //   } catch (err) {
  //     alert(`Deleting Failed! ${err}`);
  //   }
  // };

  const initialValues = {
    name: "",
  };
  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: categoriesSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        console.log(values);
        await postData(values);
        const users = await getData();
        console.log(users);
        setData(users);
        action.resetForm();
      },
    });

  const postData = async (data) => {
    try {
      await api.post("/categories", data);
    } catch (err) {
      alert(`Error creating user: ${err.message}`);
    }
  };

  useEffect(() => {
    const getCategories = async () => {
      const categories = await getData();
      if (categories.length !== 0) setData(categories);
      else setData([]);
    };
    getCategories();
  }, []);
  return (
    <>
      <div className="w-full max-w-6xl mx-auto p-4 shadow-black shadow-sm rounded-4xl">
        <div className="mb-6 flex justify-center items-center gap-3">
          <div className="flex items-center gap-2 font-semibold text-gray-700">
            <BiCategory className="text-amber-500 text-4xl" />{" "}
            <span className="text-2xl">Add Category</span>
          </div>
        </div>
        <form
          className="w-full max-w-5xl mx-auto flex flex-col gap-y-4 bg-yellow-100 p-3.5 sm:p-6 rounded-2xl border border-amber-100 shadow-sm md:grid md:grid-cols-12 md:gap-x-6 md:gap-y-5 box-border"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col gap-1.5 md:col-span-4 md:col-start-5">
            <label
              htmlFor="name"
              className="flex flex-col  items-center  gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base justify-center md:justify-start"
            >
              <span className="text-sm md:text-base">Category Name</span>
            </label>

            <div className="w-full">
              {errors.name && touched.name && (
                <p className="text-red-700 font-bold text-[11px] mb-1 text-center md:text-left animate-pulse wrap-break-word">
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
                placeholder="Enter Category"
                className={`w-full px-3 sm:px-4 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border text-center md:text-left ${
                  errors.name && touched.name
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              />
            </div>
          </div>

          <div className="w-full flex justify-center mt-2 sm:mt-4 md:col-span-12">
            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 px-10 rounded-xl shadow-md transition-all active:scale-95 text-xs sm:text-sm md:text-base tracking-wide"
            >
              Save Category
            </button>
          </div>
        </form>
      </div>
      <div>
        <ul>
          {data.length > 0 ? (
            data.map((item, index) => {
              return (
                <li
                  key={index}
                  className="w-full flex justify-center list-none"
                >
                  <div className="container mx-auto w-[95%] md:w-3/4  my-4 p-4 md:p-5 rounded-3xl shadow-sm hover:shadow-md transition-all bg-white">
                    <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
                      <div className="flex items-center gap-2 min-w-12.5 justify-center">
                        <h2 className="rounded-full w-9 h-9 flex items-center justify-center border border-yellow-100 bg-yellow-200 font-bold">
                          {item.id}
                        </h2>
                      </div>

                      <div className="flex items-center gap-3 justify-center md:justify-start flex-1 w-full px-2">
                        <BiCategory className="text-blue-600 text-lg shrink-0" />

                        {editCategoryId === item.id ? (
                          <input
                            className="w-full border-b-2 border-blue-500 bg-blue-50 px-2 py-1 outline-none rounded-t-md animate-pulse"
                            value={editCategoryValue.name}
                            onChange={(e) =>
                              seteditCategoryValue({
                                ...editCategoryValue,
                                name: e.target.value,
                              })
                            }
                            autoFocus
                          />
                        ) : (
                          <h2 className="text-lg font-medium text-center        md:text-left break-all">
                            {item.name}
                          </h2>
                        )}
                      </div>

                      <div className="flex justify-center gap-2 w-full md:w-auto mt-2 md:mt-0">
                        {editCategoryId === item.id ? (
                          <>
                            <button
                              onClick={() => handleInlineUpdate(item.id)}
                              className="flex items-center gap-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                            >
                              <FaSave /> Save
                            </button>
                            <button
                              onClick={() => {
                                seteditCategoryId(null);
                              }}
                              className="flex items-center gap-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="flex items-center gap-2 border rounded-lg border-green-500 bg-white text-green-800 hover:bg-green-500 
                              font-semibold hover:text-black hover:font-bold px-4 py-2 transition-all duration-200 shadow-sm active:scale-95"
                              onClick={() => {
                                handleEditClick(item);
                              }}
                            >
                              <FaEdit />
                              <span>Edit</span>
                            </button>

                            <button
                              className="flex items-center gap-2 border rounded-lg border-red-500 bg-white text-red-800 font-semibold 
                              hover:bg-red-500 hover:text-black hover:font-bold px-4 py-2 transition-all duration-200 shadow-sm active:scale-95"
                              onClick={() => {
                                handleDeleteClick(item);
                              }}
                            >
                              <FaTrashAlt />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center p-10 opacity-50 m-5">
              <FaUserPlus className="text-6xl text-gray-800 mb-4" />
              <p className="text-xl  text-gray-800 font-bold">
                No categories found in the database.
              </p>
              <p className="text-sm text-gray-800 font-semibold">
                Add a new category above to get started!
              </p>
            </div>
          )}
        </ul>
      </div>
      {/* {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-blue-700 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <FaEdit /> Edit Unit
              </h3>
              <button
                onClick={() => setisModalOpen(false)}
                className="text-white/80 hover:text-white text-2xl"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={selectedCategory.name}
                  onChange={(e) =>
                    setSelectedCategory({
                      ...selectedCategory,
                      name: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>
            </div>

            <div className="p-6 bg-gray-50 flex gap-3">
              <button
                onClick={() => setisModalOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="flex-1 px-4 py-2 bg-blue-700 text-white rounded-xl hover:bg-blue-800 font-bold shadow-lg shadow-blue-200"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )} */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 border border-red-100">
            <div className="bg-red-600 p-6 text-white flex items-center gap-3">
              <FaTrashAlt className="text-xl" />
              <h3 className="text-xl font-bold">Confirm Deletion</h3>
            </div>

            <div className="p-6">
              <p className="text-gray-600 text-lg">
                Are you sure you want to delete the category{" "}
                <span className="font-bold text-gray-900">
                  "{selectedCategory.name}"
                </span>
                ?
              </p>
              <p className="text-sm text-red-500 mt-2 font-medium">
                Warning: Deleting this category may affect inventory items
                linked to it.
              </p>
            </div>

            <div className="p-6 bg-gray-50 flex gap-3">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={deleteData}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg shadow-red-200 transition-all active:scale-95"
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

export default Categories;
