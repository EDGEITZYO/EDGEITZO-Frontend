import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";

export default function FooterLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <Outlet />
      <Footer variant={pathname === "/" ? "dark" : "light"} />
    </>
  );
}
