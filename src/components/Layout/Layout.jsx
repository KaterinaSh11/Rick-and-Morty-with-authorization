import { Outlet } from "react-router-dom";
import { Navbar } from "../Navbar/Navbar";
import { useAuth } from "../../AuthContext";

export function Layout() {
  const { isAuth } = useAuth();
  return (
    <>
      {isAuth && <Navbar />}
      <Outlet />
    </>
  );
}