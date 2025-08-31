import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className=" mt-20 mx-auto">
        <Outlet>{children}</Outlet>
        <ScrollRestoration />
      </div>
      <Footer />
    </>
  );
}
