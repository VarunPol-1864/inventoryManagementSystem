// import api from "./Api/api.jsx";
// import { useState, useEffect } from "react";
// import { stockSchema } from "./../schemas/stockSchema.jsx";
// import { useFormik, FieldArray, FormikProvider } from "formik";
// import { FaTrashAlt, FaEdit } from "react-icons/fa";
// import { useLocation } from "react-router-dom";
// import { IoClose } from "react-icons/io5";
// import { useNavigate } from "react-router-dom";
// const StockPurchase = () => {
//   const [items, setItems] = useState([]);
//   const [data, setData] = useState([]);

//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [isDeleteItemModalOpen, setIsDeleteItemModalOpen] = useState(false);
//   const [rowToRemove, setrowToRemove] = useState(null);
//   const [Id, setId] = useState(0);

//   const location = useLocation();
//   const navigate = useNavigate();

//   const editingData = location.state?.editData || null;

//   useEffect(() => {
//     const getItems = async () => {
//       try {
//         const res = await api.get("/AllItems");
//         setItems(res.data);
//       } catch (err) {
//         alert("Fetching Failed!", err);
//       }
//     };
//     const getData = async () => {
//       try {
//         const res = await api.get("/users");
//         const users = res.data;
//         setData(users);
//       } catch (err) {
//         alert("Fetching Failed!", err);
//       }
//     };

//     getData();
//     getItems();
//   }, []);

//   const handleDeleteClick = (index, remove) => {
//     setrowToRemove({ index, removeFn: remove });
//     setIsDeleteModalOpen(true);
//   };

//   const handleConfirmDelete = () => {
//     if (rowToRemove) {
//       rowToRemove.removeFn(rowToRemove.index);
//       setIsDeleteModalOpen(false);
//       setrowToRemove(null);
//     }
//   };

//   const handleDelete = (id) => {
//     setId(id);
//     setIsDeleteItemModalOpen(true);
//   };

//   const handleProceedDeleteItem = async () => {
//     try {
//       await api.delete(`/stockpurchase/${Id}`);
//       setIsDeleteItemModalOpen(false);
//       navigate("/app/stocks", { replace: true });
//     } catch (err) {
//       console.error("Delete Failed", err);
//     }
//   };

//   const handleCancel = () => {
//     formik.resetForm();
//     navigate(location.pathname, { replace: true, state: {} });
//   };

//   const formik = useFormik({
//     initialValues: {
//       date: editingData?.order?.date || "",
//       user_id: editingData?.order?.user_id || "",
//       rows: editingData
//         ? [
//             {
//               item_id: editingData.item_id,
//               unit: editingData.unit,
//               quantity: editingData.quantity,
//               rate: editingData.rate,
//               total: editingData.total,
//             },
//           ]
//         : [
//             {
//               order_id: "",
//               item_id: "",
//               unit: "",
//               quantity: "",
//               rate: "",
//               total: 0,
//             },
//           ],
//     },
//     enableReinitialize: true,
//     validationSchema: stockSchema,
//     onSubmit: async (values, action) => {
//       try {
//         if (editingData) {
//           await api.put(`/stockpurchase/${editingData.id}`, values);
//         } else {
//           await api.post("/stockpurchase", values);
//         }
//         action.resetForm();
//         navigate("/app/stocks", { replace: true, state: {} });
//       } catch (err) {
//         console.error("Save failed", err);
//       }
//     },
//   });

//   const {
//     values,
//     handleChange,
//     setFieldValue,
//     handleBlur,
//     touched,
//     errors,
//     handleSubmit,
//   } = formik;

//   const calculatedTotalAmount = values.rows.reduce((acc, cur) => {
//     return Number(acc) + Number(cur.total || 0);
//   }, 0);

//   return (
//     <>
//       <div className="container mx-auto text-center mt-4 mb-2 rounded-3xl w-3/4">
//         <h1 className="text-3xl text-amber-500 font-bold tracking-tight">
//           Stock Purchase
//         </h1>
//       </div>

//       <div className="container mx-auto border border-gray-200  bg-white gap-4 p-4 rounded-2xl grid grid-cols-12 w-3/4 lg:w-1/2 transition-all hover:shadow-lg">
//         <div className="flex flex-col items-center justify-center border border-gray-100 bg-gray-50 p-3 rounded-xl md:col-span-6 lg:col-span-6 col-span-12 transition-all hover:shadow-sm">
//           <label
//             htmlFor="date"
//             className="text-gray-600 text-sm font-semibold mb-1"
//           >
//             Order Date
//           </label>
//           <div className="flex flex-col items-center justify-center w-full">
//             <div className="flex justify-center">
//               {errors.date && touched.date ? (
//                 <p className="text-red-700 font-bold text-sm">{errors.date}</p>
//               ) : null}
//             </div>
//             <input
//               type="date"
//               id="date"
//               name="date"
//               value={values.date}
//               onChange={handleChange}
//               onBlur={handleBlur}
//               className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none w-full bg-white transition-all text-sm"
//             />
//           </div>
//         </div>

//         <div className="flex flex-col items-center justify-center border border-gray-100 bg-gray-50 p-3 rounded-xl md:col-span-6 lg:col-span-6 col-span-12 transition-all hover:shadow-sm">
//           <label
//             htmlFor="user_id"
//             className="text-gray-600 text-sm font-semibold mb-1"
//           >
//             Ordered By (Name)
//           </label>
//           <div className="flex flex-col items-center justify-center w-full">
//             <div className="flex justify-center">
//               {errors.user_id && touched.user_id ? (
//                 <p className="text-red-700 font-bold text-sm">
//                   {errors.user_id}
//                 </p>
//               ) : null}
//             </div>
//             <select
//               id="user_id"
//               name="user_id"
//               value={values.user_id}
//               onChange={handleChange}
//               onBlur={handleBlur}
//               placeholder="Select User"
//               className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none w-full lg:w-5/6 bg-white transition-all text-sm"
//             >
//               <option value="">Select User</option>
//               {data.map((u) => (
//                 <option key={u.id} value={u.id}>
//                   {u.name}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>
//       <br />
//       <hr />

//       <FormikProvider value={formik}>
//         <FieldArray name="rows">
//           {({ push, remove }) => (
//             <form
//               onSubmit={(e) => {
//                 handleSubmit(e);
//               }}
//             >
//               <table
//                 className="mx-auto bg-white text-left text-sm text-gray-700 border border-gray-200 rounded-xl shadow-sm mt-2 p-2"
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns: "minmax(900px, 1fr)",
//                   overflowX: "auto",
//                   width: "100%",
//                 }}
//               >
//                 <thead
//                   className="bg-gray-50 font-semibold text-gray-900 border-b border-gray-200"
//                   style={{ display: "grid" }}
//                 >
//                   <tr
//                     style={{
//                       display: "grid",
//                       gridTemplateColumns:
//                         "60px 1fr 100px 180px 180px 120px 120px",
//                       width: "100%",
//                     }}
//                   >
//                     <th className="px-4 py-4 text-center">No.</th>
//                     <th className="px-4 py-4 text-center">Item</th>
//                     <th className="px-4 py-4 text-center">Unit</th>
//                     <th className="px-4 py-4 text-center">Quantity</th>
//                     <th className="px-4 py-4 text-center">Rate</th>
//                     <th className="px-4 py-4 text-center">Total</th>
//                     <th className="px-4 py-4 text-center">Actions</th>
//                   </tr>
//                 </thead>

//                 <tbody
//                   className="divide-y divide-gray-100"
//                   style={{ display: "grid" }}
//                 >
//                   {values.rows.map((row, index) => (
//                     <tr
//                       key={index}
//                       className="hover:bg-gray-50 transition-colors"
//                       style={{
//                         display: "grid",
//                         gridTemplateColumns:
//                           "60px 1fr 100px 180px 180px 120px 120px",
//                         width: "100%",
//                         alignItems: "center",
//                       }}
//                     >
//                       <td className="px-4 py-4 font-medium">{index + 1}</td>

//                       <td className="px-4 py-4">
//                         {errors.rows?.[index]?.item_id &&
//                           touched.rows?.[index]?.item_id && (
//                             <p className="text-red-700 text-center font-bold text-[10px]">
//                               {errors.rows[index].item_id}
//                             </p>
//                           )}

//                         <select
//                           name={`rows.${index}.item_id`}
//                           value={row.item_id}
//                           onBlur={handleBlur}
//                           onChange={(e) => {
//                             const val = e.target.value;
//                             handleChange(e);
//                             // Logic for auto-filling Unit
//                             const selected = items.find(
//                               (i) => i.id === Number(val),
//                             );
//                             setFieldValue(
//                               `rows.${index}.unit`,
//                               selected ? selected.unit.name : "",
//                             );
//                           }}
//                           className="w-full rounded-lg border-gray-300 bg-gray-50 p-2 border outline-none focus:ring-2 focus:ring-amber-400"
//                         >
//                           <option value="">Select Item</option>
//                           {items.map((i) => (
//                             <option key={i.id} value={i.id}>
//                               {i.name}
//                             </option>
//                           ))}
//                         </select>
//                       </td>

//                       <td className="px-4 py-4 text-center">
//                         <span className="inline-block w-full py-2 font-semibold text-amber-600 bg-amber-50/50 rounded-md border border-amber-100">
//                           {row.unit || "—"}
//                         </span>
//                       </td>

//                       <td className="px-4 py-4">
//                         {errors.rows?.[index]?.quantity &&
//                           touched.rows?.[index]?.quantity && (
//                             <p className="text-red-700 text-center font-bold text-[10px]">
//                               {errors.rows[index].quantity}
//                             </p>
//                           )}
//                         <input
//                           type="number"
//                           name={`rows.${index}.quantity`}
//                           value={row.quantity}
//                           onBlur={handleBlur}
//                           placeholder="0.00"
//                           className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-blue-400"
//                           onChange={(e) => {
//                             handleChange(e);
//                             const newQnt = Number(e.target.value);
//                             const newTotal = newQnt * Number(row.rate);
//                             setFieldValue(
//                               `rows.${index}.total`,
//                               newTotal.toFixed(2),
//                             );
//                           }}
//                         />
//                       </td>

//                       <td className="px-4 py-4">
//                         {errors.rows?.[index]?.rate &&
//                           touched.rows?.[index]?.rate && (
//                             <p className="text-red-700 text-center font-bold text-[10px]">
//                               {errors.rows[index].rate}
//                             </p>
//                           )}
//                         <input
//                           type="number"
//                           name={`rows.${index}.rate`}
//                           value={row.rate}
//                           onBlur={handleBlur}
//                           placeholder="0.00"
//                           className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-blue-400"
//                           onChange={(e) => {
//                             handleChange(e);
//                             const newRate = Number(e.target.value);
//                             const newTotal = newRate * Number(row.quantity);
//                             setFieldValue(
//                               `rows.${index}.total`,
//                               newTotal.toFixed(2),
//                             );
//                           }}
//                         />
//                       </td>

//                       <td className="px-4 py-4 font-bold text-gray-900 text-center">
//                         ₹{Number(row.total).toFixed(2)}
//                       </td>

//                       <td className="px-4 py-4 text-center flex justify-center gap-2">
//                         {editingData === null ? (
//                           <button
//                             type="button"
//                             // onClick={() => remove(index)}
//                             onClick={() => {
//                               handleDeleteClick(index, remove);
//                             }}
//                             className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-600 hover:text-white transition-all"
//                           >
//                             <IoClose className="text-xl" />
//                           </button>
//                         ) : (
//                           <div className="flex justify-center gap-3">
//                             <div className="flex flex-col items-center   gap-2 justify-center ">
//                               <button
//                                 className="border border-green-500 p-2 text-green-700 rounded-lg font-bold hover:bg-green-500 hover:text-black"
//                                 type="submit"
//                               >
//                                 Save
//                               </button>
//                               <button
//                                 className="border border-red-500  text-red-700 rounded-lg font-bold hover:bg-red-500 hover:text-black p-2"
//                                 onClick={handleCancel}
//                                 type="button"
//                               >
//                                 Cancel
//                               </button>
//                             </div>
//                             <div className="flex justify-center">
//                               <button
//                                 type="button"
//                                 onClick={() => {
//                                   handleDelete(editingData.id);
//                                 }}
//                               >
//                                 <FaTrashAlt className="text-red-600 text-xl size-6 hover:translate-y-0.5" />
//                               </button>
//                             </div>
//                           </div>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>

//               <div className="flex justify-between">
//                 <div className="my-3 py-3">
//                   <h1 className="text-2xl text-amber-500 font-bold">
//                     Total Amount: ₹{calculatedTotalAmount.toFixed(2)}
//                   </h1>
//                 </div>

//                 <div className="flex justify-between gap-4 mt-4 px-2">
//                   <button
//                     className="border border-blue-400 text-blue-400  rounded-lg font-bold p-2 hover:bg-blue-600 hover:text-black hover:font-bold"
//                     type="submit"
//                   >
//                     Save Products
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       for (let i = 0; i < 5; i++) {
//                         push({
//                           item_id: "",
//                           unit: "",
//                           quantity: "",
//                           rate: "",
//                           total: 0,
//                         });
//                       }
//                     }}
//                     className="bg-green-400 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 shadow-md "
//                   >
//                     <span className="text-2xl font-bold">+</span>
//                   </button>
//                 </div>
//               </div>
//             </form>
//           )}
//         </FieldArray>
//       </FormikProvider>
//       {isDeleteModalOpen && (
//         <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
//           <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 ">
//             <div className="bg-red-600 p-6 text-white flex items-center gap-3">
//               <FaTrashAlt className="text-xl" />
//               <h3 className="text-xl font-bold">Confirm to Remove</h3>
//             </div>

//             <div className="p-6">
//               <p className="text-gray-600 text-lg">
//                 Are you sure you want to remove this row
//               </p>
//             </div>

//             <div className="p-6 bg-gray-50 flex gap-3">
//               <button
//                 onClick={() => setIsDeleteModalOpen(false)}
//                 className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 font-semibold transition-all"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleConfirmDelete}
//                 className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg shadow-red-200 transition-all active:scale-95"
//               >
//                 Proceed
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {isDeleteItemModalOpen && (
//         <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
//           <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 ">
//             <div className="bg-red-600 p-6 text-white flex items-center gap-3">
//               <FaTrashAlt className="text-xl" />
//               <h3 className="text-xl font-bold">
//                 Confirm to Delete From Requirements
//               </h3>
//             </div>

//             <div className="p-6">
//               <p className="text-gray-600 text-lg">
//                 Are you sure you want to Delete this Item?
//               </p>
//             </div>

//             <div className="p-6 bg-gray-50 flex gap-3">
//               <button
//                 onClick={() => setIsDeleteItemModalOpen(false)}
//                 className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 font-semibold transition-all"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleProceedDeleteItem}
//                 className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg shadow-red-200 transition-all active:scale-95"
//               >
//                 Proceed
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default StockPurchase;

import api from "../Api/api.jsx";
import { useState, useEffect } from "react";
import { stockSchema } from "../../schemas/stockSchema.jsx";
import { useFormik, FieldArray, FormikProvider } from "formik";
import { FaTrashAlt } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";
const StockPurchase = () => {
  const [items, setItems] = useState([]);
  const [data, setData] = useState([]);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteItemModalOpen, setIsDeleteItemModalOpen] = useState(false);
  const [rowToRemove, setrowToRemove] = useState(null);
  const [Id, setId] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const editingData = location.state?.editData || null;

  useEffect(() => {
    const getItems = async () => {
      try {
        const res = await api.get("/items/AllItems");
        setItems(res.data);
      } catch (err) {
        console.error("Fetching Items Failed!", err);
      }
    };
    const getData = async () => {
      try {
        const res = await api.get("/users");
        setData(res.data);
      } catch (err) {
        console.error("Fetching Users Failed!", err);
      }
    };

    getData();
    getItems();
  }, []);

  // HELPER LOGIC: Unit Conversion Price Mapping
  const calculateLineTotal = (quantity, rate, unit) => {
    const qty = Number(quantity || 0);
    const price = Number(rate || 0);
    const normalizedUnit = String(unit || "")
      .toLowerCase()
      .trim();

    if (normalizedUnit === "gm" || normalizedUnit === "ml") {
      return (qty * price) / 1000; // Divides by 1000 for sub-metric scaling conversions
    }
    return qty * price;
  };

  const handleDeleteClick = (index, remove) => {
    setrowToRemove({ index, removeFn: remove });
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (rowToRemove) {
      rowToRemove.removeFn(rowToRemove.index);
      setIsDeleteModalOpen(false);
      setrowToRemove(null);
    }
  };

  const handleDelete = (id) => {
    setId(id);
    setIsDeleteItemModalOpen(true);
  };

  const handleProceedDeleteItem = async () => {
    try {
      await api.delete(`/stockpurchase/${Id}`);
      setIsDeleteItemModalOpen(false);
      toast.success("Item removed from stocks successfully");
      navigate("/app/stocks", { replace: true });
    } catch (err) {
      console.error("Delete Failed", err);
      toast.error("Failed to delete item record");
    }
  };

  const handleCancel = () => {
    formik.resetForm();
    navigate(location.pathname, { replace: true, state: {} });
  };

  const formik = useFormik({
    initialValues: {
      date: editingData?.order?.date || "",
      user_id: editingData?.order?.user_id || "",
      rows: editingData
        ? [
            {
              item_id: editingData.item_id,
              unit: editingData.unit,
              quantity: editingData.quantity,
              rate: editingData.rate,
              total: editingData.total,
            },
          ]
        : [
            {
              order_id: "",
              item_id: "",
              unit: "",
              quantity: "",
              rate: "",
              total: 0,
            },
          ],
    },
    enableReinitialize: true,
    validationSchema: stockSchema,
    onSubmit: async (values, action) => {
      try {
        if (editingData) {
          await api.put(`/stockpurchase/${editingData.id}`, values);
          toast.success("Stock configurations modified!");
        } else {
          await api.post("/stockpurchase", values);
          toast.success("Stock details committed successfully!");
        }
        action.resetForm();
        setTimeout(() => {
          navigate("/app/stocks", { replace: true, state: {} });
        }, 600);
      } catch (err) {
        console.error("Save failed", err);
        toast.error("Could not finalize your modifications");
      }
    },
  });

  const {
    values,
    handleChange,
    setFieldValue,
    handleBlur,
    touched,
    errors,
    handleSubmit,
  } = formik;

  const calculatedTotalAmount = values.rows.reduce((acc, cur) => {
    return Number(acc) + Number(cur.total || 0);
  }, 0);

  return (
    <>
      <div className="container mx-auto text-center mt-4 mb-2 rounded-3xl w-3/4">
        <h1 className="text-3xl text-amber-500 font-bold tracking-tight">
          Stock Purchase
        </h1>
      </div>

      <div className="container mx-auto border border-gray-200 bg-white gap-4 p-4 rounded-2xl grid grid-cols-12 w-3/4 lg:w-1/2 transition-all hover:shadow-lg">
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
      </div>
      <br />
      <hr />

      <FormikProvider value={formik}>
        <FieldArray name="rows">
          {({ push, remove }) => (
            <form onSubmit={handleSubmit}>
              <table
                className="mx-auto bg-white text-left text-sm text-gray-700 border border-gray-200 rounded-xl shadow-sm mt-2 p-2"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(900px, 1fr)",
                  overflowX: "auto",
                  width: "100%",
                }}
              >
                <thead
                  className="bg-gray-50 font-semibold text-gray-900 border-b border-gray-200"
                  style={{ display: "grid" }}
                >
                  <tr
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "60px 1fr 100px 180px 180px 120px 120px",
                      width: "100%",
                    }}
                  >
                    <th className="px-4 py-4 text-center">No.</th>
                    <th className="px-4 py-4 text-center">Item</th>
                    <th className="px-4 py-4 text-center">Unit</th>
                    <th className="px-4 py-4 text-center">Quantity</th>
                    <th className="px-4 py-4 text-center">Rate</th>
                    <th className="px-4 py-4 text-center">Total</th>
                    <th className="px-4 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody
                  className="divide-y divide-gray-100"
                  style={{ display: "grid" }}
                >
                  {values.rows.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "60px 1fr 100px 180px 180px 120px 120px",
                        width: "100%",
                        alignItems: "center",
                      }}
                    >
                      <td className="px-4 py-4 font-medium">{index + 1}</td>

                      <td className="px-4 py-4">
                        {errors.rows?.[index]?.item_id &&
                          touched.rows?.[index]?.item_id && (
                            <p className="text-red-700 text-center font-bold text-[10px]">
                              {errors.rows[index].item_id}
                            </p>
                          )}
                        <select
                          name={`rows.${index}.item_id`}
                          value={row.item_id}
                          onBlur={handleBlur}
                          onChange={(e) => {
                            const val = e.target.value;
                            handleChange(e);

                            const selected = items.find(
                              (i) => i.id === Number(val),
                            );
                            const currentUnit = selected
                              ? selected.unit.name
                              : "";

                            setFieldValue(`rows.${index}.unit`, currentUnit);

                            // Re-calculate math logic on clean item type adjustments
                            const calculatedTotal = calculateLineTotal(
                              row.quantity,
                              row.rate,
                              currentUnit,
                            );
                            setFieldValue(
                              `rows.${index}.total`,
                              calculatedTotal.toFixed(2),
                            );
                          }}
                          className="w-full rounded-lg border-gray-300 bg-gray-50 p-2 border outline-none focus:ring-2 focus:ring-amber-400"
                        >
                          <option value="">Select Item</option>
                          {items.map((i) => (
                            <option key={i.id} value={i.id}>
                              {i.name}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-4 py-4 text-center">
                        <span className="inline-block w-full py-2 font-semibold text-amber-600 bg-amber-50/50 rounded-md border border-amber-100">
                          {row.unit || "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        {errors.rows?.[index]?.quantity &&
                          touched.rows?.[index]?.quantity && (
                            <p className="text-red-700 text-center font-bold text-[10px]">
                              {errors.rows[index].quantity}
                            </p>
                          )}
                        <input
                          type="number"
                          name={`rows.${index}.quantity`}
                          value={row.quantity}
                          onBlur={handleBlur}
                          placeholder="0.00"
                          className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-blue-400"
                          onChange={(e) => {
                            handleChange(e);
                            const newQnt = Number(e.target.value);
                            // FIXED: Applied the dynamic normalization calculation
                            const newTotal = calculateLineTotal(
                              newQnt,
                              row.rate,
                              row.unit,
                            );
                            setFieldValue(
                              `rows.${index}.total`,
                              newTotal.toFixed(2),
                            );
                          }}
                        />
                      </td>

                      <td className="px-4 py-4">
                        {errors.rows?.[index]?.rate &&
                          touched.rows?.[index]?.rate && (
                            <p className="text-red-700 text-center font-bold text-[10px]">
                              {errors.rows[index].rate}
                            </p>
                          )}
                        <input
                          type="number"
                          name={`rows.${index}.rate`}
                          value={row.rate}
                          onBlur={handleBlur}
                          placeholder="0.00"
                          className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-blue-400"
                          onChange={(e) => {
                            handleChange(e);
                            const newRate = Number(e.target.value);
                            // FIXED: Applied the dynamic normalization calculation
                            const newTotal = calculateLineTotal(
                              row.quantity,
                              newRate,
                              row.unit,
                            );
                            setFieldValue(
                              `rows.${index}.total`,
                              newTotal.toFixed(2),
                            );
                          }}
                        />
                      </td>

                      <td className="px-4 py-4 font-bold text-gray-900 text-center">
                        ₹{Number(row.total).toFixed(2)}
                      </td>

                      <td className="px-4 py-4 text-center flex justify-center gap-2">
                        {editingData === null ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteClick(index, remove)}
                            className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                          >
                            <IoClose className="text-xl" />
                          </button>
                        ) : (
                          <div className="flex justify-center gap-3">
                            <div className="flex flex-col items-center gap-2 justify-center">
                              <button
                                className="border border-green-500 p-2 text-green-700 rounded-lg font-bold hover:bg-green-500 hover:text-black"
                                type="submit"
                              >
                                Save
                              </button>
                              <button
                                className="border border-red-500 text-red-700 rounded-lg font-bold hover:bg-red-500 hover:text-black p-2"
                                onClick={handleCancel}
                                type="button"
                              >
                                Cancel
                              </button>
                            </div>
                            <div className="flex justify-center">
                              <button
                                type="button"
                                onClick={() => handleDelete(editingData.id)}
                              >
                                <FaTrashAlt className="text-red-600 text-xl size-6 hover:translate-y-0.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left w-full sm:w-auto">
                  <p className="text-xs uppercase font-semibold tracking-wider text-gray-500 mb-0.5">
                    Grand Total Summary
                  </p>
                  <h1 className="text-2xl md:text-3xl text-amber-500 font-bold tracking-tight">
                    ₹{calculatedTotalAmount.toFixed(2)}
                  </h1>
                </div>

                {!editingData && (
                  <div className="grid grid-cols-2 gap-3 w-full sm:flex sm:w-auto sm:items-center">
                    <button
                      className="px-4 py-2.5 border-2 border-blue-600 text-blue-600 rounded-xl font-bold text-sm bg-white hover:bg-blue-600 hover:text-white transition-all duration-200 active:scale-95 shadow-sm text-center whitespace-nowrap min-w-30"
                      type="submit"
                    >
                      Save Products
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        for (let i = 0; i < 5; i++) {
                          push({
                            item_id: "",
                            unit: "",
                            quantity: "",
                            rate: "",
                            total: 0,
                          });
                        }
                      }}
                      className="px-4 py-2 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-all duration-200 active:scale-95 shadow-md flex items-center justify-center text-xl h-11 sm:w-12.5"
                      title="Add 5 Rows"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}
        </FieldArray>
      </FormikProvider>

      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-red-600 p-6 text-white flex items-center gap-3">
              <FaTrashAlt className="text-xl" />
              <h3 className="text-xl font-bold">Confirm to Remove</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-lg">
                Are you sure you want to remove this row?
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
                onClick={handleConfirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 font-bold shadow-lg shadow-red-200 transition-all active:scale-95"
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteItemModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-red-600 p-6 text-white flex items-center gap-3">
              <FaTrashAlt className="text-xl" />
              <h3 className="text-xl font-bold">
                Confirm to Delete From Requirements
              </h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 text-lg">
                Are you sure you want to Delete this Item?
              </p>
            </div>
            <div className="p-6 bg-gray-50 flex gap-3">
              <button
                onClick={() => setIsDeleteItemModalOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleProceedDeleteItem}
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

export default StockPurchase;
