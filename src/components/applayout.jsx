import SideBar from "./sidebar";
import { Outlet } from "react-router-dom";
import Header from "../header/header";

const AppLayout = () => {
  return (
    <>
      <Header />
      <div className="app-layout">
        <SideBar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default AppLayout;
