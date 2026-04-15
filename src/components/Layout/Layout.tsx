import { Outlet } from "react-router-dom";
import { Navbar } from "../Navbar/Navbar";
import { useAuth } from "../../AuthContext";

export const Layout = () => {
  const { isAuth } = useAuth();
  return (
    <>
      {isAuth && <Navbar />}
      <Outlet />
    </>
  );
}
