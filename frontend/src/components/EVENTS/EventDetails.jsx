// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "./Api/api.jsx";
// import toast from "react-hot-toast";

// const EventDetails = () => {
//   const [events, setEvents] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedEventId, setSelectedEventId] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await api.get("/events");
//         setEvents(res.data);
//       } catch (err) {
//         console.error("Error retrieving events:", err);
//       }
//     };
//     fetchEvents();
//   }, []);

//   const handleEdit = (id) => {
//     navigate(`/app/events?editId=${id}`);
//   };

//   const openDeleteModal = (id) => {
//     setSelectedEventId(id);
//     setIsModalOpen(true);
//   };

//   const handleDeleteConfirm = async () => {
//     if (!selectedEventId) return;
//     try {
//       await api.delete(`/events/${selectedEventId}`);

//       setIsModalOpen(false);

//       setEvents((prevEvents) =>
//         prevEvents.filter((event) => event.id !== selectedEventId),
//       );

//       setSelectedEventId(null);
//       toast.success("Event Deleted Successfully!");
//     } catch (err) {
//       console.error("Failed to delete record:", err);
//       toast.error("Failed to event!");
//     }
//   };

//   return (
//     <div className="container mx-auto max-w-6xl p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h3 className="font-semibold text-amber-500 text-2xl tracking-tight">
//           Registered Event Schedules
//         </h3>

//         <button
//           onClick={() => navigate("/app/events")}
//           className="px-4 py-2 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition shadow-sm text-sm"
//         >
//           + Create Event
//         </button>
//       </div>

//       <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
//         <table className="w-full text-left border-collapse table-auto">
//           <thead>
//             <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
//               <th className="p-4 text-center w-[8%]">Sr. No.</th>
//               <th className="p-4">Date</th>
//               <th className="p-4">Time</th>
//               <th className="p-4">Title</th>
//               <th className="p-4">Menus</th>
//               <th className="p-4 text-center">Count</th>
//               <th className="p-4 text-center w-[15%]">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
//             {events.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan="7"
//                   className="p-8 text-center text-slate-400 font-medium"
//                 >
//                   No events found. Create an event to populate rows.
//                 </td>
//               </tr>
//             ) : (
//               events.map((event, index) => (
//                 <tr
//                   key={event.id}
//                   className="hover:bg-slate-50/50 transition-colors"
//                 >
//                   <td className="p-4 text-center font-semibold text-slate-900">
//                     {index + 1}
//                   </td>
//                   <td className="p-4 whitespace-nowrap">
//                     {new Date(event.event_date).toLocaleDateString("en-IN", {
//                       day: "2-digit",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </td>
//                   <td className="p-4 capitalize">{event.event_time}</td>
//                   <td className="p-4 font-medium text-slate-900 truncate max-w-xs">
//                     {event.title}
//                   </td>
//                   <td className="p-4 text-slate-500 truncate max-w-sm">
//                     {event.menus}
//                   </td>
//                   <td className="p-4 text-center font-medium">
//                     {event.expected_count}
//                   </td>
//                   <td className="p-4 text-center">
//                     <div className="flex justify-center items-center gap-2">
//                       <button
//                         onClick={() => handleEdit(event.id)}
//                         className="px-3 py-1.5 text-xs font-medium border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => openDeleteModal(event.id)}
//                         className="px-3 py-1.5 text-xs font-medium border border-red-600 text-red-600 rounded-md hover:bg-red-600 hover:text-white transition"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
//             <h4 className="text-lg font-bold text-slate-900 mb-2">
//               Confirm Delete Action
//             </h4>
//             <p className="text-sm text-slate-500 mb-6 leading-relaxed">
//               Are you sure you want to delete this event record? Doing so will
//               permanently purge all mapped items under its distribution tree.
//               This cannot be undone.
//             </p>
//             <div className="flex justify-end gap-3 text-sm font-medium">
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDeleteConfirm}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//               >
//                 Proceed
//               </button>
//               <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
//                 Print
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EventDetails;

// ****************************************

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "./Api/api.jsx";
// import toast from "react-hot-toast";
// import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable";

// const EventDetails = () => {
//   const [events, setEvents] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedEventId, setSelectedEventId] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchEvents = async () => {
//       try {
//         const res = await api.get("/events");
//         setEvents(res.data);
//       } catch (err) {
//         console.error("Error retrieving events:", err);
//       }
//     };
//     fetchEvents();
//   }, []);

//   const handleEdit = (id) => {
//     navigate(`/app/events?editId=${id}`);
//   };

//   const openDeleteModal = (id) => {
//     setSelectedEventId(id);
//     setIsModalOpen(true);
//   };

//   // ==========================================
//   // CORE LOGIC: PROFESSIONAL PDF INVOICE EXPORT
//   // ==========================================
//   const handlePrintRowPDF = (event) => {
//     const doc = new jsPDF({
//       orientation: "portrait",
//       unit: "mm",
//       format: "a4",
//     });

//     // Color Palette Definition (Professional Navy Theme)
//     const primaryColor = [30, 41, 59]; // slate-800
//     const secondaryColor = [245, 158, 11]; // amber-500
//     const neutralLight = [248, 250, 252]; // slate-50

//     // 1. Header Banner Box Decoration
//     doc.setFillColor(...primaryColor);
//     doc.rect(0, 0, 210, 42, "F");

//     // Company/System Branding Text
//     doc.setTextColor(255, 255, 255);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(22);
//     doc.text("ISCKON KOLHAPUR", 15, 18);

//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     doc.setTextColor(200, 200, 200);
//     doc.text("Radha Krupa Kitchen", 15, 25);

//     // Accent line divider decoration
//     doc.setFillColor(...secondaryColor);
//     doc.rect(0, 40, 210, 2, "F");

//     // 2. Metadata Context Block (Metadata grid text)
//     doc.setTextColor(...primaryColor);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(14);
//     doc.text("EVENT SPECIFICATIONS", 15, 55);

//     // Clean horizontal border divider below title
//     doc.setDrawColor(226, 232, 240);
//     doc.setLineWidth(0.5);
//     doc.line(15, 58, 195, 58);

//     doc.setFontSize(11);
//     doc.setFont("helvetica", "bold");
//     doc.text("Event Title:", 15, 68);
//     doc.text("Scheduled Date:", 15, 76);
//     doc.text("Time Window:", 15, 84);

//     // Dynamic right side column structural placements
//     doc.text("Expected Headcount:", 115, 68);
//     doc.text("Menu Configurations:", 115, 76);

//     // Populate actual metadata text values values safely
//     doc.setFont("helvetica", "normal");
//     doc.setTextColor(71, 85, 105); // slate-600

//     doc.text(String(event.title || "—"), 45, 68);
//     doc.text(
//       new Date(event.event_date).toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "long",
//         year: "numeric",
//       }),
//       45,
//       76,
//     );
//     doc.text(String(event.event_time).toUpperCase(), 45, 84);
//     doc.text(String(event.expected_count || "0"), 160, 68);
//     doc.text(String(event.menus || "—"), 160, 76, { maxWidth: 35 });

//     // 3. Tabular Items Grid Array Rendering Engine
//     doc.setTextColor(...primaryColor);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(14);
//     doc.text("REQUIRED INVENTORY MATERIAL LIST", 15, 100);

//     const tableHeaders = [
//       [
//         "Sr. No.",
//         "Required Material Item",
//         "Allocated Qty",
//         "Unit Scales",
//         "Item Category",
//       ],
//     ];

//     const tableRows = (event.eventitems || []).map((item, idx) => [
//       idx + 1,
//       item.item.toUpperCase(),
//       item.quantity,
//       item.unit,
//       item.category,
//     ]);

//     // FIXED: Call autoTable directly as a function, passing 'doc' as the first parameter
//     autoTable(doc, {
//       startY: 104,
//       head: tableHeaders,
//       body: tableRows,
//       theme: "striped",
//       headStyles: {
//         fillColor: primaryColor,
//         textColor: [255, 255, 255],
//         fontStyle: "bold",
//         halign: "center",
//       },
//       columnStyles: {
//         0: { cellWidth: 20, halign: "center" },
//         1: { cellWidth: 65 },
//         2: { cellWidth: 30, halign: "center" },
//         3: { cellWidth: 25, halign: "center" },
//         4: { cellWidth: 40, halign: "center" },
//       },
//       alternateRowStyles: {
//         fillColor: neutralLight,
//       },
//       styles: {
//         fontSize: 10,
//         cellPadding: 3.5,
//         lineColor: [226, 232, 240],
//         lineWidth: 0.2,
//       },
//     });

//     // 4. Footer Verification Signature Blocks
//     // FIXED: Access finalY using doc.lastAutoTable instead of doc.previousAutoTable
//     const finalY = doc.lastAutoTable.finalY + 35;

//     doc.setDrawColor(203, 213, 225);
//     doc.line(15, finalY, 65, finalY);
//     doc.line(145, finalY, 195, finalY);

//     // Save File Transaction Trigger
//     doc.save(`${event.title.replace(/\s+/g, "_")}.pdf`);
//     toast.success("PDF Generated!");
//   };

//   const handleDeleteConfirm = async () => {
//     if (!selectedEventId) return;
//     try {
//       await api.delete(`/events/${selectedEventId}`);
//       setIsModalOpen(false);

//       setEvents((prevEvents) =>
//         prevEvents.filter((event) => event.id !== selectedEventId),
//       );

//       setSelectedEventId(null);
//       toast.success("Event Deleted Successfully!");
//     } catch (err) {
//       console.error("Failed to delete record:", err);
//       toast.error("Failed to delete event!");
//     }
//   };

//   return (
//     <div className="container mx-auto max-w-6xl p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h3 className="font-semibold text-slate-800 text-2xl tracking-tight">
//           Registered Event Schedules
//         </h3>

//         <button
//           onClick={() => navigate("/app/events")}
//           className="px-4 py-2 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition shadow-sm text-sm"
//         >
//           + Create Event
//         </button>
//       </div>

//       <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
//         <table className="w-full text-left border-collapse table-auto">
//           <thead>
//             <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
//               <th className="p-4 text-center w-[6%]">Sr. No.</th>
//               <th className="p-4 w-[12%]">Date</th>
//               <th className="p-4 w-[10%]">Time</th>
//               <th className="p-4 w-[20%]">Title</th>
//               <th className="p-4 w-[25%]">Menus</th>
//               <th className="p-4 text-center w-[10%]">Count</th>
//               <th className="p-4 text-center w-[17%]">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
//             {events.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan="7"
//                   className="p-8 text-center text-slate-400 font-medium"
//                 >
//                   No events found. Create an event to populate rows.
//                 </td>
//               </tr>
//             ) : (
//               events.map((event, index) => (
//                 <tr
//                   key={event.id}
//                   className="hover:bg-slate-50/50 transition-colors"
//                 >
//                   <td className="p-4 text-center font-semibold text-slate-900">
//                     {index + 1}
//                   </td>
//                   <td className="p-4 whitespace-nowrap">
//                     {new Date(event.event_date).toLocaleDateString("en-IN", {
//                       day: "2-digit",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </td>
//                   <td className="p-4 capitalize">{event.event_time}</td>
//                   <td className="p-4 font-medium text-slate-900 truncate max-w-xs">
//                     {event.title}
//                   </td>
//                   <td className="p-4 text-slate-500 truncate max-w-sm">
//                     {event.menus}
//                   </td>
//                   <td className="p-4 text-center font-medium">
//                     {event.expected_count}
//                   </td>
//                   <td className="p-4 text-center">
//                     <div className="flex justify-center items-center gap-1.5">
//                       <button
//                         onClick={() => handlePrintRowPDF(event)}
//                         className="px-2.5 py-1.5 text-xs font-medium border border-amber-500 text-amber-600 rounded-md hover:bg-amber-500 hover:text-white transition"
//                       >
//                         Print
//                       </button>
//                       <button
//                         onClick={() => handleEdit(event.id)}
//                         className="px-2.5 py-1.5 text-xs font-medium border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => openDeleteModal(event.id)}
//                         className="px-2.5 py-1.5 text-xs font-medium border border-red-600 text-red-600 rounded-md hover:bg-red-600 hover:text-white transition"
//                       >
//                         Delete
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {isModalOpen && (
//         <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
//             <h4 className="text-lg font-bold text-slate-900 mb-2">
//               Confirm Delete Action
//             </h4>
//             <p className="text-sm text-slate-500 mb-6 leading-relaxed">
//               Are you sure you want to delete this event record? Doing so will
//               permanently remove all mapped items under it. This cannot be
//               undone.
//             </p>
//             <div className="flex justify-end gap-3 text-sm font-medium">
//               <button
//                 onClick={() => setIsModalOpen(false)}
//                 className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDeleteConfirm}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//               >
//                 Proceed
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EventDetails;

//******************************************/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api/api.jsx";
import toast from "react-hot-toast";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const EventDetails = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [eventsRes, categoriesRes] = await Promise.all([
          api.get("/events"),
          api.get("/categories"),
        ]);
        setEvents(eventsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Error initializing dashboard data elements:", err);
        toast.error("Failed to sync application records");
      }
    };
    loadDashboardData();
  }, []);

  const handleEdit = (id) => {
    navigate(`/app/events?editId=${id}`);
  };

  const openDeleteModal = (id) => {
    setSelectedEventId(id);
    setIsModalOpen(true);
  };

  const handlePrintFilteredPDF = (event, selectedCategoryName) => {
    const originalItems = event.eventitems || [];
    const isFiltered = selectedCategoryName !== "ALL";

    const filteredItems = isFiltered
      ? originalItems.filter(
          (item) =>
            item.category?.toLowerCase() === selectedCategoryName.toLowerCase(),
        )
      : originalItems;

    if (filteredItems.length === 0) {
      toast.error(
        `No items listed under "${selectedCategoryName}" for this event!`,
      );
      return;
    }

    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const primaryColor = [30, 41, 59];
    const secondaryColor = [245, 158, 11];
    const neutralLight = [248, 250, 252];

    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 42, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("ISKCON KOLHAPUR", 15, 18);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(200, 200, 200);
    doc.text("Radha Krupa Kitchen", 15, 25);

    doc.setFillColor(...secondaryColor);
    doc.rect(0, 40, 210, 2, "F");

    doc.setTextColor(...primaryColor);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("EVENT SPECIFICATIONS", 15, 55);

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(15, 58, 195, 58);

    doc.setFontSize(11);
    doc.text("Event Title:", 15, 68);
    doc.text("Scheduled Date:", 15, 76);
    doc.text("Time Window:", 15, 84);
    doc.text("Expected Headcount:", 115, 68);
    doc.text("Menu Configurations:", 115, 76);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);

    doc.text(String(event.title || "—"), 45, 68);
    doc.text(
      new Date(event.event_date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
      45,
      76,
    );
    doc.text(String(event.event_time).toUpperCase(), 45, 84);
    doc.text(String(event.expected_count || "0"), 160, 68);
    doc.text(String(event.menus || "—"), 160, 76, { maxWidth: 35 });

    doc.setTextColor(...primaryColor);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);

    const listTitle = isFiltered
      ? `REQUIRED MATERIAL LIST - ${selectedCategoryName.toUpperCase()}`
      : "REQUIRED INVENTORY MATERIAL LIST (ALL CATEGORIES)";
    doc.text(listTitle, 15, 100);

    const tableHeaders = [
      [
        "Sr. No.",
        "Required Material Item",
        "Allocated Qty",
        "Unit Scales",
        "Item Category",
      ],
    ];
    const tableRows = filteredItems.map((item, idx) => [
      idx + 1,
      item.item.toUpperCase(),
      item.quantity,
      item.unit,
      item.category,
    ]);

    autoTable(doc, {
      startY: 104,
      head: tableHeaders,
      body: tableRows,
      theme: "striped",
      headStyles: {
        fillColor: primaryColor,
        textColor: [255, 255, 255],
        fontStyle: "bold",
        halign: "center",
      },
      columnStyles: {
        0: { cellWidth: 20, halign: "center" },
        1: { cellWidth: 65 },
        2: { cellWidth: 30, halign: "center" },
        3: { cellWidth: 25, halign: "center" },
        4: { cellWidth: 40, halign: "center" },
      },
      alternateRowStyles: {
        fillColor: neutralLight,
      },
      styles: {
        fontSize: 10,
        cellPadding: 3.5,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
      },
    });

    const finalY = doc.lastAutoTable.finalY + 30;
    doc.setDrawColor(203, 213, 225);
    doc.line(15, finalY, 65, finalY);
    doc.line(145, finalY, 195, finalY);

    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text("Prepared By (Kitchen In-charge)", 18, finalY + 5);
    doc.text("Authorized Signature", 155, finalY + 5);

    const fileSuffix = isFiltered
      ? selectedCategoryName.replace(/\s+/g, "_")
      : "Complete";
    doc.save(`${event.title.replace(/\s+/g, "_")}_${fileSuffix}.pdf`);
    toast.success("PDF Generated Successfully!");
  };

  const handleDeleteConfirm = async () => {
    if (!selectedEventId) return;
    try {
      await api.delete(`/events/${selectedEventId}`);
      setIsModalOpen(false);
      setEvents((prevEvents) =>
        prevEvents.filter((event) => event.id !== selectedEventId),
      );
      setSelectedEventId(null);
      toast.success("Event Deleted Successfully!");
    } catch (err) {
      console.error("Failed to delete record:", err);
      toast.error("Failed to delete event!");
    }
  };

  return (
    <div className="container mx-auto max-w-6xl p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold ms-5 text-slate-800 text-xl md:text-2xl tracking-tight">
          Registered Event Schedules
        </h3>
        <button
          onClick={() => navigate("/app/events")}
          className="px-4 py-2 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition shadow-sm text-xs md:text-sm flex justify-center items-center gap-2"
        >
          <span className="text-xl me-1">+</span>{" "}
          <span className="text-md font-bold">Create Event</span>
        </button>
      </div>

      {events.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 font-medium shadow-sm">
          No events found. Create an event to populate rows.
        </div>
      ) : (
        <>
          {/* 1. MOBILE RESPONSIVE CARDS VIEW (Visible only on screens below md breakpoint) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {events.map((event, index) => (
              <div
                key={event.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4"
              >
                <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mr-2">
                      {index + 1}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 inline-block mt-1">
                      {event.title}
                    </h4>
                  </div>
                  <span className="text-xs font-semibold capitalise tracking-wide bg-slate-100 px-2.5 py-1 rounded-md text-slate-600 capitalize">
                    Time:{" "}
                    <span className="text-black font-bold">
                      {event.event_time}
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-slate-600">
                  <div>
                    <p className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                      Date
                    </p>
                    <p className="font-medium text-slate-800">
                      {new Date(event.event_date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                      Count
                    </p>
                    <p className="font-semibold text-slate-900">
                      {event.expected_count} Persons
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">
                      Menus
                    </p>
                    <p className="font-medium text-slate-700 wrap-break-word">
                      {event.menus}
                    </p>
                  </div>
                </div>

                {/* Mobile Button Actions Menu */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                  <div className="relative w-full">
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value !== "") {
                          handlePrintFilteredPDF(event, e.target.value);
                          e.target.value = "";
                        }
                      }}
                      className="w-full text-center py-2 text-xs font-bold border border-amber-500 text-amber-600 bg-white rounded-lg focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="" disabled>
                        Print...
                      </option>
                      <option value="ALL">All Categories</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => handleEdit(event.id)}
                    className="w-full py-2 text-xs font-semibold border border-blue-600 text-blue-600 rounded-lg bg-white active:bg-blue-600 active:text-white transition text-center"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(event.id)}
                    className="w-full py-2 text-xs font-semibold border border-red-600 text-red-600 rounded-lg bg-white active:bg-red-600 active:text-white transition text-center"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 2. DESKTOP GRID TABLE VIEW (Hidden on small mobile screens, block and visible on md and above) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left border-collapse table-auto">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <th className="p-4 text-center w-[6%]">Sr. No.</th>
                  <th className="p-4 w-[12%]">Date</th>
                  <th className="p-4 w-[10%]">Time</th>
                  <th className="p-4 w-[20%]">Title</th>
                  <th className="p-4 w-[22%]">Menus</th>
                  <th className="p-4 text-center w-[10%]">Count</th>
                  <th className="p-4 text-center w-[22%]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {events.map((event, index) => (
                  <tr
                    key={event.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4 text-center font-semibold text-slate-900">
                      {index + 1}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {new Date(event.event_date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-4 capitalize">{event.event_time}</td>
                    <td className="p-4 font-medium text-slate-900 truncate max-w-xs">
                      {event.title}
                    </td>
                    <td className="p-4 text-slate-500 truncate max-w-sm">
                      {event.menus}
                    </td>
                    <td className="p-4 text-center font-medium">
                      {event.expected_count}
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <div className="relative inline-block text-left">
                          <select
                            defaultValue=""
                            onChange={(e) => {
                              if (e.target.value !== "") {
                                handlePrintFilteredPDF(event, e.target.value);
                                e.target.value = "";
                              }
                            }}
                            className="px-2 py-1.5 text-xs font-semibold border border-amber-500 text-amber-600 bg-white rounded-md transition focus:outline-none cursor-pointer"
                          >
                            <option value="" disabled>
                              Print PDF...
                            </option>
                            <option value="ALL">All Categories</option>
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.name}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          onClick={() => handleEdit(event.id)}
                          className="px-2.5 py-1.5 text-xs font-medium border border-blue-600 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => openDeleteModal(event.id)}
                          className="px-2.5 py-1.5 text-xs font-medium border border-red-600 text-red-600 rounded-md hover:bg-red-600 hover:text-white transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-100 max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
            <h4 className="text-lg font-bold text-slate-900 mb-2">
              Confirm Delete Action
            </h4>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Are you sure you want to delete this event record? Doing so will
              permanently remove all mapped items under it. This cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3 text-sm font-medium">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Proceed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventDetails;
