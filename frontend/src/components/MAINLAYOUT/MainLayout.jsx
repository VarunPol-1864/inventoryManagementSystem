import { Outlet } from "react-router";
import Header from "../HEADER/Header.jsx";
import Sidebar from "../SIDEBAR/SideBar.jsx";

const MainLayout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex flex-1 relative overflow-hidden mt-3">
        <Sidebar />
        <main className="flex-1 bg-white overflow-y-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
