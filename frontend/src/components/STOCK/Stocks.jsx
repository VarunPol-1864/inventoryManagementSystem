import api from "../Api/api.jsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

const Stocks = () => {
  const [stockList, setStockList] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const getData = async () => {
      try {
        const res = await api.get("/stockpurchase");
        setStockList(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getData();
  }, []);

  const handleEditRedirect = (purchaseItem) => {
    navigate("/app/stockpurchase", {
      state: { editData: purchaseItem },
    });
  };

  return (
    <div className="container mx-auto p-3 max-w-6xl">
      <h1 className="text-3xl text-amber-500 font-bold mb-6 text-center">
        Stock Purchase Logs
      </h1>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {/* ========================================================================= */}
        {/* 1. MOBILE RESPONSIVE CARDS VIEW (Displays cleanly on mobile / screens <= md) */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
          {stockList.map((item, index) => (
            <div
              key={item.id}
              className="border border-gray-100 rounded-xl bg-gray-50/30 p-4 shadow-sm space-y-3"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                    {index + 1}
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    Date: {item.order?.date || "—"}
                  </span>
                </div>

                <button
                  onClick={() => handleEditRedirect(item)}
                  className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm flex justify-center items-center gap-2"
                  title="Edit Record"
                >
                  <span>Edit</span>
                  <FaEdit className="text-sm" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs">
                <div>
                  <p className="font-semibold text-gray-500 uppercase tracking-wider text-[10px] mb-0.5">
                    Ordered By
                  </p>
                  <p className="font-bold text-amber-600 truncate max-w-35">
                    {item.order?.user?.name || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-500 uppercase tracking-wider text-[10px] mb-0.5">
                    Item Name
                  </p>
                  <p className="font-medium text-gray-800 truncate max-w-35">
                    {item.item?.name || `ID: ${item.item_id}`}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-500 uppercase tracking-wider text-[10px] mb-0.5">
                    Quantity
                  </p>
                  <p className="font-semibold text-gray-800">
                    {item.quantity} {item.unit}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-gray-500 uppercase tracking-wider text-[10px] mb-0.5">
                    Base Rate
                  </p>
                  <p className="font-medium text-gray-700">₹{item.rate}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Item Total:
                </span>
                <span className="text-base font-extrabold text-gray-900">
                  ₹{item.total}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ==================================================================== */}
        {/* 2. DESKTOP GRID TABLE VIEW (Hidden on mobile; snaps in on screens > md) */}
        {/* ==================================================================== */}
        <div className="hidden md:block w-full overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse table-auto min-w-175">
            <thead>
              <tr className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
                <th className="p-4 whitespace-nowrap">Sr.No</th>
                <th className="p-4 whitespace-nowrap">Date</th>
                <th className="p-4 whitespace-nowrap">Ordered By</th>
                <th className="p-4 whitespace-nowrap">Item Name</th>
                <th className="p-4 text-center whitespace-nowrap">Quantity</th>
                <th className="p-4 text-center whitespace-nowrap">Rate</th>
                <th className="p-4 text-center whitespace-nowrap">Total</th>
                <th className="p-4 text-center whitespace-nowrap">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stockList.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
                    {index + 1}
                  </td>
                  <td className="p-4 font-medium text-gray-900 whitespace-nowrap">
                    {item.order?.date || "—"}
                  </td>
                  <td className="p-4 whitespace-nowrap text-amber-600 font-semibold">
                    {item.order?.user?.name || "—"}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    {item.item?.name || `ID: ${item.item_id}`}
                  </td>
                  <td className="p-4 text-center whitespace-nowrap">
                    {item.quantity} {item.unit}
                  </td>
                  <td className="p-4 text-center whitespace-nowrap">
                    ₹{item.rate}
                  </td>
                  <td className="p-4 text-center font-bold text-gray-900 whitespace-nowrap">
                    ₹{item.total}
                  </td>
                  <td className="p-4 flex justify-center gap-2 whitespace-nowrap">
                    <button
                      onClick={() => handleEditRedirect(item)}
                      className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-600 hover:text-white transition-all"
                      title="Edit Record"
                    >
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Stocks;
