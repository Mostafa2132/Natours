import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Home from "./Pages/Home/Home";
import UserProvider from "./Context/UserContext";
import TourDetails from "./Pages/TourDetails/TourDetails";
import Admin from "./Pages/Admin/Admin";
import Experience from "./Pages/Experience/Experience";
import About from "./Pages/About/About";
import NotFound from "./Pages/NotFound/NotFound";
import { ToastContainer } from "react-toastify";
import AllTours from "./Pages/AllTours/AllTours";

async function loadPreline() {
  return import("preline/dist/index.js");
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/tours/:id",
        element: <TourDetails />,
      },
      {
        path: "/tours",
        element: <AllTours />,
      },
      {
        path: "/experience",
        element: <Experience />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/admin",
    element: <Admin />,
  },
]);
function App() {
  /* ========================
preline Initialization
===================
 */
  useEffect(() => {
    const initPreline = async () => {
      await loadPreline();

      if (
        window.HSStaticMethods &&
        typeof window.HSStaticMethods.autoInit === "function"
      ) {
        window.HSStaticMethods.autoInit();
      }
    };

    initPreline();
  }, [location.pathname]);

  return (
    <>
      <UserProvider>
        <RouterProvider router={router} />
        <ToastContainer position="bottom-right" theme="dark" autoClose={3000} />
      </UserProvider>
    </>
  );
}

export default App;
