// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   FaBars,
//   FaTimes,
//   FaChevronDown,
//   FaUser,
//   FaBoxes,
//   FaLayerGroup,
//   FaShoppingCart,
//   FaCalendarAlt,
//   FaCogs,
//   FaTags,
// } from "react-icons/fa";
// import { LuBoxes } from "react-icons/lu";

// const Sidebar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isAdminOpen, setIsAdminOpen] = useState(true);

//   const toggleSidebar = () => setIsOpen(!isOpen);
//   const toggleAdmin = () => setIsAdminOpen(!isAdminOpen);

//   const navigate = useNavigate();

//   const adminItems = [
//     { name: "Users", icon: <FaUser />, path: "/app" },
//     { name: "Units", icon: <FaCogs />, path: "/app/units" },
//     { name: "Category", icon: <FaTags />, path: "/app/category" },
//     { name: "Items", icon: <FaBoxes />, path: "/app/items" },
//   ];
//   const handleNavigation = (path) => {
//     navigate(path);
//     setIsOpen(false);
//   };

//   return (
//     <>
//       {isOpen && (
//         <div
//           className="lg:hidden fixed inset-0 z-30 bg-black/5"
//           onClick={toggleSidebar}
//         />
//       )}

//       {!isOpen && (
//         <button
//           className="lg:hidden absolute top-5 left-0 z-50 p-3 bg-blue-700 text-white rounded-full shadow-xl active:scale-95 m-1 transition-transform"
//           onClick={toggleSidebar}
//         >
//           <FaBars size={18} />
//         </button>
//       )}

//       <div
//         className={`
//         absolute lg:static top-0 left-0 z-40 w-64 bg-yellow-100 border-r border-amber-200
//         transition-transform duration-300 ease-in-out transform
//         h-full flex flex-col
//         ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
//         lg:translate-x-0 lg:shadow-none
//       `}
//       >
//         <div className="p-6 flex items-center justify-between border-b border-amber-200 shrink-0">
//           <span className="text-2xl font-bold text-amber-400">Dashboard</span>
//           <button
//             className="lg:hidden p-2 text-blue-700 hover:bg-yellow-200 rounded-full transition-colors"
//             onClick={toggleSidebar}
//           >
//             <FaTimes size={24} />
//           </button>
//         </div>

//         <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto pb-10">
//           <div>
//             <button
//               onClick={toggleAdmin}
//               className="w-full flex items-center justify-between p-3 rounded-lg text-blue-700 hover:bg-yellow-200 transition-colors"
//             >
//               <div className="flex items-center gap-3">
//                 <FaCogs className="text-amber-500" />
//                 <span className="font-semibold">Admin Section</span>
//               </div>
//               <FaChevronDown
//                 className={`transition-transform text-amber-500 ${isAdminOpen ? "rotate-180" : ""}`}
//               />
//             </button>

//             {isAdminOpen && (
//               <div className="ml-6 mt-1 space-y-1 border-l-2 border-amber-300">
//                 {adminItems.map((item) => (
//                   <button
//                     key={item.name}
//                     onClick={() => handleNavigation(item.path)}
//                     className="flex items-center gap-3 p-2 pl-6 text-blue-600 hover:text-blue-800 hover:bg-yellow-200 rounded-md transition-all w-full text-left"
//                   >
//                     <span className="text-amber-500">{item.icon}</span>
//                     <span className="font-medium">{item.name}</span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           <button
//             className="flex items-center gap-3 p-3 rounded-lg text-blue-700 hover:bg-yellow-200 transition-colors"
//             onClick={() => {
//               handleNavigation("/app/stockpurchase");
//             }}
//           >
//             <FaShoppingCart className="text-amber-500" />
//             <span className="font-semibold">Stock Purchase</span>
//           </button>

//           <button
//             className="flex items-center gap-3 p-3 rounded-lg text-blue-700 hover:bg-yellow-200 transition-colors"
//             onClick={() => {
//               handleNavigation("/app/stocks");
//             }}
//           >
//             <LuBoxes className="text-amber-500 text-xl" />
//             <span className="font-semibold">Stock Requirement</span>
//           </button>

//           <button
//             href="#events"
//             className="flex items-center gap-3 p-3 rounded-lg text-blue-700 hover:bg-yellow-200 transition-colors"
//             onClick={() => {
//               handleNavigation("/app/events");
//             }}
//           >
//             <FaCalendarAlt className="text-amber-500" />
//             <span className="font-semibold">Add Event</span>
//           </button>

//           <button
//             href="#events"
//             className="flex items-center gap-3 p-3 rounded-lg text-blue-700 hover:bg-yellow-200 transition-colors"
//             onClick={() => {
//               handleNavigation("/app/eventdetails");
//             }}
//           >
//             <FaCalendarAlt className="text-amber-500" />
//             <span className="font-semibold">Event Details</span>
//           </button>
//         </nav>
//       </div>
//     </>
//   );
// };

// export default Sidebar;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaUser,
  FaBoxes,
  FaCalendarAlt,
  FaCogs,
  FaTags,
  FaShoppingCart,
} from "react-icons/fa";
import { LuBoxes } from "react-icons/lu";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);
  const toggleAdmin = () => setIsAdminOpen(!isAdminOpen);

  const navigate = useNavigate();

  const adminItems = [
    { name: "Users", icon: <FaUser />, path: "/app" },
    { name: "Units", icon: <FaCogs />, path: "/app/units" },
    { name: "Category", icon: <FaTags />, path: "/app/category" },
    { name: "Items", icon: <FaBoxes />, path: "/app/items" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      {!isOpen && (
        <button
          className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-blue-700 text-white rounded-xl shadow-md hover:bg-blue-800 active:scale-95 transition-all duration-200 flex items-center justify-center border border-blue-600"
          onClick={toggleSidebar}
          aria-label="Open Navigation Sidebar"
        >
          <FaBars size={16} />
        </button>
      )}

      <div
        className={`
          fixed lg:static top-0 left-0 z-50 w-64 bg-yellow-100 border-r border-amber-200
          transition-transform duration-300 ease-in-out transform
          h-screen lg:h-full flex flex-col
          ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
          lg:translate-x-0 lg:shadow-none
        `}
      >
        <div className="p-5 flex items-center justify-between border-b border-amber-200 shrink-0 h-16 bg-yellow-200/40">
          <span className="text-xl font-bold text-amber-600 tracking-tight">
            Dashboard
          </span>
          <button
            className="lg:hidden p-2 text-blue-700 hover:bg-yellow-200 rounded-lg transition-colors flex items-center justify-center"
            onClick={toggleSidebar}
          >
            <FaTimes size={20} />
          </button>
        </div>

        <nav className="flex-1 mt-4 px-3 space-y-1 overflow-y-auto pb-10 scrollbar-none">
          <div>
            <button
              onClick={toggleAdmin}
              className="w-full flex items-center justify-between p-2.5 rounded-lg text-blue-700 hover:bg-yellow-200/70 transition-colors text-sm font-semibold"
            >
              <div className="flex items-center gap-3">
                <FaCogs className="text-amber-500 text-base" />
                <span>Admin Section</span>
              </div>
              <FaChevronDown
                className={`transition-transform text-amber-500 text-xs ${isAdminOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isAdminOpen && (
              <div className="ml-4 mt-1 space-y-0.5 border-l border-amber-300">
                {adminItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center gap-3 p-2 pl-5 text-blue-600 hover:text-blue-800 hover:bg-yellow-200/50 rounded-md transition-all w-full text-left text-xs font-medium"
                  >
                    <span className="text-amber-500 text-xs shrink-0">
                      {item.icon}
                    </span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="w-full flex items-center gap-3 p-2.5 rounded-lg text-blue-700 hover:bg-yellow-200/70 transition-colors text-sm font-semibold text-left"
            onClick={() => handleNavigation("/app/stockpurchase")}
          >
            <FaShoppingCart className="text-amber-500 text-base" />
            <span>Stock Purchase</span>
          </button>

          <button
            className="w-full flex items-center gap-3 p-2.5 rounded-lg text-blue-700 hover:bg-yellow-200/70 transition-colors text-sm font-semibold text-left"
            onClick={() => handleNavigation("/app/stocks")}
          >
            <LuBoxes className="text-amber-500 text-base" />
            <span>Stock Requirement</span>
          </button>

          <button
            className="w-full flex items-center gap-3 p-2.5 rounded-lg text-blue-700 hover:bg-yellow-200/70 transition-colors text-sm font-semibold text-left"
            onClick={() => handleNavigation("/app/events")}
          >
            <FaCalendarAlt className="text-amber-500 text-base" />
            <span>Add Event</span>
          </button>

          <button
            className="w-full flex items-center gap-3 p-2.5 rounded-lg text-blue-700 hover:bg-yellow-200/70 transition-colors text-sm font-semibold text-left"
            onClick={() => handleNavigation("/app/eventdetails")}
          >
            <FaCalendarAlt className="text-amber-500 text-base" />
            <span>Event Details</span>
          </button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
