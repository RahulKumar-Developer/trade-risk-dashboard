import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
const AppLayout = () => {
  return (
    <div className="app-layout-container">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default AppLayout;
