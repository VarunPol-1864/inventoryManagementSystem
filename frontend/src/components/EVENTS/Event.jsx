// import api from "./Api/api.jsx";
// import { useEffect, useState } from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// const Event = () => {
//   const [items, setItems] = useState([]);

//   const validationSchema = Yup.object({
//     eventdate: Yup.string().required("Event date is required"),
//     eventtime: Yup.string().required("Event time window selection is required"),
//     title: Yup.string().trim().required("Event title is required"),
//     menus: Yup.string()
//       .trim()
//       .required("Menu configuration details are required"),
//     count: Yup.number()
//       .typeError("Must be a number")
//       .positive("Count must be greater than zero")
//       .required("Expected headcount is required"),
//     quantities: Yup.array().of(
//       Yup.object({
//         qty: Yup.number()
//           .typeError("Must be a number")
//           .min(0, "Cannot be negative")
//           .nullable(),
//       }),
//     ),
//   });

//   const {
//     values,
//     touched,
//     errors,
//     handleBlur,
//     handleChange,
//     handleSubmit,
//     setFieldValue,
//   } = useFormik({
//     initialValues: {
//       eventdate: "",
//       eventtime: "morning",
//       title: "",
//       menus: "",
//       count: "",
//       quantities: [],
//     },
//     validationSchema: validationSchema,
//     validateOnChange: true,
//     validateOnBlur: true,
//     onSubmit: async (formValues, action) => {
//       const eventItemsData = formValues.quantities
//         .map((row, index) => {
//           const originalItem = items[index];
//           return {
//             item: originalItem.name,
//             quantity:
//               row.qty !== "" && row.qty !== null ? parseInt(row.qty) : 0,
//             unit: originalItem.unit?.name || "—",
//             category: originalItem.category?.name || "—",
//           };
//         })

//         .filter((itemRow) => itemRow.quantity > 0);

//       const completePayload = {
//         event_date: formValues.eventdate,
//         event_time: formValues.eventtime,
//         title: formValues.title,
//         menus: formValues.menus,
//         expected_count: parseInt(formValues.count),
//         eventitems: eventItemsData,
//       };

//       try {
//         console.log("Submitting Denormalized Data Payload:", completePayload);

//         await api.post("/events", completePayload);

//         alert("Event Details and Items saved successfully!");
//         action.resetForm();
//       } catch (err) {
//         console.error("Failed to post event data:", err);
//       }
//     },
//   });

//   useEffect(() => {
//     const itemData = async () => {
//       try {
//         const res = await api.get("/items");
//         const data = res.data;
//         setItems(data);

//         setFieldValue(
//           "quantities",
//           data.map(() => ({ qty: "" })),
//         );
//       } catch (err) {
//         console.error("Error fetching items:", err);
//       }
//     };
//     itemData();
//   }, [setFieldValue]);

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <div className="container mx-auto max-w-5xl p-4">
//           <h3 className="font-semibold mb-4 text-amber-500 text-2xl tracking-tight text-center">
//             Event Details
//           </h3>

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 border border-slate-200 rounded-xl bg-white shadow-sm">
//             <div className="flex flex-col gap-1.5">
//               <label
//                 htmlFor="eventdate"
//                 className="font-semibold text-xs uppercase tracking-wider text-black"
//               >
//                 Event Date
//               </label>
//               <input
//                 type="date"
//                 id="eventdate"
//                 name="eventdate"
//                 value={values.eventdate}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 className={`border p-2 rounded-lg w-full text-slate-800 text-sm focus:outline-none transition-all shadow-sm ${
//                   touched.eventdate && errors.eventdate
//                     ? "border-red-500 focus:ring-2 focus:ring-red-200"
//                     : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
//                 }`}
//               />
//               {touched.eventdate && errors.eventdate && (
//                 <span className="text-red-500 text-xs font-medium mt-0.5">
//                   {errors.eventdate}
//                 </span>
//               )}
//             </div>

//             <div className="flex flex-col gap-1.5">
//               <label
//                 htmlFor="eventtime"
//                 className="font-semibold text-xs uppercase tracking-wider text-black"
//               >
//                 Event Time
//               </label>
//               <select
//                 name="eventtime"
//                 id="eventtime"
//                 value={values.eventtime}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 className="border border-slate-300 p-2 rounded-lg w-full bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all shadow-sm cursor-pointer"
//               >
//                 <option value="morning">Morning</option>
//                 <option value="afternoon">Afternoon</option>
//                 <option value="evening">Evening</option>
//                 <option value="night">Night</option>
//               </select>
//             </div>

//             <div className="flex flex-col gap-1.5">
//               <label
//                 htmlFor="title"
//                 className="font-semibold text-xs uppercase tracking-wider text-black"
//               >
//                 Title
//               </label>
//               <input
//                 type="text"
//                 id="title"
//                 name="title"
//                 value={values.title}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="e.g., Sunday Feast"
//                 className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
//                   touched.title && errors.title
//                     ? "border-red-500 focus:ring-2 focus:ring-red-200"
//                     : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
//                 }`}
//               />
//               {touched.title && errors.title && (
//                 <span className="text-red-500 text-xs font-medium mt-0.5">
//                   {errors.title}
//                 </span>
//               )}
//             </div>

//             <div className="flex flex-col gap-1.5 sm:col-span-2">
//               <label
//                 htmlFor="menus"
//                 className="font-semibold text-xs uppercase tracking-wider text-black"
//               >
//                 Menus
//               </label>
//               <input
//                 type="text"
//                 id="menus"
//                 name="menus"
//                 value={values.menus}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="e.g., Rice, Dessert"
//                 className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
//                   touched.menus && errors.menus
//                     ? "border-red-500 focus:ring-2 focus:ring-red-200"
//                     : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
//                 }`}
//               />
//               {touched.menus && errors.menus && (
//                 <span className="text-red-500 text-xs font-medium mt-0.5">
//                   {errors.menus}
//                 </span>
//               )}
//             </div>

//             <div className="flex flex-col gap-1.5">
//               <label
//                 htmlFor="count"
//                 className="font-semibold text-xs uppercase tracking-wider text-black"
//               >
//                 Expected Count
//               </label>
//               <input
//                 type="number"
//                 id="count"
//                 name="count"
//                 value={values.count}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 placeholder="0"
//                 min="0"
//                 className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
//                   touched.count && errors.count
//                     ? "border-red-500 focus:ring-2 focus:ring-red-200"
//                     : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
//                 }`}
//               />
//               {touched.count && errors.count && (
//                 <span className="text-red-500 text-xs font-medium mt-0.5">
//                   {errors.count}
//                 </span>
//               )}
//             </div>
//           </div>
//         </div>

//         <div className="border border-slate-200 rounded-xl p-6 mt-6 bg-white shadow-sm max-w-5xl mx-auto">
//           <h3 className="text-lg font-semibold mb-4 text-amber-500 tracking-tight text-center">
//             Event Items List
//           </h3>

//           <div className="overflow-x-auto rounded-lg border border-slate-200">
//             <table className="w-full text-left border-collapse table-fixed min-w-150">
//               <thead>
//                 <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
//                   <th className="p-3 w-[10%] text-center">Sr. No.</th>
//                   <th className="p-3 w-[35%] text-center">Item</th>
//                   <th className="p-3 w-[25%]">Quantity</th>
//                   <th className="p-3 w-[30%] text-center">Category</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
//                 {items.map((item, index) => {
//                   const hasError =
//                     errors.quantities?.[index]?.qty &&
//                     touched.quantities?.[index]?.qty;

//                   return (
//                     <tr
//                       key={item.id}
//                       className="hover:bg-slate-50/50 transition-colors"
//                     >
//                       <td className="p-3 text-center font-medium text-black">
//                         {index + 1}
//                       </td>

//                       <td className="p-3 font-medium text-slate-800 truncate uppercase text-center">
//                         {item.name}
//                       </td>

//                       <td className="p-3">
//                         <div className="flex flex-col gap-1">
//                           <div className="flex items-center gap-2 max-w-40">
//                             <input
//                               type="number"
//                               name={`quantities[${index}].qty`}
//                               placeholder="0"
//                               min="0"
//                               value={values.quantities[index]?.qty ?? ""}
//                               onChange={handleChange}
//                               onBlur={handleBlur}
//                               className={`w-20 border p-1.5 rounded-md text-sm text-slate-800 focus:outline-none transition-all shadow-sm ${
//                                 hasError
//                                   ? "border-red-500 focus:ring-2 focus:ring-red-200"
//                                   : "border-slate-300 focus:ring-1 focus:ring-slate-500 focus:border-slate-500"
//                               }`}
//                             />
//                             <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200 truncate max-w-17.5">
//                               {item.unit?.name || "—"}
//                             </span>
//                           </div>
//                           {hasError && (
//                             <span className="text-red-500 text-[11px] font-medium leading-none">
//                               {errors.quantities[index].qty}
//                             </span>
//                           )}
//                         </div>
//                       </td>

//                       <td className="p-3">
//                         <div className="max-w-60 mx-auto">
//                           <input
//                             type="text"
//                             disabled
//                             value={item.category?.name || "—"}
//                             className="w-full mx-auto border border-slate-200 p-1.5 rounded-md bg-slate-50 text-black text-sm cursor-not-allowed focus:outline-none select-none truncate text-center"
//                           />
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div className="flex justify-start items-center max-w-5xl mx-auto px-4 mt-6 mb-10">
//           <button
//             type="submit"
//             className="px-5 py-2 border border-blue-600 text-blue-600 text-xl font-medium rounded-lg bg-transparent hover:bg-blue-600 hover:text-white transition-colors duration-200  "
//           >
//             Save
//           </button>
//         </div>
//       </form>
//     </>
//   );
// };

// export default Event;

import api from "../Api/api.jsx";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast"; // 1. Swapped to react-hot-toast

const Event = () => {
  const [items, setItems] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Parse query parameters to check for an editId (?editId=value)
  const searchParams = new URLSearchParams(location.search);
  const editId = searchParams.get("editId");

  const validationSchema = Yup.object({
    eventdate: Yup.string().required("Event date is required"),
    eventtime: Yup.string().required("Event time window selection is required"),
    title: Yup.string().trim().required("Event title is required"),
    menus: Yup.string()
      .trim()
      .required("Menu configuration details are required"),
    count: Yup.number()
      .typeError("Must be a number")
      .positive("Count must be greater than zero")
      .required("Expected headcount is required"),
    quantities: Yup.array().of(
      Yup.object({
        qty: Yup.number()
          .typeError("Must be a number")
          .min(0, "Cannot be negative")
          .nullable(),
      }),
    ),
  });

  const {
    values,
    touched,
    errors,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
  } = useFormik({
    initialValues: {
      eventdate: "",
      eventtime: "morning",
      title: "",
      menus: "",
      count: "",
      quantities: [],
    },
    validationSchema: validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (formValues, action) => {
      const eventItemsData = formValues.quantities
        .map((row, index) => {
          const originalItem = items[index];
          return {
            item: originalItem.name,
            quantity:
              row.qty !== "" && row.qty !== null ? parseInt(row.qty) : 0,
            unit: originalItem.unit?.name || "—",
            category: originalItem.category?.name || "—",
          };
        })
        .filter((itemRow) => itemRow.quantity > 0);

      const completePayload = {
        event_date: formValues.eventdate,
        event_time: formValues.eventtime,
        title: formValues.title,
        menus: formValues.menus,
        expected_count: parseInt(formValues.count),
        eventitems: eventItemsData,
      };

      try {
        if (editId) {
          await api.put(`/events/${editId}`, completePayload);
          toast.success("Event updated successfully!"); // 2. Updated to toast notification
          setTimeout(() => {
            navigate("/app/eventdetails");
          }, 600);
        } else {
          await api.post("/events", completePayload);
          toast.success("Event details and items saved successfully!"); // 3. Updated to toast notification
          setTimeout(() => {
            navigate("/app/eventdetails");
            action.resetForm();
          }, 600);
          action.resetForm();
        }
      } catch (err) {
        console.error("Failed to save event data:", err);
        toast.error("Failed to save event data. Please try again."); // 4. Updated to error toast
      }
    },
  });

  // Unified master data initialization hook
  useEffect(() => {
    const initializeForm = async () => {
      try {
        const itemRes = await api.get("/items");
        const masterItems = itemRes.data;
        setItems(masterItems);

        if (editId) {
          const eventRes = await api.get(`/events/${editId}`);
          const targetEvent = eventRes.data;

          const formattedDate = targetEvent.event_date.split("T")[0];

          const matchedQuantities = masterItems.map((masterItem) => {
            const savedMatch = targetEvent.eventitems.find(
              (i) => i.item.toLowerCase() === masterItem.name.toLowerCase(),
            );
            return { qty: savedMatch ? savedMatch.quantity : "" };
          });

          setFieldValue("eventdate", formattedDate);
          setFieldValue("eventtime", targetEvent.event_time);
          setFieldValue("title", targetEvent.title);
          setFieldValue("menus", targetEvent.menus);
          setFieldValue("count", targetEvent.expected_count);
          setFieldValue("quantities", matchedQuantities);
        } else {
          setFieldValue(
            "quantities",
            masterItems.map(() => ({ qty: "" })),
          );
        }
      } catch (err) {
        console.error("Error setting up form dependencies:", err);
      }
    };

    initializeForm();
  }, [editId, setFieldValue]);

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="container mx-auto max-w-5xl p-4">
          <h3 className="font-semibold mb-4 text-amber-500 text-2xl tracking-tight text-center">
            {editId ? "Modify Event Details" : "Event Details"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 border border-slate-200 rounded-xl bg-white shadow-sm">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="eventdate"
                className="font-semibold text-xs uppercase tracking-wider text-black"
              >
                Event Date
              </label>
              <input
                type="date"
                id="eventdate"
                name="eventdate"
                value={values.eventdate}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`border p-2 rounded-lg w-full text-slate-800 text-sm focus:outline-none transition-all shadow-sm ${
                  touched.eventdate && errors.eventdate
                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
                }`}
              />
              {touched.eventdate && errors.eventdate && (
                <span className="text-red-500 text-xs font-medium mt-0.5">
                  {errors.eventdate}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="eventtime"
                className="font-semibold text-xs uppercase tracking-wider text-black"
              >
                Event Time
              </label>
              <select
                name="eventtime"
                id="eventtime"
                value={values.eventtime}
                onChange={handleChange}
                onBlur={handleBlur}
                className="border border-slate-300 p-2 rounded-lg w-full bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all shadow-sm cursor-pointer"
              >
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
                <option value="night">Night</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="title"
                className="font-semibold text-xs uppercase tracking-wider text-black"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., Sunday Feast"
                className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
                  touched.title && errors.title
                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
                }`}
              />
              {touched.title && errors.title && (
                <span className="text-red-500 text-xs font-medium mt-0.5">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="menus"
                className="font-semibold text-xs uppercase tracking-wider text-black"
              >
                Menus
              </label>
              <input
                type="text"
                id="menus"
                name="menus"
                value={values.menus}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., Rice, Dessert"
                className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
                  touched.menus && errors.menus
                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
                }`}
              />
              {touched.menus && errors.menus && (
                <span className="text-red-500 text-xs font-medium mt-0.5">
                  {errors.menus}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="count"
                className="font-semibold text-xs uppercase tracking-wider text-black"
              >
                Expected Count
              </label>
              <input
                type="number"
                id="count"
                name="count"
                value={values.count}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="0"
                min="0"
                className={`border p-2 rounded-lg w-full text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-sm ${
                  touched.count && errors.count
                    ? "border-red-500 focus:ring-2 focus:ring-red-200"
                    : "border-slate-300 focus:ring-2 focus:ring-slate-400 focus:border-slate-400"
                }`}
              />
              {touched.count && errors.count && (
                <span className="text-red-500 text-xs font-medium mt-0.5">
                  {errors.count}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="border border-slate-200 rounded-xl p-4 md:p-6 mt-6 bg-white shadow-sm max-w-5xl mx-auto">
          <h3 className="text-lg font-semibold mb-4 text-amber-500 tracking-tight text-center">
            Event Items List
          </h3>

          {/* ========================================================================= */}
          {/* 1. MOBILE RESPONSIVE CARDS VIEW (Displays cleanly on mobile / screens <= md) */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {items.map((item, index) => {
              const hasError =
                errors.quantities?.[index]?.qty &&
                touched.quantities?.[index]?.qty;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border bg-slate-50/30 flex flex-col gap-3 transition-all ${
                    hasError
                      ? "border-red-300 bg-red-50/10"
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                        {index + 1}
                      </span>
                      <span className="font-bold text-slate-800 text-sm tracking-tight uppercase">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-200/60 text-slate-600 truncate max-w-37.5">
                      Category:{" "}
                      <span className="text-black font-bold mx-1">
                        {item.category?.name || "—"}
                      </span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Input Required Quantity
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        name={`quantities[${index}].qty`}
                        placeholder="0"
                        min="0"
                        value={values.quantities[index]?.qty ?? ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full border p-2 rounded-lg text-sm text-slate-800 focus:outline-none transition-all bg-white shadow-sm ${
                          hasError
                            ? "border-red-500 focus:ring-2 focus:ring-red-200"
                            : "border-slate-300 focus:ring-2 focus:ring-amber-100 focus:border-amber-400"
                        }`}
                      />
                      <span className="text-xs font-bold bg-white text-slate-600 px-3 py-2 rounded-lg border border-slate-200 shadow-sm whitespace-nowrap min-w-12.5 text-center">
                        {item.unit?.name || "—"}
                      </span>
                    </div>

                    {hasError && (
                      <span className="text-red-500 text-[11px] font-semibold mt-0.5 animate-pulse">
                        {errors.quantities[index].qty}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ==================================================================== */}
          {/* 2. DESKTOP GRID TABLE VIEW (Hidden on mobile; snaps in on screens > md) */}
          {/* ==================================================================== */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left border-collapse table-fixed min-w-150">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <th className="p-3 w-[10%] text-center">Sr. No.</th>
                  <th className="p-3 w-[35%] text-center">Item</th>
                  <th className="p-3 w-[25%]">Quantity</th>
                  <th className="p-3 w-[30%] text-center">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {items.map((item, index) => {
                  const hasError =
                    errors.quantities?.[index]?.qty &&
                    touched.quantities?.[index]?.qty;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="p-3 text-center font-medium text-black">
                        {index + 1}
                      </td>

                      <td className="p-3 font-medium text-slate-800 truncate uppercase text-center">
                        {item.name}
                      </td>

                      <td className="p-3">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 max-w-40">
                            <input
                              type="number"
                              name={`quantities[${index}].qty`}
                              placeholder="0"
                              min="0"
                              value={values.quantities[index]?.qty ?? ""}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className={`w-20 border p-1.5 rounded-md text-sm text-slate-800 focus:outline-none transition-all shadow-sm ${
                                hasError
                                  ? "border-red-500 focus:ring-2 focus:ring-red-200"
                                  : "border-slate-300 focus:ring-1 focus:ring-slate-500 focus:border-slate-500"
                              }`}
                            />
                            <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200 truncate max-w-17.5">
                              {item.unit?.name || "—"}
                            </span>
                          </div>
                          {hasError && (
                            <span className="text-red-500 text-[11px] font-medium leading-none">
                              {errors.quantities[index].qty}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="p-3">
                        <div className="max-w-60 mx-auto">
                          <input
                            type="text"
                            disabled
                            value={item.category?.name || "—"}
                            className="w-full mx-auto border border-slate-200 p-1.5 rounded-md bg-slate-50 text-black text-sm cursor-not-allowed focus:outline-none select-none truncate text-center"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-start items-center max-w-5xl mx-auto px-4 gap-4 mt-6 mb-10">
          <button
            type="submit"
            className="px-5 py-2 border border-blue-600 text-blue-600 text-xl font-medium rounded-lg bg-transparent hover:bg-blue-600 hover:text-white transition-colors duration-200"
          >
            {editId ? "Update Changes" : "Save"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => navigate("/app/eventdetails")}
              className="px-5 py-2 border border-slate-300 text-slate-600 text-xl font-medium rounded-lg hover:bg-slate-100 transition shadow-sm"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </>
  );
};

export default Event;
