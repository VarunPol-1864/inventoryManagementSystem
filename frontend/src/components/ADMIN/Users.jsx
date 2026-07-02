import { FaUser, FaPhoneAlt, FaLock, FaUserPlus } from "react-icons/fa";
import { useFormik } from "formik";
import { userShema } from "../../schemas/userSchema.jsx";
import { useState, useEffect } from "react";
import api from "../Api/api.jsx";
import { FaIdBadge, FaEdit, FaTrashAlt } from "react-icons/fa";
import Alert from "@mui/material/Alert";

const Users = () => {
  const [data, setData] = useState([]);
  // const [isModalOpen, setisModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState({
    id: "",
    name: "",
    mobile: "",
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({ name: "", mobile: "" });

  // const handleEditClick = (user) => {
  //   setSelectedUser(user);
  //   console.log(selectedUser);
  //   setisModalOpen(true);
  // };

  const initialValues = {
    name: "",
    mobile: "",
    password: "",
  };
  const postData = async (data) => {
    try {
      await api.post("/users", data);
    } catch (err) {
      alert(`Error creating user: ${err.message}`);
    }
  };
  const getData = async () => {
    try {
      const res = await api.get("/users");
      return res.data;
    } catch (err) {
      alert(err);
      return [];
    }
  };

  // const handleUpdate = async () => {
  //   try {
  //     console.log("B", selectedUser);
  //     updateData(selectedUser.id);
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
  //     console.log("A", selectedUser);
  //     await api.put(`/users/${id}`, selectedUser);
  //   } catch (err) {
  //     alert(`Updating Failed! ${err}`);
  //   }
  // };

  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditValues({ name: user.name, mobile: user.mobile });
  };

  const handleInlineUpdate = async (id) => {
    try {
      await api.put(`/users/${id}`, editValues);
      setEditingId(null);
      const refreshedData = await getData();
      setData(refreshedData);
    } catch (err) {
      alert("Update failed!", err);
    }
  };

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  // const deleteData = async (id) => {
  //   try {
  //     console.log("D", id);
  //     await api.delete(`/users/${id}`);
  //     const newDataList = await getData();
  //     setData(newDataList);
  //   } catch (err) {
  //     alert(`Deleting Failed! ${err}`);
  //   }
  // };
  const deleteData = async () => {
    try {
      const id = selectedUser.id; // Pull ID from existing state
      await api.delete(`/users/${id}`);

      setIsDeleteModalOpen(false);
      const newDataList = await getData();
      setData(newDataList);
    } catch (err) {
      alert(`Deleting Failed! ${err}`);
    }
  };

  useEffect(() => {
    const getUsers = async () => {
      const users = await getData();
      if (users.length !== 0) setData(users);
      else setData([]);
    };
    getUsers();
  }, []);

  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: userShema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        await postData(values);
        // setShow(!show);
        const users = await getData();
        console.log(users);
        setData(users);
        action.resetForm();
      },
    });
  return (
    <>
      <div className="w-full max-w-6xl mx-auto p-4 shadow-black shadow-sm rounded-4xl">
        <div className="mb-6 flex justify-center items-center gap-3">
          <FaUserPlus className="text-2xl text-blue-700" />
          <h2 className="text-2xl font-bold text-blue-700 text-center">
            Add New User
          </h2>
        </div>
        <form
          className="w-full max-w-5xl mx-auto flex flex-col gap-y-4 bg-yellow-100 p-3.5 sm:p-6 rounded-2xl border border-amber-100 shadow-sm md:grid md:grid-cols-12 md:gap-x-6 md:gap-y-5 box-border"
          onSubmit={handleSubmit}
        >
          <div className="w-full flex flex-col gap-1.5 md:col-span-4">
            <label
              htmlFor="name"
              className="flex items-center justify-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <FaUser className="text-amber-500 shrink-0 text-xs sm:text-sm" />{" "}
              Name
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
                placeholder="Enter full name"
                className={`w-full px-3 sm:px-4 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border ${
                  errors.name && touched.name
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              />
            </div>
          </div>

          <div className="w-full flex flex-col gap-1.5 md:col-span-4">
            <label
              htmlFor="mobile"
              className="flex items-center justify-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <FaPhoneAlt className="text-amber-500 shrink-0 text-xs sm:text-sm" />{" "}
              Mobile
            </label>

            <div className="w-full">
              {errors.mobile && touched.mobile && (
                <p className="text-red-700 font-bold text-[11px] mb-1 animate-pulse wrap-break-word"></p>
              )}

              <input
                type="text"
                id="mobile"
                name="mobile"
                value={values.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter mobile number"
                className={`w-full px-3 sm:px-4 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border ${
                  errors.mobile && touched.mobile
                    ? "border-red-400 focus:ring-red-200"
                    : "border-amber-200 focus:ring-blue-600 focus:border-transparent"
                }`}
              />
            </div>
          </div>

          <div className="w-full flex flex-col gap-1.5 md:col-span-4">
            <label
              htmlFor="password"
              className="flex items-center justify-center gap-2 font-semibold text-gray-700 text-xs sm:text-sm md:text-base"
            >
              <FaLock className="text-amber-500 shrink-0 text-xs sm:text-sm" />{" "}
              Password
            </label>

            <div className="w-full">
              {errors.password && touched.password && (
                <p className="text-red-700 font-bold text-[11px] mb-1 animate-pulse wrap-break-word">
                  {errors.password}
                </p>
              )}

              <input
                type="password"
                id="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Create password"
                className={`w-full px-3 sm:px-4 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 transition-all text-xs sm:text-sm box-border ${
                  errors.password && touched.password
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
              Save User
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
                  <div className="w-[95%] md:w-3/4 my-2 p-4 md:p-5 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 bg-white transition-all">
                    <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                      <div className="flex items-center gap-2 justify-start md:justify-center md:min-w-12.5">
                        <h2 className="rounded-full w-8 h-8 flex items-center justify-center border border-yellow-100 bg-yellow-200 text-sm font-bold text-slate-800">
                          {index + 1}
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 w-full px-1">
                        <div className="flex flex-col gap-1.5 justify-center">
                          <label className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider text-gray-400 md:hidden">
                            <FaUser className="text-blue-500" /> Full Name
                          </label>

                          <div className="flex items-center gap-2.5 w-full">
                            <FaUser className="text-blue-600 text-base shrink-0 hidden md:block" />

                            {editingId === item.id ? (
                              <input
                                type="text"
                                className="w-full border-b-2 border-blue-500 bg-blue-50/50 px-2 py-1.5 text-sm outline-none rounded-t-md font-medium tracking-wide focus:bg-blue-50 transition-all"
                                value={editValues.name}
                                onChange={(e) =>
                                  setEditValues({
                                    ...editValues,
                                    name: e.target.value,
                                  })
                                }
                                autoFocus
                              />
                            ) : (
                              <h2 className="text-base font-semibold text-slate-800 break-all text-left">
                                {item.name}
                              </h2>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 justify-center">
                          <label className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider text-gray-400 md:hidden">
                            <FaPhoneAlt className="text-green-500" /> Contact
                            Number
                          </label>

                          <div className="flex items-center gap-2.5 w-full">
                            <FaPhoneAlt className="text-green-600 text-base shrink-0 hidden md:block" />

                            {editingId === item.id ? (
                              <input
                                type="text"
                                className="w-full border-b-2 border-green-500 bg-green-50/50 px-2 py-1.5 text-sm outline-none rounded-t-md font-medium tracking-wide focus:bg-green-50 transition-all"
                                value={editValues.mobile}
                                onChange={(e) =>
                                  setEditValues({
                                    ...editValues,
                                    mobile: e.target.value,
                                  })
                                }
                              />
                            ) : (
                              <h2 className="text-base font-medium text-slate-700 tracking-wide text-left">
                                {item.mobile}
                              </h2>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 md:pt-0 border-t border-slate-100 md:border-none mt-2 md:mt-0 w-full md:w-auto">
                        {editingId === item.id ? (
                          <div className="grid grid-cols-2 gap-2 w-full md:flex md:w-auto">
                            <button
                              className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm"
                              onClick={() => handleInlineUpdate(item.id)}
                            >
                              <FaEdit className="text-xs" /> Save
                            </button>

                            <button
                              className="bg-gray-400 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-gray-500 active:scale-95 transition-all text-center shadow-sm"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-2 w-full md:flex md:w-auto">
                            <button
                              className="flex items-center justify-center gap-2 border-2 border-green-500 bg-white text-green-700 hover:bg-green-500 hover:text-white px-4 py-1.5 rounded-xl text-sm font-bold transition-all active:scale-95 shadow-sm"
                              onClick={() => handleEditClick(item)}
                            >
                              <FaEdit className="text-xs" /> <span>Edit</span>
                            </button>

                            <button
                              className="flex items-center justify-center gap-2 border-2 border-red-500 bg-white text-red-700 hover:bg-red-500 hover:text-white px-4 py-1.5 rounded-xl text-sm font-bold transition-all active:scale-95 shadow-sm"
                              onClick={() => handleDeleteClick(item)}
                            >
                              <FaTrashAlt className="text-xs" />{" "}
                              <span>Delete</span>
                            </button>
                          </div>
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
                No users found in the database.
              </p>
              <p className="text-sm text-gray-800 font-semibold">
                Add a new user above to get started!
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
                <FaEdit /> Edit User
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
                  value={selectedUser.name}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, name: e.target.value })
                  }
                  className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Mobile
                </label>
                <input
                  type="text"
                  value={selectedUser.mobile}
                  onChange={(e) =>
                    setSelectedUser({ ...selectedUser, mobile: e.target.value })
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
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-red-600 p-6 text-white flex items-center gap-3">
              <FaTrashAlt className="text-xl" />
              <h3 className="text-xl font-bold">Confirm Deletion</h3>
            </div>

            <div className="p-6">
              <p className="text-gray-600 text-lg">
                Are you sure you want to delete user{" "}
                <span className="font-bold text-gray-900">
                  "{selectedUser.name}"
                </span>
              </p>
              <p className="text-sm text-red-500 mt-2 font-medium">
                This action is permanent and cannot be undone.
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

export default Users;
