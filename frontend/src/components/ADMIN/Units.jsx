import { FaUser, FaPhoneAlt, FaLock, FaUserPlus } from "react-icons/fa";
import { useFormik } from "formik";
import { UnitsSchema } from "../../schemas/UnitsSchema.jsx";
import { FaBalanceScale } from "react-icons/fa";
import api from "../Api/api.jsx";
import { FaIdBadge, FaEdit, FaTrashAlt } from "react-icons/fa";
import { useState, useEffect } from "react";

const Units = () => {
  const [data, setData] = useState([]);
  // const [isModalOpen, setisModalOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState({
    name: "",
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [editId, seteditId] = useState(null);
  const [editValue, seteditValue] = useState({ name: "" });

  // const handleEditClick = (user) => {
  //   setSelectedUnit(user);
  //   console.log(selectedUnit);
  //   setisModalOpen(true);
  // };

  const getData = async () => {
    try {
      const res = await api.get("/units");
      return res.data;
    } catch (err) {
      alert(err);
      return [];
    }
  };

  // const handleUpdate = async () => {
  //   try {
  //     console.log("B", selectedUnit);
  //     updateData(selectedUnit.id);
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
  //     console.log("A", selectedUnit);
  //     await api.put(`/units/${id}`, selectedUnit);
  //   } catch (err) {
  //     alert(`Updating Failed! ${err}`);
  //   }
  // };

  const handleEditClick = (item) => {
    seteditId(item.id);
    seteditValue({ name: item.name });
  };

  const handleInLineUpdate = async (id) => {
    try {
      await api.put(`/units/${id}`, editValue);
      seteditId(null);
      const refereshedData = await getData();
      setData(refereshedData);
    } catch (err) {
      alert("Update Failed", err);
    }
  };

  const handleDeleteClick = (unit) => {
    setSelectedUnit(unit);
    setIsDeleteModalOpen(true);
  };

  const deleteData = async () => {
    try {
      const id = selectedUnit.id; // Pull ID from selectedUnit

      await api.delete(`/units/${id}`);

      setIsDeleteModalOpen(false); // Close the modal
      const newDataList = await getData();
      setData(newDataList);
    } catch (err) {
      alert(`Deleting Failed! ${err}`);
    }
  };

  useEffect(() => {
    const getUsers = async () => {
      const units = await getData();
      if (units.length !== 0) setData(units);
      else setData([]);
    };
    getUsers();
  }, []);

  const initialValues = {
    name: "",
  };
  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: UnitsSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        await postData(values);
        const users = await getData();
        setData(users);
        action.resetForm();
      },
    });

  const postData = async (data) => {
    try {
      await api.post("/units", data);
    } catch (err) {
      alert(`Error creating user: ${err.message}`);
    }
  };

  return (
    <>
      <div className="w-full max-w-6xl mx-auto p-4 shadow-black shadow-sm rounded-4xl">
        <div className="mb-6 flex justify-center items-center gap-3">
          <div className="flex items-center gap-2 font-semibold text-gray-700">
            <FaBalanceScale className="text-amber-500 text-4xl" />{" "}
            <span className="text-2xl">Add Unit</span>
          </div>
        </div>
        <form
          className="w-full max-w-5xl mx-auto flex flex-col gap-y-4 bg-yellow-100 p-3.5 sm:p-6 rounded-2xl border border-amber-100 shadow-sm md:grid md:grid-cols-12 md:gap-x-6 md:gap-y-5 box-border"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col gap-1.5 md:col-span-4 md:col-start-5">
            <label
              htmlFor="name"
              className="flex flex-col items-center justify-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base  md:justify-start"
            >
              <span className="text-sm md:text-base">Unit Name</span>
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
                placeholder="Enter Unit Name"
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
              Save Unit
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
                  <div className="container mx-auto w-[95%] md:w-3/4  my-4 p-4 md:p-5 rounded-3xl shadow-sm hover:shadow-md transition-all  bg-white">
                    <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
                      <div className="flex items-center gap-2 min-w-12.5 justify-center">
                        {/* <FaIdBadge className="text-amber-500 text-xl" /> */}
                        <h2 className="rounded-full w-9 h-9 flex items-center justify-center border border-yellow-100 bg-yellow-200 font-bold">
                          {item.id}
                        </h2>
                      </div>

                      <div className="flex items-center gap-3 justify-center md:justify-start flex-1 w-full px-2">
                        <FaBalanceScale className="text-blue-600 text-lg shrink-0" />

                        {editId === item.id ? (
                          <input
                            type="text"
                            className="w-full border-b-2 border-blue-500 bg-blue-50 px-2 py-1 outline-none rounded-t-md animate-pulse"
                            value={editValue.name}
                            onChange={(e) => {
                              seteditValue({
                                ...editValue,
                                name: e.target.value,
                              });
                            }}
                            autoFocus
                          />
                        ) : (
                          <h2 className="text-lg font-medium text-center md:text-left break-all">
                            {item.name}
                          </h2>
                        )}
                      </div>

                      <div className="flex justify-center gap-2 w-full md:w-auto mt-2 md:mt-0">
                        {editId === item.id ? (
                          <>
                            <button
                              className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 transition-all flex items-center gap-2"
                              onClick={() => handleInLineUpdate(item.id)}
                            >
                              <FaEdit /> Save
                            </button>

                            <button
                              className="bg-gray-400 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-500 transition-all"
                              onClick={() => seteditId(null)}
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
                No units found in the database.
              </p>
              <p className="text-sm text-gray-800 font-semibold">
                Add a new unit above to get started!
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
                  value={selectedUnit.name}
                  onChange={(e) =>
                    setSelectedUnit({ ...selectedUnit, name: e.target.value })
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
                Are you sure you want to delete the unit{" "}
                <span className="font-bold text-gray-900">
                  "{selectedUnit.name}"
                </span>
                ?
              </p>
              <p className="text-sm text-red-500 mt-2 font-medium">
                Warning: This might affect items associated with this unit.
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
                onClick={deleteData} // Calls your actual delete API function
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

export default Units;
