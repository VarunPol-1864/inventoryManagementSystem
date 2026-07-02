import api from "../Api/api.jsx";
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { OrdersSchema } from "../../schemas/OrdersSchema.jsx";
const Orders = () => {
  const [data, setData] = useState([]);

  const initialValues = {
    date: "",
    user_id: "",
  };

  const PostData = async (data) => {
    try {
      await api.post("/orders", data);
    } catch (err) {
      alert("Saving Order Failed!", err);
    }
  };

  const { values, touched, errors, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: OrdersSchema,
      validateOnChange: true,
      validateOnBlur: true,
      onSubmit: async (values, action) => {
        console.log(values);
        await PostData(values);
        action.resetForm();
      },
    });

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await api.get("/users");
        const users = res.data;
        setData(users);
      } catch (err) {
        alert("Fetching Failed!", err);
      }
    };
    getData();
  }, []);

  return (
    <>
      <div className="container mx-auto text-center mt-4 mb-2 rounded-3xl w-3/4">
        <h1 className="text-3xl text-amber-500 font-bold tracking-tight">
          Stock Purchase
        </h1>
      </div>

      <form
        className="container mx-auto border border-gray-200  bg-white gap-4 p-4 rounded-2xl grid grid-cols-12 w-3/4 lg:w-1/2 transition-all hover:shadow-lg"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col items-center justify-center border border-gray-100 bg-gray-50 p-3 rounded-xl md:col-span-6 lg:col-span-6 col-span-12 transition-all hover:shadow-sm">
          <label
            htmlFor="date"
            className="text-gray-600 text-sm font-semibold mb-1"
          >
            Order Date
          </label>
          <div className="flex flex-col items-center justify-center w-full">
            <div className="flex justify-center">
              {errors.date && touched.date ? (
                <p className="text-red-700 font-bold text-sm">{errors.date}</p>
              ) : null}
            </div>
            <input
              type="date"
              id="date"
              name="date"
              value={values.date}
              onChange={handleChange}
              onBlur={handleBlur}
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none w-full bg-white transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center border border-gray-100 bg-gray-50 p-3 rounded-xl md:col-span-6 lg:col-span-6 col-span-12 transition-all hover:shadow-sm">
          <label
            htmlFor="user_id"
            className="text-gray-600 text-sm font-semibold mb-1"
          >
            Ordered By (Name)
          </label>
          <div className="flex flex-col items-center justify-center w-full">
            <div className="flex justify-center">
              {errors.user_id && touched.user_id ? (
                <p className="text-red-700 font-bold text-sm">
                  {errors.user_id}
                </p>
              ) : null}
            </div>
            <select
              id="user_id"
              name="user_id"
              value={values.user_id}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Select User"
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none w-full lg:w-5/6 bg-white transition-all text-sm"
            >
              <option value="">Select User</option>
              {data.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="col-span-12 flex justify-center mt-2">
          <button
            className="bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-2 px-8 rounded-lg shadow-md transform transition-all  text-sm"
            type="submit"
          >
            Save Order
          </button>
        </div>
      </form>
    </>
  );
};

export default Orders;
