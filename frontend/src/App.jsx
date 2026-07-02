import Login from "./components/LOGIN/Login.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./components/MAINLAYOUT/MainLayout.jsx";
import Users from "./components/ADMIN/Users.jsx";
import Units from "./components/ADMIN/Units.jsx";
import Items from "./components/ADMIN/Items.jsx";
import Category from "./components/ADMIN/Category.jsx";
import StockPurchase from "./components/STOCK/StockPurchase.jsx";
import Stocks from "./components/STOCK/Stocks.jsx";
import Events from "./components/EVENTS/Event.jsx";
import EventDetails from "./components/EVENTS/EventDetails.jsx";
import { Toaster } from "react-hot-toast";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/app",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Users />,
        },
        {
          path: "units",
          element: <Units />,
        },
        {
          path: "items",
          element: <Items />,
        },
        {
          path: "category",
          element: <Category />,
        },
        {
          path: "stockpurchase",
          element: <StockPurchase />,
        },
        {
          path: "stocks",
          element: <Stocks />,
        },
        {
          path: "events",
          element: <Events />,
        },
        {
          path: "eventdetails",
          element: <EventDetails />,
        },
      ],
    },
  ]);
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
